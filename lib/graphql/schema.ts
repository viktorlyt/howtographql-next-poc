import {
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString,
  printSchema,
} from "graphql";
import type { LessonStore, PersonRecord, PostRecord } from "@/lib/graphql/store";

const PersonType: GraphQLObjectType<PersonRecord, LessonStore> =
  new GraphQLObjectType<PersonRecord, LessonStore>({
    name: "Person",
    fields: () => ({
      id: { type: new GraphQLNonNull(GraphQLID) },
      name: { type: new GraphQLNonNull(GraphQLString) },
      age: { type: new GraphQLNonNull(GraphQLInt) },
      posts: {
        type: new GraphQLNonNull(
          new GraphQLList(new GraphQLNonNull(PostType)),
        ),
        resolve: (person, _args, store) =>
          store.posts.filter((post) => post.authorId === person.id),
      },
    }),
  });

const PostType: GraphQLObjectType<PostRecord, LessonStore> =
  new GraphQLObjectType<PostRecord, LessonStore>({
    name: "Post",
    fields: () => ({
      id: { type: new GraphQLNonNull(GraphQLID) },
      title: { type: new GraphQLNonNull(GraphQLString) },
      author: {
        type: new GraphQLNonNull(PersonType),
        resolve: (post, _args, store) => {
          const author = store.persons.find((person) => person.id === post.authorId);

          if (!author) {
            throw new Error(`Author ${post.authorId} was not found.`);
          }

          return author;
        },
      },
    }),
  });

function takeLast<T>(items: T[], last: number | null | undefined): T[] {
  if (typeof last !== "number") {
    return items;
  }

  return items.slice(-Math.max(last, 0));
}

const QueryType = new GraphQLObjectType<unknown, LessonStore>({
  name: "Query",
  fields: {
    allPersons: {
      type: new GraphQLNonNull(
        new GraphQLList(new GraphQLNonNull(PersonType)),
      ),
      args: {
        last: { type: GraphQLInt },
      },
      resolve: (_source, args: { last?: number | null }, store) =>
        takeLast(store.persons, args.last),
    },
    allPosts: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PostType))),
      args: {
        last: { type: GraphQLInt },
      },
      resolve: (_source, args: { last?: number | null }, store) =>
        takeLast(store.posts, args.last),
    },
  },
});

const MutationType = new GraphQLObjectType<unknown, LessonStore>({
  name: "Mutation",
  fields: {
    createPerson: {
      type: new GraphQLNonNull(PersonType),
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        age: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (_source, args: { name: string; age: number }, store) => {
        const person: PersonRecord = {
          id: String(store.nextPersonId),
          name: args.name,
          age: args.age,
        };

        store.persons.push(person);
        store.nextPersonId += 1;

        return person;
      },
    },
  },
});

export const lessonSchema = new GraphQLSchema({
  query: QueryType,
  mutation: MutationType,
});

export const lessonSchemaSDL = printSchema(lessonSchema);
