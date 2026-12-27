"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { lessons } from "@/lib/lessons";

export function LessonSidebar() {
  const pathname = usePathname();

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
        GraphQL Fundamentals
      </p>
      <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {lessons.map((lesson) => {
          const active = pathname === lesson.href;

          return (
            <Link
              key={lesson.slug}
              href={lesson.href}
              className={`min-w-fit rounded-md px-3 py-2 text-sm transition ${
                active
                  ? "bg-pink-50 font-medium text-[#e10098] dark:bg-pink-950/40"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              }`}
            >
              <span className="block">{lesson.title}</span>
              <span className="text-xs text-zinc-400">{lesson.duration}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
