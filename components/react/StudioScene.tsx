import * as React from "react";
import { cx } from "./utils";
export type StudioSceneKind = "stack" | "range" | "relay";
export interface StudioSceneProps {
  /** stack = three plates fan in depth, range = scan across a band, relay = pulse along three nodes. */
  kind?: StudioSceneKind;
  /** 16:9 by default; portrait for 9:16 video stages. */
  format?: "landscape" | "portrait";
  /** Plays the loop. Off renders the static final pose (video stills, reduced motion). */
  playing?: boolean;
  className?: string;
}
/** Decorative market scene from the motion studio: stack, range or relay.
 *  Carries no data. Add the visible title in the caller; ARIA-hidden by design. */
export function StudioScene({ kind = "stack", format = "landscape", playing = true, className }: StudioSceneProps) {
  const bars = [35, 52, 46, 68, 88];
  return (
    <div
      className={cx("ezm-scene", className)}
      data-scene={kind}
      data-format={format}
      data-motion={playing ? "ready" : undefined}
      aria-hidden="true"
    >
      <div className="ezm-scene__visual">
        {kind === "stack" ? (
          <div className="ezm-scene__stack">
            <div className="ezm-scene__plate" />
            <div className="ezm-scene__plate" />
            <div className="ezm-scene__plate">
              {bars.map((b, i) => <i key={i} style={{ ["--bar" as string]: `${b}%` } as React.CSSProperties} />)}
            </div>
          </div>
        ) : null}
        {kind === "range" ? (
          <div className="ezm-scene__range">
            <div className="ezm-scene__zone" />
            <svg viewBox="0 0 300 180" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d="M0 135L29 118L57 128L85 93L113 105L145 79L172 89L206 58L234 73L268 60L300 34" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="ezm-scene__marker" />
          </div>
        ) : null}
        {kind === "relay" ? (
          <div className="ezm-scene__relay">
            <div className="ezm-scene__rail" />
            <span className="ezm-scene__node" /><span className="ezm-scene__node" /><span className="ezm-scene__node" />
            <div className="ezm-scene__pulse" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
