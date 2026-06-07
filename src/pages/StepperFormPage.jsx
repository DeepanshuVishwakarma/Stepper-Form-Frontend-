import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Layout from "../components/layout/Layout";
import DynamicForm from "../components/form/DynamicForm";
import Stepper from "../components/form/Stepper";
import ProgressCircle from "../components/form/ProgressCircle";
import SummaryCard from "../components/form/SummaryCard";
import Spinner from "../components/Spinner";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Badge from "../components/ui/Badge";
import useHttp from "../hooks/useHttp";
import useUnsavedChanges from "../hooks/useUnsavedChanges";
import { API } from "../service/apis";
import { getDefaultValuesForStep, sortSteps } from "../utils/answers";
import {
  setActiveStepIndex,
  setHasUnsavedChanges,
  clearPendingNavigation,
  resetFormState,
} from "../store/slices/formSlice";

export default function StepperFormPage() {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user.userId);
  const activeStepIndex = useSelector((state) => state.form.activeStepIndex);
  const hasUnsavedChanges = useSelector((state) => state.form.hasUnsavedChanges);
  const pendingNavigation = useSelector((state) => state.form.pendingNavigation);

  const fetchHttp = useHttp();
  const saveHttp = useHttp();
  const completeHttp = useHttp();

  const [submission, setSubmission] = useState(null);
  const [isInitialized, setIsInitialized] = useState(false); // ← added
  const [serverErrors, setServerErrors] = useState(null);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [pendingStepIndex, setPendingStepIndex] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useUnsavedChanges();

  const sortedSteps = useMemo(
    () => (submission ? sortSteps(submission.steps) : []),
    [submission],
  );

  const currentStep = sortedSteps[activeStepIndex] || null;
  const isReadOnly = submission?.status === "completed";
  const isLastStep = activeStepIndex === sortedSteps.length - 1;
  const allStepsCompleted =
    submission?.progress?.completed === submission?.progress?.total;

  const defaultValues = useMemo(() => {
    if (!currentStep || !submission) return {};
    return getDefaultValuesForStep(currentStep, submission.answers);
  }, [currentStep, submission]);

  const loadSubmission = async (setStepFromServer = true) => {
    if (!userId || !submissionId) return null;
    try {
      const data = await fetchHttp.sendRequest({
        url: API.submission(userId, submissionId),
        method: "GET",
      });
      setSubmission(data.submission);
      if (setStepFromServer) {
        const steps = sortSteps(data.submission.steps);
        const stepIndex = Math.max(
          0,
          Math.min(data.submission.currentStep - 1, steps.length - 1),
        );
        dispatch(setActiveStepIndex(stepIndex));
      }
      return data.submission;
    } catch {
      setSubmission(null);
      return null;
    }
  };

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      if (!userId || !submissionId) return;
      try {
        const data = await fetchHttp.sendRequest({
          url: API.submission(userId, submissionId),
          method: "GET",
        });
        if (cancelled) return;
        setSubmission(data.submission);
        const steps = sortSteps(data.submission.steps);
        const stepIndex = Math.max(
          0,
          Math.min(data.submission.currentStep - 1, steps.length - 1),
        );
        dispatch(setActiveStepIndex(stepIndex));
      } catch {
        if (!cancelled) setSubmission(null);
      } finally {
        if (!cancelled) setIsInitialized(true); // ← added
      }
    };

    fetchData();

    return () => {
      cancelled = true;
      dispatch(resetFormState());
    };
  }, [userId, submissionId, dispatch]);

  const navigateToStep = (index) => {
    dispatch(setActiveStepIndex(index));
    dispatch(setHasUnsavedChanges(false));
    setServerErrors(null);
    setPendingStepIndex(null);
  };

  const handleStepClick = (index) => {
    if (index === activeStepIndex) return;
    if (hasUnsavedChanges) {
      setPendingStepIndex(index);
      setShowLeaveModal(true);
      return;
    }
    navigateToStep(index);
  };

  const handleBack = () => {
    if (activeStepIndex === 0) {
      if (hasUnsavedChanges) {
        setPendingStepIndex(-1);
        setShowLeaveModal(true);
        return;
      }
      navigate("/");
      return;
    }
    if (hasUnsavedChanges) {
      setPendingStepIndex(activeStepIndex - 1);
      setShowLeaveModal(true);
      return;
    }
    navigateToStep(activeStepIndex - 1);
  };

  const handleConfirmLeave = () => {
    setShowLeaveModal(false);
    dispatch(setHasUnsavedChanges(false));
    setServerErrors(null);

    if (pendingNavigation?.type === "route") {
      pendingNavigation.proceed();
      dispatch(clearPendingNavigation());
      return;
    }

    if (pendingStepIndex === -1) {
      navigate("/");
      return;
    }

    if (pendingStepIndex !== null) {
      navigateToStep(pendingStepIndex);
      return;
    }

    dispatch(clearPendingNavigation());
  };

  const handleCancelLeave = () => {
    setShowLeaveModal(false);
    setPendingStepIndex(null);
    if (pendingNavigation?.type === "route") {
      pendingNavigation.reset();
      dispatch(clearPendingNavigation());
    }
  };

  const handleSaveStep = async (formData) => {
    if (!userId || !submission || !currentStep) return;
    setServerErrors(null);
    setSuccessMessage(null);

    try {
      const data = await saveHttp.sendRequest({
        url: API.saveStep(userId, submissionId, currentStep.stepId),
        method: "PATCH",
        body: { fields: formData },
      });

      dispatch(setHasUnsavedChanges(false));
      setSuccessMessage("Step saved successfully");

      await loadSubmission(false);

      if (!isLastStep && data.isStepComplete) {
        navigateToStep(activeStepIndex + 1);
      }
    } catch (err) {
      const fieldErrors = err?.response?.data?.errors;
      if (fieldErrors) {
        setServerErrors(fieldErrors);
      }
    }
  };

  const handleComplete = async () => {
    if (!userId || !submissionId) return;
    setServerErrors(null);
    setSuccessMessage(null);
    try {
      await completeHttp.sendRequest({
        url: API.completeSubmission(userId, submissionId),
        method: "POST",
        body: {
          userId: userId,
          submissionId: submissionId,
        },
      });
      setSuccessMessage("Form submitted successfully!");
      await loadSubmission(false);
    } catch (err) {
      const stepErrors = err?.response?.data?.errors;
      if (stepErrors) {
        const firstStepId = Object.keys(stepErrors)[0];
        const stepIndex = sortedSteps.findIndex((s) => s.stepId === firstStepId);
        if (stepIndex >= 0) {
          navigateToStep(stepIndex);
        }
      }
    }
  };

  const mergedError =
    fetchHttp.error || saveHttp.error || completeHttp.error;
  const isLoading =
    fetchHttp.isLoading || saveHttp.isLoading || completeHttp.isLoading;

  // ← changed: was fetchHttp.isLoading && !submission
  if (!isInitialized) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <Spinner />
        </div>
      </Layout>
    );
  }

  // ← changed: isInitialized is now true so this only shows on genuine 404
  if (!submission) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <Alert variant="error">Submission not found.</Alert>
          <Button.Root className="mt-6" variant="outline" onClick={() => navigate("/")}>
            <Button.Text>Back to Submissions</Button.Text>
          </Button.Root>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Modal
        open={showLeaveModal || pendingNavigation?.type === "route"}
        title="Unsaved Changes"
        message="You have unsaved changes on this step. If you leave now, your changes will be lost."
        confirmLabel="Leave Without Saving"
        cancelLabel="Stay on Page"
        onConfirm={handleConfirmLeave}
        onCancel={handleCancelLeave}
      />

      <div className="border-b border-slate-200 bg-white px-4 py-6 dark:border-slate-800 dark:bg-slate-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Stepper.Root>
            {sortedSteps.map((step, index) => (
              <Stepper.Item
                key={step.stepId}
                index={index}
                title={step.title}
                isActive={index === activeStepIndex}
                isCompleted={submission.completedSteps?.includes(step.stepId)}
                onClick={() => handleStepClick(index)}
                isLast={index === sortedSteps.length - 1}
              />
            ))}
          </Stepper.Root>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {hasUnsavedChanges && !isReadOnly && (
          <Alert variant="warning" className="mb-6">
            You have unsaved changes on this step. Save before leaving.
          </Alert>
        )}

        {mergedError && (
          <Alert variant="error" className="mb-6">
            {mergedError}
          </Alert>
        )}

        {successMessage && (
          <Alert variant="success" className="mb-6">
            {successMessage}
          </Alert>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {currentStep?.title}
              </h2>
              <Badge status={submission.status} />
            </div>
            <p className="mb-8 text-sm text-slate-500 dark:text-slate-400">
              Step {activeStepIndex + 1} of {sortedSteps.length}
              {isReadOnly && " — This submission is completed and read-only."}
            </p>

            {currentStep && (
              <DynamicForm
                key={`${currentStep.stepId}-${submission.updatedAt}`}
                step={currentStep}
                defaultValues={defaultValues}
                disabled={isReadOnly}
                onSubmit={handleSaveStep}
                serverErrors={serverErrors}
              />
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <ProgressCircle
                completed={submission.progress.completed}
                total={submission.progress.total}
              />
            </div>

            <SummaryCard.Root>
              <SummaryCard.Header>Submission Details</SummaryCard.Header>
              <SummaryCard.Body>
                <SummaryCard.Row label="Form" value={submission.title} />
                <SummaryCard.Row label="Status" value={submission.status} />
                <SummaryCard.Row
                  label="Current Step"
                  value={`${submission.currentStep} / ${sortedSteps.length}`}
                />
                <SummaryCard.Row
                  label="Progress"
                  value={`${submission.progress.completed} / ${submission.progress.total}`}
                />
                {submission.submittedAt && (
                  <SummaryCard.Row
                    label="Submitted"
                    value={new Date(submission.submittedAt).toLocaleDateString()}
                  />
                )}
              </SummaryCard.Body>
            </SummaryCard.Root>
          </div>
        </div>

        {!isReadOnly && (
          <div className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6 dark:border-slate-700">
            <Button.Root variant="outline" onClick={handleBack}>
              <Button.Icon>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </Button.Icon>
              <Button.Text className="ml-1">Back</Button.Text>
            </Button.Root>

            <div className="flex gap-3">
              {isLastStep && allStepsCompleted && (
                <Button.Root
                  variant="primary"
                  onClick={handleComplete}
                  disabled={isLoading || hasUnsavedChanges}
                >
                  <Button.Text>Complete Form</Button.Text>
                </Button.Root>
              )}
              <Button.Root
                type="submit"
                form="dynamic-form"
                disabled={isLoading}
              >
                <Button.Text>
                  {isLoading ? "Saving..." : "Save & Continue"}
                </Button.Text>
              </Button.Root>
            </div>
          </div>
        )}

        {isReadOnly && (
          <div className="mt-10 flex justify-start border-t border-slate-200 pt-6 dark:border-slate-700">
            <Button.Root variant="outline" onClick={() => navigate("/")}>
              <Button.Text>Back to Submissions</Button.Text>
            </Button.Root>
          </div>
        )}
      </div>
    </Layout>
  );
}