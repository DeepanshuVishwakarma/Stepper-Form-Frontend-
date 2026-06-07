import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "../components/layout/Layout";
import SubmissionCard from "../components/SubmissionCard";
import Spinner from "../components/Spinner";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import useHttp from "../hooks/useHttp";
import { API } from "../service/apis";

export default function HomePage() {
  const navigate = useNavigate();
  const userId = useSelector((state) => state.user.userId);
  const userName = useSelector((state) => state.user.userName);

  const listHttp = useHttp();
  const createHttp = useHttp();
  const templatesHttp = useHttp();

  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      try {
        const data = await listHttp.sendRequest({
          url: API.submissions(userId),
          method: "GET",
        });
        setSubmissions(data.submissions || []);
      } catch {
        setSubmissions([]);
      }
    };
    load();
  }, [userId]);

  const handleCreateNew = async () => {
    if (!userId) {
      createHttp.setError(
        "Unable to start a submission. Please refresh the page and try again.",
      );
      return;
    }
    try {
      const templatesData = await templatesHttp.sendRequest({
        url: API.templates,
        method: "GET",
      });
      const templates = templatesData.templates || [];
      if (templates.length === 0) {
        createHttp.setError(
          "No form templates are available. Please contact support.",
        );
        return;
      }

      const data = await createHttp.sendRequest({
        url: API.submissions(userId),
        method: "POST",
        body: { templateId: templates[0].templateId },
      });
      navigate(`/forms/${data.submissionId}`);
    } catch {
      /* error handled by hook */
    }
  };

  const mergedError =
    listHttp.error || createHttp.error || templatesHttp.error;
  const isLoading =
    listHttp.isLoading || createHttp.isLoading || templatesHttp.isLoading;

  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              My Submissions
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Welcome back, {userName}
            </p>
          </div>
          <Button.Root onClick={handleCreateNew} disabled={isLoading}>
            <Button.Icon>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Button.Icon>
            <Button.Text className="ml-2">New Submission</Button.Text>
          </Button.Root>
        </div>

        {mergedError && (
          <Alert variant="error" className="mt-6">
            {mergedError}
          </Alert>
        )}

        {listHttp.isLoading ? (
          <Spinner />
        ) : submissions.length === 0 ? (
          <div className="mt-12 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              No submissions yet. Create your first form to get started.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {submissions.map((sub) => (
              <SubmissionCard key={sub.submissionId} submission={sub} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
