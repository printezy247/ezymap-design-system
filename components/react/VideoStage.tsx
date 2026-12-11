import * as React from "react";
import { cx } from "./utils";

export interface VideoStageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Frame ratio: 16:9 for YouTube and horizontal cuts, 9:16 for Shorts, Reels and TikTok, 4:5 for feed posts. */
  format?: "16:9" | "9:16" | "1:1" | "4:5";
  /** Caption line drawn in the bottom safe band; only the closing line of a beat. */
  caption?: string;
  /** Mono line above the frame (series, episode number). */
  overline?: string;
  /** Mono line in the frame's footer bar. */
  runningTitle?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Composition shell for a video frame or a still exported from one.
 *
 * Reserves the platform safe areas as padding rather than decoration: nothing
 * placed inside a 9:16 stage can be clipped by a TikTok or Reels caption bar.
 * 9:16 keeps the top 168px and the bottom 590px clear; 16:9 keeps 96px all round;
 * 1:1 and 4:5 keep a 96px margin.
 *
 * The stage declares the light ground the video system uses and nothing else.
 * It renders no graphics, no overlays and no playback: pair it with a canvas,
 * a <video> or a still image.
 */
const SAFE = {
  "16:9": { frame: "1920px 1080px", pad: "96px" },
  "9:16": { frame: "1080px 1920px", pad: "168px 64px 590px" },
  "1:1": { frame: "1080px 1080px", pad: "72px 64px" },
  "4:5": { frame: "1080px 1350px", pad: "72px 64px" },
};

export function VideoStage({
  format = "16:9",
  caption,
  overline,
  runningTitle,
  className,
  style,
  children,
  ...rest
}: VideoStageProps) {
  const safe = SAFE[format];
  return (
    <section
      className={cx("ezm-video-stage", className)}
      data-format={format}
      style={{ aspectRatio: safe.frame, padding: safe.pad, ...style } as React.CSSProperties}
      {...rest}
    >
      {overline && <div className="ezm-video-stage__overline">{overline}</div>}
      <div className="ezm-video-stage__frame">{children}</div>
      {runningTitle && <div className="ezm-video-stage__running">{runningTitle}</div>}
      {caption && <p className="ezm-video-stage__caption">{caption}</p>}
    </section>
  );
}
