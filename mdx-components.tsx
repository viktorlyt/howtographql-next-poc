import type { MDXComponents } from "mdx/types";
import { GraphQLPlayground } from "@/components/graphql-playground";
import { Instruction } from "@/components/instruction";
import { Quiz } from "@/components/quiz";

const components: MDXComponents = {
  Instruction,
  Quiz,
  GraphQLPlayground,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
