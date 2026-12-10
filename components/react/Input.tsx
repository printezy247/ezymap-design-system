import * as React from "react";
import { cx } from "./utils";
export type FieldSize = "sm" | "md";
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label text. Required: visible labels, not placeholder-only. */
  label: React.ReactNode;
  /** Helper text under the field. Reserved space: the line never shifts layout. */
  helperText?: React.ReactNode;
  /** Error message. Replaces helper text, sets aria-invalid and links via aria-describedby. */
  error?: React.ReactNode;
  /** Marks the field invalid. Implied when `error` is set. */
  invalid?: boolean;
  size?: FieldSize;
  /** Monospace content (prices, levels, codes). */
  mono?: boolean;
  /** Element before the value, inside the box (e.g. "$"). */
  prefix?: React.ReactNode;
  /** Element after the value, inside the box (e.g. "USD"). */
  suffix?: React.ReactNode;
}
let fieldSeq = 0;
/** Text input with a visible label, helper text and inline validation. */
export function Input({
  label,
  helperText,
  error,
  invalid,
  size = "md",
  mono = false,
  prefix,
  suffix,
  id,
  className,
  ...rest
}: InputProps) {
  const fallbackId = React.useRef<string | null>(null);
  if (fallbackId.current == null) {
    fieldSeq += 1;
    fallbackId.current = `ezm-field-${fieldSeq}`;
  }
  const inputId = id ?? fallbackId.current;
  const helpId = error != null || helperText != null ? `${inputId}-help` : undefined;
  const isInvalid = invalid || error != null;
  return (
    <div className={cx("ezm-field", className)} data-size={size}>
      <label className="ezm-field__label" htmlFor={inputId}>{label}</label>
      <div className={cx("ezm-field__box", mono && "ezm-field__box--mono")} data-invalid={isInvalid ? "" : undefined}>
        {prefix != null ? <span className="ezm-field__affix" aria-hidden="true">{prefix}</span> : null}
        <input
          id={inputId}
          className="ezm-field__input"
          aria-invalid={isInvalid ? true : undefined}
          aria-describedby={helpId}
          {...rest}
        />
        {suffix != null ? <span className="ezm-field__affix" aria-hidden="true">{suffix}</span> : null}
      </div>
      <p className="ezm-field__help" id={helpId} data-error={error != null ? "" : undefined}>
        {error != null ? error : helperText}
      </p>
    </div>
  );
}
