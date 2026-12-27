import { lessons, type Lesson } from "@/lib/lessons";

export type SearchResult = Pick<Lesson, "href" | "title" | "description">;

export function searchLessons(query: string): SearchResult[] {
  const normalized = query.trim().toLowerCase();

  if (normalized.length === 0) {
    return [];
  }

  return lessons
    .filter((lesson) => {
      const haystack = `${lesson.title} ${lesson.description} ${lesson.searchText}`.toLowerCase();
      return haystack.includes(normalized);
    })
    .map(({ href, title, description }) => ({ href, title, description }));
}
