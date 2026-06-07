const variants = {
  error:
    "border-red-200 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300",
  warning:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
  info:
    "border-primary-200 bg-primary-50 text-primary-800 dark:border-primary-800 dark:bg-primary-950/50 dark:text-primary-300",
  success:
    "border-accent-500/30 bg-accent-500/10 text-accent-600 dark:text-accent-400",
};

export default function Alert({ variant = "info", children, className = "" }) {
  return (
    <div
      className={`rounded-lg border px-4 py-3 text-sm ${variants[variant]} ${className}`}
      role="alert"
    >
      {children}
    </div>
  );
}
