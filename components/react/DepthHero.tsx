import * as React from "react";
import { cx } from "./utils";
import { Tilt } from "./Tilt";

export interface DepthHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Depth layers, painted back to front. Each one gets its own transform scale. */
  layers?: React.ReactNode[];
  /** Vertical offset in px between consecutive layers (default 18). */
  spread?: number;
  /** Overall tilt in degrees (default 12); 0 flattens the stack. */
  tilt?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A painted depth stack: three or more layers stretched behind the hero object,
 * each pushed further back and scaled down so the object reads as floating in
 * space. Pure CSS `translate3d` + `scale`; nothing animates on its own.
 *
 * Use instead of trying to fake a scene with one gradient. Structure only: the
 * object on the middle layer is the consumer's, and it must stay readable.
 *
 * Far layers are deliberately low-contrast (transparency plus a small scale),
 * so a dark product read against the light ground still separates from it.
 */
export function DepthHero({ layers = [], spread = 18, tilt = 12, className, style, ...rest }: DepthHeroProps) {
  const count = Math.max(layers.length, 1);
  return (
    <div className={cx("ezm-stage", className)} style={{ ...style, perspective: "1200px" }} {...rest}>
      {layers.map((layer, i) => (
        <div
          key={i}
          className="ezm-depthhero__layer"
          style={
            {
              "--ezm-depth-i": i,
              "--ezm-depth-n": count,
              "--ezm-depth-spread": `${spread}px`,
              "--ezm-depth-tilt": `${tilt}deg`,
            } as React.CSSProperties
          }
        >
          {layer}
        </div>
      ))}
    </div>
  );
}

export interface ParallaxHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Depth weights per layer, index-aligned with `layers` (default 3). */
  depths?: number[];
  /** How long the scene takes to settle back to rest after the pointer leaves, in ms. */
  settleMs?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Pointer-tracked depth for a hero scene. Each layer is offset by its own
 * weight in `--px` / `--py`, so the far background barely moves and the hero
 * object leans toward the cursor. Returns to rest on pointer leave.
 *
 * Under prefers-reduced-motion the layers hold their baseline position instead
 * of following the pointer; the static composition stays intact.
 */
export function Parallax3D({
  layers = [],
  depths = [3, 8, 16],
  settleMs = 140,
  className,
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}: ParallaxHeroProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [shift, setShift] = React.useState({ x: 0, y: 0 });
  const settleTimer = React.useRef(0);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const root = rootRef.current;
    if (!root) return;

    const handle = (event: React.PointerEvent<HTMLDivElement>) => {
      if (media && media.matches) return;
      const box = root.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const x = Math.min(1, Math.max(-1, ((event.clientX - box.left) / box.width) * 2 - 1));
      const y = Math.min(1, Math.max(-1, ((event.clientY - box.top) / box.height) * 2 - 1));
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
      setShift({ x: Number(x.toFixed(3)), y: Number(y.toFixed(3)) });
    };

    const leave = () => {
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => setShift({ x: 0, y: 0 }), media && media.matches ? 0 : settleMs);
    };

    root.addEventListener("pointermove", handle, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      root.removeEventListener("pointermove", handle);
      root.removeEventListener("pointerleave", leave);
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
    };
  }, [settleMs]);

  return (
    <div
      ref={rootRef}
      className={cx("ezm-parallax-hero", className)}
      style={{ ...style, "--px": shift.x.toFixed(3), "--py": shift.y.toFixed(3) } as React.CSSProperties}
      onPointerMove={(event) => { handlePointer(event, onPointerMove); }}
      onPointerLeave={(event) => { handlePointer(event, onPointerLeave); }}
      {...rest}
    >
      {layers.map((layer, index) => (
        <div
          key={index}
          className="ezm-parallax-hero__layer"
          style={{ "--ezm-parallax-layer": depths[index % depths.length] ?? 0 } as React.CSSProperties}
        >
          {layer}
        </div>
      ))}
    </div>
  );
}

function handlePointer<T>(event: React.SyntheticEvent<T>, handler?: (event: React.SyntheticEvent<T>) => void) {
  handler && handler(event);
}

/** A tilt-aware card that sits inside a depth layer without stealing the layer's transform. */
export function DepthFace({ depth = 1, children, className, style, ...rest }: React.HTMLAttributes<HTMLDivElement> & { depth?: number }) {
  return (
    <Tilt className={className} style={style} {...rest}>
      {children}
    </Tilt>
  );
}
