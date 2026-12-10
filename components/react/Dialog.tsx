import * as React from "react";
import { cx } from "./utils";
export type DialogSize = "sm" | "md" | "lg";
export interface DialogProps {
  /** Whether the dialog is open. Controlled. */
  open: boolean;
  /** Called on Escape, backdrop click and the close button. */
  onClose: () => void;
  /** Dialog title. Wired to aria-labelledby. */
  title: React.ReactNode;
  /** Optional supporting line under the title. */
  description?: React.ReactNode;
  /** Footer actions, usually one Button pair. */
  footer?: React.ReactNode;
  size?: DialogSize;
  /** Set false to hide the corner close button when the footer carries an explicit cancel. */
  showClose?: boolean;
  children?: React.ReactNode;
  className?: string;
}
let dialogSeq = 0;
/** Modal dialog on the native <dialog> element: focus trap, Escape and backdrop for free.
 *  Pass a stable `id` via the element if you need to open it from CSS; state is controlled by `open`. */
export function Dialog({
  open,
  onClose,
  title,
  description,
  footer,
  size = "md",
  showClose = true,
  children,
  className,
}: DialogProps) {
  const ref = React.useRef<HTMLDialogElement | null>(null);
  const titleId = React.useRef<string | null>(null);
  if (titleId.current == null) {
    dialogSeq += 1;
    titleId.current = `ezm-dialog-${dialogSeq}`;
  }
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      if (typeof el.showModal === "function") el.showModal();
      else el.setAttribute("open", "");
    } else if (!open && el.open) {
      if (typeof el.close === "function") el.close();
      else el.removeAttribute("open");
    }
  }, [open]);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    el.addEventListener("cancel", onCancel);
    return () => el.removeEventListener("cancel", onCancel);
  }, [onClose]);
  return (
    <dialog
      ref={ref}
      className={cx("ezm-dialog", className)}
      data-size={size}
      aria-labelledby={titleId.current ?? undefined}
      onClose={onClose}
    >
      <div className="ezm-dialog__body">
        <header className="ezm-dialog__head">
          <div>
            <h2 className="ezm-dialog__title" id={titleId.current ?? undefined}>{title}</h2>
            {description != null ? <p className="ezm-dialog__desc">{description}</p> : null}
          </div>
          {showClose ? (
            <button type="button" className="ezm-dialog__close" onClick={onClose} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          ) : null}
        </header>
        <div className="ezm-dialog__content">{children}</div>
        {footer != null ? <footer className="ezm-dialog__foot">{footer}</footer> : null}
      </div>
    </dialog>
  );
}
