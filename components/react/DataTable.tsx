import * as React from "react";
import { cx } from "./utils";
import { Skeleton } from "./Skeleton";
import { EmptyState } from "./StatePanels";
export interface DataColumn<T> {
  key: string;
  header: React.ReactNode;
  /** Right-align numbers. */
  numeric?: boolean;
  /** Column width as a CSS length or a fraction of the table ("1.4fr"). Defaults to an even share. */
  width?: string;
  render?: (row: T, index: number) => React.ReactNode;
}
export interface DataTableProps<T = Record<string, unknown>> {
  columns: Array<DataColumn<T>>;
  rows: T[];
  /** Shows skeleton rows instead of content. */
  loading?: boolean;
  /** Shown in place of the body when rows is empty. */
  empty?: React.ReactNode;
  /** Row key, default row index. */
  rowKey?: (row: T, index: number) => string | number;
  /** Accessible table name. Better still, put a visible heading above it. */
  label: string;
  stickyHeader?: boolean;
  className?: string;
}
/** Data table on a clean grid: hairline rows, tabular numerals, loading and empty states built in. */
export function DataTable<T = Record<string, unknown>>({
  columns,
  rows,
  loading = false,
  empty,
  rowKey,
  label,
  stickyHeader = false,
  className,
}: DataTableProps<T>) {
  const emptyBody = !loading && rows.length === 0;
  return (
    <div className={cx("ezm-table", className)} data-sticky={stickyHeader ? "" : undefined}>
      <table aria-label={label} aria-busy={loading || undefined}>
        <colgroup>
          {columns.map((c) => (
            <col key={c.key} style={c.width ? { width: c.width } : undefined} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" data-numeric={c.numeric ? "" : undefined}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 4 }, (_, i) => (
                <tr key={i} className="ezm-table__row">
                  {columns.map((c) => (
                    <td key={c.key}>
                      <Skeleton height={13} width={c.numeric ? "56%" : "82%"} className="ezm-table__skeleton" />
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row, i) => (
                <tr key={rowKey ? rowKey(row, i) : i} className="ezm-table__row">
                  {columns.map((c) => (
                    <td key={c.key} data-numeric={c.numeric ? "" : undefined}>
                      {c.render ? c.render(row, i) : String((row as Record<string, unknown>)[c.key] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>
      {emptyBody ? (
        <div className="ezm-table__empty">
          {empty ?? <EmptyState title="Nothing here yet" description="Rows will appear once data lands." />}
        </div>
      ) : null}
    </div>
  );
}
