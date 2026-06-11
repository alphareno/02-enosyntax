import { ConceptCategory } from "./types";

export const categories: ConceptCategory[] = [
  {
    id: "fundamentals",
    name: "Fundamentals",
    description: "Core building blocks of every program",
    icon: "Box",
    concepts: [
      "variables",
      "primitive-data-types",
      "string-formatting",
      "arrays-lists",
      "maps-objects-dictionaries",
    ],
  },
  {
    id: "control-flow",
    name: "Control Flow",
    description: "Direct the execution path of your code",
    icon: "GitBranch",
    concepts: ["if-else", "switch-match", "loops", "foreach-iteration"],
  },
  {
    id: "functions",
    name: "Functions & Returns",
    description: "Organize code into reusable blocks",
    icon: "Blocks",
    concepts: ["functions", "return-values"],
  },
  {
    id: "oop",
    name: "OOP Basics",
    description: "Model real-world concepts with objects",
    icon: "Boxes",
    concepts: [
      "class-object-basics",
      "interfaces-protocols",
    ],
  },
  {
    id: "error-handling",
    name: "Error Handling",
    description: "Deal with things going wrong gracefully",
    icon: "ShieldAlert",
    concepts: ["exceptions-error-handling"],
  },
  {
    id: "io",
    name: "I/O & Data",
    description: "Read, write, and format data",
    icon: "FileText",
    concepts: ["file-io-basics", "collection-operations"],
  },
  {
    id: "algorithms",
    name: "13 Must-Know Algorithms",
    description: "Essential algorithms every programmer should know",
    icon: "Brain",
    concepts: [
      "linear-search",
      "binary-search",
      "bubble-sort",
      "palindrome-check",
      "factorial",
      "fibonacci",
      "max-min-scan",
      "duplicate-detection",
      "frequency-counting",
      "prefix-sum",
      "two-sum",
      "reverse-string",
      "matrix-traversal",
    ],
  },
];

export function getCategoryByConceptSlug(slug: string): ConceptCategory | undefined {
  return categories.find((c) => c.concepts.includes(slug));
}
