import * as React from "react";
import { cx } from "./utils";
export interface EmptyStateProps {
  /** Optional icon, one Lucide glyph or an SVG, 24px. */
  icon?: React.ReactNode;
  /** One line, in display face. */
  title: React.ReactNode;
  /** One short sentence: what to do next. */
  description?: React.ReactNode;
  /** Optional action, usually a Button. One action only. */
  action?: React.ReactNode;
  className?: React.HTMLAttributes<HTMLDivElement>["className"];
}
/** Empty state for lists, tables and filtered views that return nothing. */
export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cx("ezm-state", className)} data-kind="empty">
      {icon != null ? <div className="ezm-state__icon" aria-hidden="true">{icon}</div> : null}
      <p className="ezm-state__title">{title}</p>
      {description != null ? <p className="ezm-state__desc">{description}</p> : null}
      {action != null ? <div className="ezm-state__action">{action}</div> : null}
    </div>
  );
}
export interface ErrorStateProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Retry handler. Omit when there is nothing to retry. */
  onRetry?: () => void;
  /** Shows the retry button busy and disabled. */
  retrying?: boolean;
  className?: React.HTMLAttributes<HTMLDivElement>["className"];
}
/** Error state with an optional retry action. */
export function ErrorState({
  title = "Something went wrong",
  description,
  onRetry,
  retrying = false,
  className,
}: ErrorStateProps) {
  return (
    <div className={cx("ezm-state", className)} data-kind="error" role="alert">
      <svg className="ezm-state__icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4.5" />
        <circle cx="12" cy="16" r="0.5" fill="currentColor" />
      </svg>
      <p className="ezm-state__title">{title}</p>
      {description != null ? <p className="ezm-state__desc">{description}</p> : null}
      {onRetry != null ? (
        <div className="ezm-state__action">
          <button type="button" className="ezm-btn ezm-btn--outline ezm-btn--sm" onClick={onRetry} disabled={retrying} aria-disabled={retrying || undefined}>
            {retrying ? "Retrying" : "Try again"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
