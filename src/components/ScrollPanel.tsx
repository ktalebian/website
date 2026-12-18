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
