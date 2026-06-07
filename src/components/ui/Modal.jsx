import Button from "./Button";

export default function Modal({
  open,
  title,
  message,
  confirmLabel = "Leave",
  cancelLabel = "Stay",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative z-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {message}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button.Root variant="outline" size="sm" onClick={onCancel}>
            <Button.Text>{cancelLabel}</Button.Text>
          </Button.Root>
          <Button.Root variant="danger" size="sm" onClick={onConfirm}>
            <Button.Text>{confirmLabel}</Button.Text>
          </Button.Root>
        </div>
      </div>
    </div>
  );
}
