import type { Metadata } from "next";
import { algorithms } from "@/data/algorithms";
import { AlgorithmCard } from "@/components/AlgorithmCard";

export const metadata: Metadata = {
  title: "13 Must-Know Algorithms",
  description:
    "Essential algorithms every programmer should know, with examples in 15+ languages.",
};

export default function AlgorithmsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          13 Must-Know Algorithms
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Essential algorithms every programmer should know. Each one includes
          time/space complexity, common mistakes, and implementations in 8+
          languages.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {algorithms.map((algo) => (
          <AlgorithmCard key={algo.slug} algorithm={algo} />
        ))}
      </div>
    </div>
  );
}
