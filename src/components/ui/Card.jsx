function CardRoot({ className = "", children, ...props }) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

function CardHeader({ className = "", children }) {
  return (
    <div
      className={`border-b border-slate-200 px-5 py-3 dark:border-slate-700 ${className}`}
    >
      {children}
    </div>
  );
}

function CardBody({ className = "", children }) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>;
}

function CardFooter({ className = "", children }) {
  return (
    <div
      className={`border-t border-slate-200 px-5 py-3 dark:border-slate-700 ${className}`}
    >
      {children}
    </div>
  );
}

const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Body: CardBody,
  Footer: CardFooter,
};

export default Card;
