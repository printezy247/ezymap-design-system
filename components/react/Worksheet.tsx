import * as React from "react";
import { cx } from "./utils";
export type CalloutTone = "primary" | "warning" | "danger" | "neutral";
export interface CalloutProps {
  /** Left rule + tint: primary green, warning gold, danger red, neutral quiet. */
  tone?: CalloutTone;
  /** Optional short heading. */
  title?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}
/** Callout panel with a left rule: rules, definitions and cautions that must not be missed.
 *  Works on screen and in print (the print engine maps it to .panel). */
export function Callout({ tone = "primary", title, children, className }: CalloutProps) {
  return (
    <aside className={cx("ezm-callout", className)} data-tone={tone}>
      {title != null ? <p className="ezm-callout__title">{title}</p> : null}
      <div className="ezm-callout__body">{children}</div>
    </aside>
  );
}
export interface NumberedStepsProps {
  items: Array<{ title: React.ReactNode; body?: React.ReactNode }>;
  /** Restart numbering from a value, e.g. continuing a lesson. */
  start?: number;
  className?: string;
}
/** Numbered lesson steps with a hairline between rows. Counters are CSS, so printing keeps them. */
export function NumberedSteps({ items, start = 1, className }: NumberedStepsProps) {
  return (
    <ol className={cx("ezm-steps", className)} style={{ counterReset: `ezm-steps ${start - 1}` }}>
      {items.map((item, i) => (
        <li key={i}>
          <span className="ezm-steps__title">{item.title}</span>
          {item.body != null ? <span className="ezm-steps__body">{item.body}</span> : null}
        </li>
      ))}
    </ol>
  );
}
export interface ChecklistRowProps {
  label: React.ReactNode;
  /** Renders a write-in line instead of a checkbox (worksheets, print). */
  writeIn?: boolean;
  /** Checked state. Uncontrolled when omitted; use with a real input. */
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Secondary line under the label. */
  hint?: React.ReactNode;
  className?: string;
}
let checkSeq = 0;
/** Checklist row with a checkbox or a write-in rule. Print-safe: the box is a real input. */
export function ChecklistRow({ label, writeIn = false, checked, onChange, hint, className }: ChecklistRowProps) {
  const id = React.useRef<string | null>(null);
  if (id.current == null) {
    checkSeq += 1;
    id.current = `ezm-check-${checkSeq}`;
  }
  return (
    <div className={cx("ezm-check", className)} data-write-in={writeIn ? "" : undefined}>
      {writeIn ? (
        <>
          <span className="ezm-check__label">{label}</span>
          {hint != null ? <span className="ezm-check__hint">{hint}</span> : null}
          <span className="ezm-check__line" aria-hidden="true" />
        </>
      ) : (
        <>
          <input
            id={id.current}
            type="checkbox"
            className="ezm-check__box"
            checked={checked}
            onChange={(e) => onChange?.(e.target.checked)}
          />
          <label className="ezm-check__label" htmlFor={id.current}>{label}</label>
          {hint != null ? <span className="ezm-check__hint">{hint}</span> : null}
        </>
      )}
    </div>
  );
}
