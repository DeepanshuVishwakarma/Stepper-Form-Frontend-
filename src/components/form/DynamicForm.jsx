  import { useEffect } from "react";
  import { useForm, FormProvider } from "react-hook-form";
  import { useDispatch } from "react-redux";
  import FormField from "./FormField";
  import { setHasUnsavedChanges } from "../../store/slices/formSlice";

  export default function DynamicForm({
    step,
    defaultValues,
    disabled = false,
    onSubmit,
    formId = "dynamic-form",
    serverErrors = null,
  }) {
    const dispatch = useDispatch();

    const methods = useForm({
      defaultValues,
      mode: "onBlur",
    });

    const { handleSubmit, reset, formState, setError } = methods;

    useEffect(() => {
      if (!serverErrors) return;
      Object.entries(serverErrors).forEach(([key, message]) => {
        setError(key, { type: "server", message });
      });
    }, [serverErrors, setError]);

    useEffect(() => {
      reset(defaultValues);
      dispatch(setHasUnsavedChanges(false));
    }, [defaultValues, reset, dispatch, step?.stepId]);

    useEffect(() => {
      dispatch(setHasUnsavedChanges(formState.isDirty));
    }, [formState.isDirty, dispatch]);

    if (!step) return null;

    return (
      <FormProvider {...methods}>
        <form id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
            {step.fields.map((field) => (
              <div
                key={field.fieldKey}
                className={field.type === "radio" ? "md:col-span-2" : ""}
              >
                <FormField.Root
                  name={field.fieldKey}
                  field={field}
                  disabled={disabled}
                />
              </div>
            ))}
          </div>
        </form>
      </FormProvider>
    );
  }
