import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPager } from "@/components/lesson-pager";
import { getAdjacentLessons, getLesson, lessons } from "@/lib/lessons";

const lessonModules = {
  "0-introduction": () => import("@/content/basics/0-introduction.mdx"),
  "2-core-concepts": () => import("@/content/basics/2-core-concepts.mdx"),
} as const;

type LessonSlug = keyof typeof lessonModules;

function isLessonSlug(slug: string): slug is LessonSlug {
  return slug in lessonModules;
}

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);

  if (!lesson) {
    return {};
  }

  return {
    title: lesson.pageTitle,
    description: lesson.description,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isLessonSlug(slug)) {
    notFound();
  }

  const lesson = getLesson(slug);

  if (!lesson) {
    notFound();
  }

  const { default: Lesson } = await lessonModules[slug]();
  const { previous, next } = getAdjacentLessons(slug);

  return (
    <article className="min-w-0">
      <p className="text-sm font-medium text-[#e10098]">GraphQL Fundamentals</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">{lesson.title}</h1>
      <p className="mt-3 text-sm text-zinc-500">{lesson.duration}</p>
      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert prose-a:text-[#e10098] prose-pre:rounded-lg">
        <Lesson />
      </div>
      <LessonPager previous={previous} next={next} />
    </article>
  );
}
