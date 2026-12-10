import * as React from "react";
import { cx } from "./utils";
export interface Book3DProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Cover art: an <img> or any cover composition. Sits on the front plate. */
  cover: React.ReactNode;
  /** Title line printed on the spine area under the cover, mono, small. */
  title?: React.ReactNode;
  /** Opens wider on hover. Default true. */
  openOnHover?: boolean;
  className?: string;
}
/** 3D standing book: a cover plate over a back plate, tilting open on hover.
 *  For ebook previews and deck covers; the cover content is the consumer's. */
export function Book3D({ cover, title, openOnHover = true, className, ...rest }: Book3DProps) {
  return (
    <div className={cx("ezm-book", className)} data-open={openOnHover ? "" : undefined} {...rest}>
      <div className="ezm-book__back" aria-hidden="true" />
      <div className="ezm-book__cover">{cover}</div>
      {title != null ? <span className="ezm-book__title">{title}</span> : null}
    </div>
  );
}
export type ExtrudeTone = "ink" | "green" | "gold";
export interface ExtrudeTextProps {
  children: React.ReactNode;
  /** Offset tone: ink (default), green or gold. */
  tone?: ExtrudeTone;
  /** Depth in steps, 1 to 7. Default 4. */
  depth?: number;
  /** Heading element to render. Default "span". */
  as?: "span" | "h1" | "h2" | "h3";
  className?: string;
}
/** Offset-copy extruded type, the 3D mark treatment. Display face; use on short marks, never on running copy. */
export function ExtrudeText({ children, tone = "ink", depth = 4, as: Tag = "span", className }: ExtrudeTextProps) {
  const d = Math.min(7, Math.max(1, Math.round(depth)));
  const layers: string[] = [];
  for (let i = 1; i <= d; i++) {
    layers.push(`${i}px ${i}px 0 color-mix(in srgb, var(--foreground) ${Math.max(8, 16 - i * 2)}%, var(--background))`);
  }
  layers.push(`${d}px ${d}px 14px rgba(0, 0, 0, 0.35)`);
  return (
    <Tag className={cx("ezm-extrude", className)} data-tone={tone} style={{ textShadow: layers.join(", ") } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
