import { Concept } from "../types";
import { variables } from "./variables";
import { primitiveDataTypes } from "./primitive-data-types";
import { arraysLists } from "./arrays-lists";
import { mapsObjectsDictionaries } from "./maps-objects-dictionaries";
import { ifElse } from "./if-else";
import { switchMatch } from "./switch-match";
import { loops } from "./loops";
import { foreachIteration } from "./foreach-iteration";
import { functions } from "./functions";
import { returnValues } from "./return-values";
import { classObjectBasics } from "./class-object-basics";
import { interfacesProtocols } from "./interfaces-protocols";
import { exceptionsErrorHandling } from "./exceptions-error-handling";
import { fileIoBasics } from "./file-io-basics";
import { stringFormatting } from "./string-formatting";
import { collectionOperations } from "./collection-operations";

export const concepts: Concept[] = [
  variables,
  primitiveDataTypes,
  arraysLists,
  mapsObjectsDictionaries,
  ifElse,
  switchMatch,
  loops,
  foreachIteration,
  functions,
  returnValues,
  classObjectBasics,
  interfacesProtocols,
  exceptionsErrorHandling,
  fileIoBasics,
  stringFormatting,
  collectionOperations,
];

export function getConceptBySlug(slug: string): Concept | undefined {
  return concepts.find((c) => c.slug === slug);
}

export function getConceptsByCategory(category: string): Concept[] {
  return concepts.filter((c) => c.category === category);
}

export function searchConcepts(query: string): Concept[] {
  const q = query.toLowerCase();
  return concepts.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.slug.includes(q)
  );
}
