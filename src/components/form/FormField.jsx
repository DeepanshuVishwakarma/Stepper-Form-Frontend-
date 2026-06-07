import { useFormContext, Controller } from "react-hook-form";
import { buildFieldRules } from "../../utils/validation";

function FormFieldRoot({ name, field, disabled = false }) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const rules = buildFieldRules(field);
  const error = errors[name]?.message;

  return (
    <FormField.Container>
      <FormField.Label required={field.required}>{field.label}</FormField.Label>
      {field.type === "text" && (
        <FormField.Input
          name={name}
          register={register}
          rules={rules}
          disabled={disabled}
          hasError={!!error}
        />
      )}
      {field.type === "select" && (
        <FormField.Select
          name={name}
          control={control}
          rules={rules}
          options={field.options}
          disabled={disabled}
          hasError={!!error}
        />
      )}
      {field.type === "radio" && (
        <FormField.RadioGroup
          name={name}
          control={control}
          rules={rules}
          options={field.options}
          disabled={disabled}
        />
      )}
      {error && <FormField.Error>{error}</FormField.Error>}
    </FormField.Container>
  );
}

function FormFieldContainer({ children, className = "" }) {
  return <div className={`space-y-1 ${className}`}>{children}</div>;
}

function FormFieldLabel({ children, required = false }) {
  return (
    <label className="field-label">
      {children}
      {required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
  );
}

function FormFieldInput({ name, register, rules, disabled, hasError }) {
  return (
    <input
      type="text"
      disabled={disabled}
      className={`field-underline ${hasError ? "border-red-500 focus:border-red-500" : ""}`}
      {...register(name, rules)}
    />
  );
}

function FormFieldSelect({ name, control, rules, options = [], disabled, hasError }) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => (
        <div className="relative">
         <select
  {...field}
  disabled={disabled}
  className={`field-underline appearance-none pr-8 dark:bg-gray-900 dark:text-slate-100 ${hasError ? "border-red-500 focus:border-red-500" : ""}`}
>
  <option value="" className="dark:bg-gray-900">Select an option</option>
  {options.map((opt) => (
    <option key={opt.value} value={opt.value} className="dark:bg-gray-900 dark:text-slate-100">
      {opt.label}
    </option>
  ))}
</select>
          <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-slate-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>
      )}
    />
  );
}

function FormFieldRadioGroup({ name, control, rules, options = [], disabled }) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => (
        <div className="flex flex-wrap gap-4 pt-1">
          {options.map((opt) => (
            <label
              key={opt.value}
              className={`inline-flex cursor-pointer items-center gap-2 text-sm ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
            >
              <input
                type="radio"
                value={opt.value}
                checked={field.value === opt.value}
                onChange={() => field.onChange(opt.value)}
                disabled={disabled}
                className="h-4 w-4 border-slate-300 text-primary-600 focus:ring-primary-500 dark:border-slate-600"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      )}
    />
  );
}

function FormFieldError({ children }) {
  return <p className="text-xs text-red-600 dark:text-red-400">{children}</p>;
}

const FormField = {
  Root: FormFieldRoot,
  Container: FormFieldContainer,
  Label: FormFieldLabel,
  Input: FormFieldInput,
  Select: FormFieldSelect,
  RadioGroup: FormFieldRadioGroup,
  Error: FormFieldError,
};

export default FormField;
