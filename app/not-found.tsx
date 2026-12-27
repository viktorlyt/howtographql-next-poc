import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-300">
        This proof of concept currently includes the landing page and two
        Fundamentals lessons.
      </p>
      <Link href="/" className="mt-6 inline-block text-[#e10098]">
        Back to overview
      </Link>
    </main>
  );
}
