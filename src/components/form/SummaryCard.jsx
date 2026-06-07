function SummaryCardRoot({ children, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      {children}
    </div>
  );
}

function SummaryCardHeader({ children }) {
  return (
    <div className="bg-primary-600 px-4 py-3 text-sm font-semibold text-white">
      {children}
    </div>
  );
}

function SummaryCardBody({ children }) {
  return <div className="divide-y divide-slate-100 dark:divide-slate-800">{children}</div>;
}

function SummaryCardRow({ label, value }) {
  return (
    <div className="flex items-center justify-between px-4 py-2.5 text-sm">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-medium text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}

const SummaryCard = {
  Root: SummaryCardRoot,
  Header: SummaryCardHeader,
  Body: SummaryCardBody,
  Row: SummaryCardRow,
};

export default SummaryCard;
