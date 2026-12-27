import type { ReactNode } from "react";

export function Instruction({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose my-8 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-6 text-sky-950 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-100">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
        Instruction
      </p>
      <div className="space-y-3 [&_p]:m-0 [&_pre]:my-3">{children}</div>
    </aside>
  );
}
