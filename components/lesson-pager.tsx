import Link from "next/link";
import type { Lesson } from "@/lib/lessons";

export function LessonPager({
  previous,
  next,
}: {
  previous: Lesson | null;
  next: Lesson | null;
}) {
  return (
    <nav className="mt-12 flex flex-col gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:justify-between dark:border-zinc-800">
      {previous ? (
        <Link
          href={previous.href}
          className="rounded-md border border-zinc-200 px-4 py-3 text-sm hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          <span className="block text-xs uppercase tracking-wide text-zinc-500">
            Previous
          </span>
          {previous.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={next.href}
          className="rounded-md border border-zinc-200 px-4 py-3 text-sm hover:bg-zinc-50 sm:text-right dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          <span className="block text-xs uppercase tracking-wide text-zinc-500">
            Next
          </span>
          {next.title}
        </Link>
      ) : (
        <Link
          href="/"
          className="rounded-md border border-zinc-200 px-4 py-3 text-sm hover:bg-zinc-50 sm:text-right dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          <span className="block text-xs uppercase tracking-wide text-zinc-500">
            Done
          </span>
          Back to overview
        </Link>
      )}
    </nav>
  );
}
