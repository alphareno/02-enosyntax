import { Algorithm } from "../types";
import { linearSearch } from "./linear-search";
import { binarySearch } from "./binary-search";
import { bubbleSort } from "./bubble-sort";
import { palindromeCheck } from "./palindrome-check";
import { factorial } from "./factorial";
import { fibonacci } from "./fibonacci";
import { maxMinScan } from "./max-min-scan";
import { duplicateDetection } from "./duplicate-detection";
import { frequencyCounting } from "./frequency-counting";
import { prefixSum } from "./prefix-sum";
import { twoSum } from "./two-sum";
import { reverseString } from "./reverse-string";
import { matrixTraversal } from "./matrix-traversal";

export const algorithms: Algorithm[] = [
  linearSearch,
  binarySearch,
  bubbleSort,
  palindromeCheck,
  factorial,
  fibonacci,
  maxMinScan,
  duplicateDetection,
  frequencyCounting,
  prefixSum,
  twoSum,
  reverseString,
  matrixTraversal,
];

export function getAlgorithmBySlug(slug: string): Algorithm | undefined {
  return algorithms.find((a) => a.slug === slug);
}

export function searchAlgorithms(query: string): Algorithm[] {
  const q = query.toLowerCase();
  return algorithms.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.slug.includes(q)
  );
}
