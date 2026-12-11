import * as React from "react";
import { cx } from "./utils";

export interface TwinFaceStackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Side-by-side cards. Two cards are always rendered; with `items` the two faces take the first and last entry. */
  cards?: React.ReactNode[];
  gap?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A divided two-face comparison: two cards pushed apart with a gold seam
 * between them, the first face leading. Reads as "before / after", "rule /
 * counter-example" or "entry / exit" without an arrow.
 *
 * Every face is a real card with its own border: the seam is the only joint,
 * so nothing wraps around a shared container. Put a mono label inside each
 * face to say which side is which.
 */
export function TwinFaceStack({ cards = [], gap = 18, className, style, ...rest }: TwinFaceStackProps) {
  return (
    <div className={cx("ezm-twin", className)} style={{ "--ezm-twin-gap": `${gap}px`, ...style } as React.CSSProperties} {...rest}>
      <div className="ezm-twin__face">{cards[0]}</div>
      <div className="ezm-twin__seam" aria-hidden="true" />
      <div className="ezm-twin__face">{cards[1]}</div>
    </div>
  );
}
