export type Lesson = {
  slug: string;
  href: `/basics/${string}`;
  title: string;
  pageTitle: string;
  description: string;
  duration: string;
  searchText: string;
};

export const lessons: Lesson[] = [
  {
    slug: "0-introduction",
    href: "/basics/0-introduction",
    title: "Introduction",
    pageTitle: "Learn GraphQL Fundamentals with Fullstack Tutorial",
    description:
      "Learn all about GraphQL and why it is an API technology that's superior to REST. It is not only for React & Javascript developers but can be used for any API.",
    duration: "5 min",
    searchText:
      "GraphQL introduction REST API query language Facebook open source declarative data fetching mobile usage frontend frameworks rapid feature development React.js Conf community Netflix Coursera Falcor GitHub Twitter Yelp Shopify GraphQL Conf GraphQL Weekly quiz database SQL",
  },
  {
    slug: "2-core-concepts",
    href: "/basics/2-core-concepts",
    title: "Core Concepts",
    pageTitle: "GraphQL Core Concepts Tutorial",
    description:
      "Learn about the basic GraphQL language concepts, such as Queries, Mutations, Subscriptions and the GraphQL Schema & SDL.",
    duration: "15 min",
    searchText:
      "Core Concepts Schema Definition Language SDL Person Post queries mutations subscriptions allPersons allPosts createPerson playground schema types fields arguments root field payload realtime GraphQL Weekly",
  },
];

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function getAdjacentLessons(slug: string): {
  previous: Lesson | null;
  next: Lesson | null;
} {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: lessons[index - 1] ?? null,
    next: lessons[index + 1] ?? null,
  };
}
