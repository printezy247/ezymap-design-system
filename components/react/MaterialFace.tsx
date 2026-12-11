import * as React from "react";
import { cx } from "./utils";

export type MaterialFace = "metal" | "green" | "gold" | "quiet";

export interface MaterialFaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which of the three EzyMap materials this facet is cut from. */
  material?: MaterialFace;
  /** Glyph or mono figure on the facet. It must not carry load-bearing copy. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * One facet of a flat 3D object: the brushed-metal, green or gold face of a
 * cube, coin or card edge. Importing the three materials as a single component
 * keeps a single source for the surface recipe instead of retyping gradients.
 *
 * Decorative by default (aria-hidden), because a facet is a surface, not a
 * message. Pass your own aria-label to opt a facet into an accessible name.
 */
const RECIPE: Record<MaterialFace, { bg: string; fg: string; hoist: string }> = {
  metal: { bg: "var(--gradient-metal)", fg: "var(--foreground)", hoist: "metal" },
  green: { bg: "var(--gradient-green)", fg: "var(--primary-foreground)", hoist: "green" },
  gold: { bg: "var(--gradient-gold)", fg: "var(--accent-foreground)", hoist: "gold" },
  quiet: { bg: "var(--surface-elevated)", fg: "var(--body-text)", hoist: "quiet" },
};

export function MaterialFace({ material = "metal", children, className, style, ...rest }: MaterialFaceProps) {
  const recipe = RECIPE[material];
  return (
    <div
      className={cx("ezm-material-face", `ezm-material-face--${material}`, className)}
      style={{ ...style, "--ezm-face-fg": recipe.fg } as React.CSSProperties}
      data-material={recipe.hoist}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Corner brackets for framing: decorative, purely structural. */
export interface CornerBracketProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: number;
  className?: string;
}

export function CornerBracket({ size = 18, className, style, ...rest }: CornerBracketProps) {
  return (
    <span
      className={cx("ezm-corner-bracket", className)}
      style={{ "--ezm-corner": `${size}px`, ...style } as React.CSSProperties}
      aria-hidden="true"
      {...rest}
    />
  );
}
