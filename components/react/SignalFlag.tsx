import * as React from "react";
import { cx } from "./utils";

export type SignalStatus = "pending" | "running" | "tp" | "be" | "sl" | "cancelled";

export interface SignalFlagProps {
  status: SignalStatus;
  /** Override the default label (Waiting, Running, Target, Break-even, Stopped, Cancelled). */
  children?: React.ReactNode;
  className?: string;
}

const STATUS_COLOR: Record<SignalStatus, string> = {
  pending: "var(--accent)",
  running: "var(--market-up)",
  tp: "var(--market-up)",
  be: "var(--status-neutral)",
  sl: "var(--status-stop)",
  cancelled: "var(--status-neutral)",
};
const STATUS_LABEL: Record<SignalStatus, string> = {
  pending: "Waiting",
  running: "Running",
  tp: "Target",
  be: "Break-even",
  sl: "Stopped",
  cancelled: "Cancelled",
};

/** Signal status flag. Running pulses, pending blinks, closed states hold still. */
export function SignalFlag({ status = "pending", children, className }: SignalFlagProps) {
  return (
    <span
      className={cx("ezm-flag", className)}
      style={{ ["--flag" as string]: STATUS_COLOR[status] ?? STATUS_COLOR.pending } as React.CSSProperties}
      data-pulse={status === "running" || status === "pending" ? status : undefined}
    >
      {children ?? STATUS_LABEL[status] ?? status}
    </span>
  );
}
