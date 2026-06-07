import { Link } from "react-router-dom";
import Badge from "./ui/Badge";
import Card from "./ui/Card";

export default function SubmissionCard({ submission }) {
  const { submissionId, title, status, progress, updatedAt } = submission;
  const progressText = `${progress.completed} / ${progress.total} steps`;

  return (
    <Link to={`/forms/${submissionId}`} className="block transition-transform hover:-translate-y-0.5">
      <Card.Root>
        <Card.Body className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {progressText}
            </p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              Updated {new Date(updatedAt).toLocaleDateString()}
            </p>
          </div>
          <Badge status={status} />
        </Card.Body>
        <div className="px-5 pb-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-accent-500 transition-all"
              style={{
                width: `${progress.total > 0 ? (progress.completed / progress.total) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      </Card.Root>
    </Link>
  );
}
