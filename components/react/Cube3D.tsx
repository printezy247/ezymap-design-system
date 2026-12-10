import * as React from "react";
import { cx } from "./utils";
export interface Cube3DProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Edge length in px. Default 90. */
  size?: number;
  /** Children render on the metal face. */
  children?: React.ReactNode;
  className?: string;
}
/** Rotating cube with three material facets: metal, green, gold. Decorative: it renders no data. */
export function Cube3D({ size = 90, children, className, style, ...rest }: Cube3DProps) {
  const half = size / 2;
  return (
    <div className={cx("ezm-stage", className)} style={style} {...rest}>
      <div className="ezm-cube-3d" style={{ width: size, height: size, position: "relative" }} aria-hidden="true">
        <div className="ezm-cube-face" style={{ transform: `translateZ(${half}px)` }}>{children}</div>
        <div className="ezm-cube-face" style={{ transform: `rotateY(90deg) translateZ(${half}px)` }} />
        <div className="ezm-cube-face" style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
}
export interface Orbit3DProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Marker count, 2 to 8. Default 3. */
  markers?: number;
  className?: string;
}
/** Tilted ring of markers orbiting a centre point. Decorative. */
export function Orbit3D({ markers = 3, className, style, ...rest }: Orbit3DProps) {
  const n = Math.min(8, Math.max(2, markers));
  return (
    <div className={cx("ezm-stage", className)} style={style} {...rest} aria-hidden="true">
      <div className="ezm-orbit-3d">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="ezm-orbit-3d-marker" style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
export interface FlipCardProps {
  /** Front face content. */
  front: React.ReactNode;
  /** Back face content, shown rotated 180 degrees. */
  back: React.ReactNode;
  /** Controlled flip. Omit to flip on hover or keyboard focus. */
  flipped?: boolean;
  /** Minimum height in px. Default 160. */
  minHeight?: number;
  className?: string;
}
/** 3D card flip: rotateY 180 degrees on hover/focus, or controlled via `flipped`. */
export function FlipCard({ front, back, flipped, minHeight = 160, className }: FlipCardProps) {
  const controlled = flipped != null;
  return (
    <div
      className={cx("ezm-flip", className)}
      data-flipped={controlled ? (flipped ? "" : undefined) : undefined}
      style={{ minHeight }}
      tabIndex={0}
    >
      <div className="ezm-flip__inner" style={{ transform: controlled && flipped ? "rotateY(180deg)" : undefined }}>
        <div className="ezm-flip__face" style={{ position: controlled ? "absolute" : undefined, inset: controlled ? 0 : undefined }}>{front}</div>
        <div className="ezm-flip__face ezm-flip__back">{back}</div>
      </div>
    </div>
  );
}
