function StepperRoot({ children, className = "" }) {
  return (
    <nav className={`w-full ${className}`} aria-label="Form progress">
      <ol className="flex items-center">{children}</ol>
    </nav>
  );
}

function StepperItem({
  index,
  title,
  isActive,
  isCompleted,
  onClick,
  isLast = false,
}) {
  return (
    <li className={`flex items-center ${isLast ? "" : "flex-1"}`}>
      <button
        type="button"
        onClick={onClick}
        className="group flex flex-col items-center gap-2 focus:outline-none"
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors ${
            isCompleted
              ? "border-accent-500 bg-accent-500 text-white"
              : isActive
                ? "border-accent-500 bg-white text-accent-600 dark:bg-slate-900"
                : "border-slate-300 bg-white text-slate-400 dark:border-slate-600 dark:bg-slate-900"
          }`}
        >
          {isCompleted ? (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            index + 1
          )}
        </span>
        <span
          className={`hidden max-w-[120px] text-center text-xs sm:block ${
            isActive
              ? "font-medium text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400"
          }`}
        >
          {title}
        </span>
      </button>
      {!isLast && (
        <Stepper.Connector completed={isCompleted} />
      )}
    </li>
  );
}

function StepperConnector({ completed }) {
  return (
    <div
      className={`mx-2 h-0.5 flex-1 transition-colors ${
        completed ? "bg-accent-500" : "bg-slate-200 dark:bg-slate-700"
      }`}
    />
  );
}

const Stepper = {
  Root: StepperRoot,
  Item: StepperItem,
  Connector: StepperConnector,
};

export default Stepper;
