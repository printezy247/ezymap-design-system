import * as React from "react";
import { cx } from "./utils";
export type BadgeTone = "success" | "warning" | "danger" | "neutral" | "info";
export type BadgeVariant = "soft" | "outline" | "solid";
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** success = market-up green, warning = accent gold, danger = destructive, neutral = status-neutral, info = primary green. */
  tone?: BadgeTone;
  /** soft = tinted fill (default), outline = hairline, solid = filled. */
  variant?: BadgeVariant;
  /** Leading dot. Decorative; the label carries the meaning. */
  dot?: boolean;
}
const TONE: Record<BadgeTone, string> = {
  success: "var(--market-up)",
  warning: "var(--accent)",
  danger: "var(--destructive)",
  neutral: "var(--status-neutral)",
  info: "var(--primary)",
};
/** Generic status badge. For signal lifecycle states use SignalFlag, for feed health FeedStatus. */
export function Badge({ tone = "neutral", variant = "soft", dot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx("ezm-badge", className)}
      data-tone={tone}
      data-variant={variant}
      style={{ ["--badge-tone" as string]: TONE[tone] } as React.CSSProperties}
      {...rest}
    >
      {dot ? <span className="ezm-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
