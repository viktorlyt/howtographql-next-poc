"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { searchLessons } from "@/lib/search";

export function Search() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const results = useMemo(() => searchLessons(query), [query]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-xs">
      <label className="sr-only" htmlFor="lesson-search">
        Search lessons
      </label>
      <input
        id="lesson-search"
        type="search"
        value={query}
        placeholder="Search lessons"
        autoComplete="off"
        role="combobox"
        aria-autocomplete="list"
        aria-controls={listId}
        aria-expanded={open && query.trim().length > 0}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        className="h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none ring-pink-500/30 placeholder:text-zinc-400 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
      />
      {open && query.trim().length > 0 ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-md border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
        >
          {results.length === 0 ? (
            <li className="px-3 py-2 text-sm text-zinc-500">No matching lessons</li>
          ) : (
            results.map((result) => (
              <li key={result.href}>
                <Link
                  href={result.href}
                  className="block px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                >
                  <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {result.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-500">
                    {result.description}
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
