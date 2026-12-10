import * as React from "react";
import { cx } from "./utils";
export type TabsVariant = "underline" | "enclosed";
export interface TabItem {
  value: string;
  label: React.ReactNode;
  /** Panel content. Omit to render panels yourself (keep the same value wiring). */
  content?: React.ReactNode;
  /** Marks the tab as disabled; skipped in arrow-key navigation. */
  disabled?: boolean;
}
export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  variant?: TabsVariant;
  /** Accessible name for the tab list, e.g. "Signal board views". */
  label: string;
  className?: string;
}
/** Roving-tabindex tab strip with arrow-key navigation. */
export function Tabs({ items, value, onChange, variant = "underline", label, className }: TabsProps) {
  const enabled = items.filter((t) => !t.disabled);
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const idx = Math.max(0, enabled.findIndex((t) => t.value === value));
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % enabled.length;
    if (e.key === "ArrowLeft") next = (idx - 1 + enabled.length) % enabled.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = enabled.length - 1;
    const target = enabled[next];
    if (!target) return;
    onChange(target.value);
    const node = refs.current[items.indexOf(target)];
    if (node) node.focus();
  };
  return (
    <div className={cx("ezm-tabs", className)} data-variant={variant}>
      <div className="ezm-tabs__list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((t, i) => {
          const selected = t.value === value;
          return (
            <button
              key={t.value}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="tab"
              id={`ezm-tab-${t.value}`}
              aria-selected={selected}
              aria-controls={`ezm-panel-${t.value}`}
              tabIndex={selected ? 0 : -1}
              disabled={t.disabled}
              className="ezm-tabs__tab"
              onClick={() => onChange(t.value)}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {items.filter((t) => t.content != null).map((t) => (
        <div
          key={t.value}
          role="tabpanel"
          id={`ezm-panel-${t.value}`}
          aria-labelledby={`ezm-tab-${t.value}`}
          hidden={t.value !== value}
          className="ezm-tabs__panel"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
