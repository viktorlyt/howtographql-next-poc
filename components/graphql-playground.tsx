"use client";

import { graphql } from "graphql";
import { useMemo, useState } from "react";
import { playgroundPresets } from "@/lib/graphql/presets";
import { lessonSchema, lessonSchemaSDL } from "@/lib/graphql/schema";
import { createSeedStore, type LessonStore } from "@/lib/graphql/store";

const defaultQuery = playgroundPresets[0]?.query ?? "{ allPersons { name } }";

export function GraphQLPlayground() {
  const [store, setStore] = useState<LessonStore>(() => createSeedStore());
  const [query, setQuery] = useState(defaultQuery);
  const [result, setResult] = useState("Run a query to see the result.");
  const [running, setRunning] = useState(false);
  const [schemaOpen, setSchemaOpen] = useState(false);

  const personCount = store.persons.length;
  const schemaPreview = useMemo(() => lessonSchemaSDL, []);

  async function runQuery(source = query) {
    setRunning(true);

    try {
      const nextStore: LessonStore = {
        persons: store.persons.map((person) => ({ ...person })),
        posts: store.posts.map((post) => ({ ...post })),
        nextPersonId: store.nextPersonId,
      };

      const execution = await graphql({
        schema: lessonSchema,
        source,
        contextValue: nextStore,
      });

      setStore(nextStore);
      setResult(JSON.stringify(execution, null, 2));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      setResult(JSON.stringify({ errors: [{ message }] }, null, 2));
    } finally {
      setRunning(false);
    }
  }

  function applyPreset(nextQuery: string) {
    setQuery(nextQuery);
    void runQuery(nextQuery);
  }

  function resetStore() {
    setStore(createSeedStore());
    setResult("In-memory data reset. Run a query to see the result.");
  }

  return (
    <section className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-col gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold">GraphQL Playground</h2>
          <p className="text-xs text-zinc-500">
            Executed in the browser with graphql-js. {personCount} people in memory.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSchemaOpen((open) => !open)}
            className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            {schemaOpen ? "Hide schema" : "Show schema"}
          </button>
          <button
            type="button"
            onClick={resetStore}
            className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Reset data
          </button>
          <button
            type="button"
            onClick={() => void runQuery()}
            disabled={running}
            className="rounded-md bg-[#e10098] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#c40086] disabled:opacity-60"
          >
            {running ? "Running…" : "Run"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        {playgroundPresets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset.query)}
            className="rounded-full border border-zinc-200 px-3 py-1 text-xs hover:border-pink-300 hover:text-[#e10098] dark:border-zinc-700"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {schemaOpen ? (
        <pre className="max-h-64 overflow-auto border-b border-zinc-200 bg-zinc-50 p-4 text-xs leading-5 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
          {schemaPreview}
        </pre>
      ) : null}

      <div className="grid lg:grid-cols-2">
        <label className="block border-b border-zinc-200 lg:border-r lg:border-b-0 dark:border-zinc-800">
          <span className="block px-4 pt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Query
          </span>
          <textarea
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            spellCheck={false}
            className="min-h-72 w-full resize-y bg-transparent px-4 py-3 font-mono text-sm leading-6 outline-none"
          />
        </label>
        <div>
          <span className="block px-4 pt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Result
          </span>
          <pre className="min-h-72 overflow-auto px-4 py-3 font-mono text-sm leading-6">
            {result}
          </pre>
        </div>
      </div>
    </section>
  );
}
