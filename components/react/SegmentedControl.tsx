import * as React from "react";
import { cx } from "./utils";
export interface SegmentedOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
}
export interface SegmentedControlProps<T extends string = string> {
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  /** Accessible name, e.g. "Timeframe". */
  label: string;
  size?: "sm" | "md";
  className?: string;
}
/** Single-select segmented control, rendered as a radiogroup of buttons. */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  label,
  size = "md",
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      className={cx("ezm-seg", className)}
      data-size={size}
      role="radiogroup"
      aria-label={label}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className="ezm-seg__opt"
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
