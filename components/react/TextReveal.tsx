import * as React from "react";
import { cx } from "./utils";
export type TextRevealMode = "words" | "lines" | "underline";
export interface TextRevealProps {
  /** The words, lines or underlined phrase. Strings split on spaces (words) or newlines (lines). */
  children: React.ReactNode;
  /** words = stagger per word, lines = masked line rise, underline = gradient underline draws in. */
  mode?: TextRevealMode;
  /** Start delay in ms. */
  delay?: number;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  className?: string;
}
/** Reveal-on-mount text: words stagger in, lines rise out of a mask, or one phrase takes a drawn underline.
 *  Static and fully legible under reduced motion; content is visible with scripting off. */
export function TextReveal({ children, mode = "words", delay = 0, as: Tag = "span", className }: TextRevealProps) {
  if (mode === "underline") {
    return <Tag className={cx("ezm-underline", className)}>{children}</Tag>;
  }
  const items = mode === "words"
    ? String(children).split(/\s+/).filter(Boolean)
    : String(children).split("\n").filter(Boolean);
  return (
    <Tag className={cx(mode === "words" ? "ezm-words" : "ezm-line", className)}>
      {items.map((item, i) => (
        <span
          key={i}
          style={{
            ["--i" as string]: i,
            animationDelay: delay ? `calc(${delay}ms + ${i * (mode === "words" ? 60 : 90)}ms)` : undefined,
          } as React.CSSProperties}
        >
          {item}
          {mode === "words" ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
export interface CountUpProps {
  /** Target value. */
  value: number;
  /** Start value, default 0. */
  from?: number;
  /** Decimals, default 0. */
  decimals?: number;
  /** Duration in ms, default 900. */
  duration?: number;
  /** Prefix and suffix, e.g. "$" and "R". */
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /** Thousands separators, default true. */
  group?: boolean;
  className?: string;
}
function easeOut(t: number) { return 1 - Math.pow(1 - t, 3); }
/** Counts from one value to another on mount. Tabular numerals; reduced motion and scripting off show the final value. */
export function CountUp({ value, from = 0, decimals = 0, duration = 900, prefix, suffix, group = true, className }: CountUpProps) {
  const [shown, setShown] = React.useState(value);
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || duration <= 0) { setShown(value); return; }
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(from + (value - from) * easeOut(t));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    setShown(from);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, from, duration]);
  const text = (group
    ? shown.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : shown.toFixed(decimals));
  return (
    <span className={cx("ezm-count", className)} style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}{text}{suffix}
    </span>
  );
}
export interface RotatorProps {
  /** Words to cycle. The first is repeated internally for a seamless loop. */
  words: string[];
  /** Seconds per word, default 2.2. */
  secondsPerWord?: number;
  className?: string;
}
/** Rotating keyword: pure CSS steps track, static under reduced motion (shows the first word). */
export function Rotator({ words, secondsPerWord = 2.2, className }: RotatorProps) {
  const list = words.length > 1 ? [...words, words[0]] : words;
  const n = words.length || 1;
  return (
    <span className={cx("ezm-rotator", className)} style={{ ["--n" as string]: n } as React.CSSProperties}>
      <span className="ezm-rotator__track" style={{ animationDuration: `${n * secondsPerWord}s` }}>
        {list.map((w, i) => <span key={i}>{w}</span>)}
      </span>
    </span>
  );
}
