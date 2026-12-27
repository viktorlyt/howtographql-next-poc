export type PlaygroundPreset = {
  id: string;
  label: string;
  query: string;
};

export const playgroundPresets: PlaygroundPreset[] = [
  {
    id: "all-persons",
    label: "Query all persons",
    query: `{
  allPersons {
    name
  }
}`,
  },
  {
    id: "nested-posts",
    label: "Query nested posts",
    query: `{
  allPersons {
    name
    age
    posts {
      title
    }
  }
}`,
  },
  {
    id: "create-person",
    label: "Create a person",
    query: `mutation {
  createPerson(name: "Bob", age: 36) {
    id
    name
    age
  }
}`,
  },
];
