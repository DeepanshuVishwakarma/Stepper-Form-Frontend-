const variants = {
  draft:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  completed:
    "bg-accent-500/15 text-accent-600 dark:bg-accent-500/20 dark:text-accent-400",
  default:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

export default function Badge({ status, children, className = "" }) {
  const variant = variants[status] || variants.default;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${variant} ${className}`}
    >
      {children || status}
    </span>
  );
}
