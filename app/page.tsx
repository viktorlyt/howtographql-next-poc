import Link from "next/link";
import { lessons } from "@/lib/lessons";

const comparison = [
  { label: "Framework", before: "Gatsby 1 beta", after: "Next.js App Router" },
  { label: "UI library", before: "React 15", after: "React 19" },
  { label: "Runtime", before: "Node 7.9", after: "Node 22 LTS" },
  { label: "Language", before: "JavaScript", after: "TypeScript (strict)" },
  {
    label: "Playground",
    before: "Hosted Graphcool sandbox (offline)",
    after: "In-browser graphql-js execution",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm font-medium text-[#e10098]">
        GraphQL Foundation 2027 Call for Projects
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
        A small, modern How to GraphQL proof of concept
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
        This repository modernizes two Fundamentals lessons from howtographql.com
        while preserving the original URLs. Lesson content is MDX, and the Core
        Concepts playground executes GraphQL in the browser.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Before vs. after</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
              <tr>
                <th className="px-4 py-3 font-medium">Area</th>
                <th className="px-4 py-3 font-medium">Before</th>
                <th className="px-4 py-3 font-medium">After</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-zinc-200 dark:border-zinc-800"
                >
                  <td className="px-4 py-3 font-medium">{row.label}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-300">
                    {row.before}
                  </td>
                  <td className="px-4 py-3">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Migrated lessons</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {lessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={lesson.href}
              className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-pink-300 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                {lesson.duration}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{lesson.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {lesson.description}
              </p>
              <p className="mt-4 text-sm font-medium text-[#e10098]">{lesson.href}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
