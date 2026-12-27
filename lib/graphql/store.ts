export type PersonRecord = {
  id: string;
  name: string;
  age: number;
};

export type PostRecord = {
  id: string;
  title: string;
  authorId: string;
};

export type LessonStore = {
  persons: PersonRecord[];
  posts: PostRecord[];
  nextPersonId: number;
};

export function createSeedStore(): LessonStore {
  return {
    persons: [
      { id: "1", name: "Johnny", age: 28 },
      { id: "2", name: "Sarah", age: 31 },
      { id: "3", name: "Alice", age: 24 },
    ],
    posts: [
      { id: "p1", title: "GraphQL is the better REST", authorId: "1" },
      { id: "p2", title: "Understanding schemas", authorId: "2" },
      { id: "p3", title: "Declarative data fetching", authorId: "1" },
    ],
    nextPersonId: 4,
  };
}
