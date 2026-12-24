import { notFound } from "next/navigation";
import type { ReactNode } from "react";

interface Props {
  label: string;
  className: string;
  children: ReactNode;
}

export default function ScrollPanel({ label, className, children }: Props) {
  return (
    <div
      data-scroll-panel
      role="region"
      aria-label={label}
      tabIndex={0}
      className={`min-h-0 overflow-y-auto focus-visible:-outline-offset-2 ${className}`}
    >
      {children}
    </div>
  );
}

export type ListProps = { searchParams: Promise<{ page?: string }> };
export const pageSize = 10;

export function listUrl(path: string, page: number) {
  return page === 1 ? path : `${path}?page=${page}`;
}

export async function paginate<T>(
  entries: T[],
  path: string,
  params: ListProps["searchParams"],
) {
  const pages = Math.ceil(entries.length / pageSize);
  // Keep short lists static. Longer lists render only the requested page.
  if (pages <= 1) return { items: entries, pager: null, url: path };

  const page = Number((await params).page ?? 1);
  if (!Number.isInteger(page) || page < 1 || page > pages) notFound();
  const href = (n: number) => listUrl(path, n);
  const link = "flex min-h-11 min-w-11 items-center justify-center px-1 font-medium text-blue-700 hover:underline";

  return {
    url: href(page),
    items: entries.slice((page - 1) * pageSize, page * pageSize),
    pager: (
      <nav
        aria-label="Pagination"
        className="grid grid-cols-[1fr_auto_1fr] items-center border-y border-gray-200 px-1 text-sm text-gray-700"
      >
        {page > 1 && (
          <a className={link} rel="prev" href={href(page - 1)} aria-label="Previous page">
            ← Prev
          </a>
        )}
        <span className="col-start-2">Page {page} of {pages}</span>
        {page < pages && (
          <a className={link} rel="next" href={href(page + 1)} aria-label="Next page">
            Next →
          </a>
        )}
      </nav>
    ),
  };
}
