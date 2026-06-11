import Link from "next/link";
import { ArrowRight, Brain, Clock, HardDrive } from "lucide-react";
import type { Algorithm } from "@/data/types";

interface AlgorithmCardProps {
  algorithm: Algorithm;
}

export function AlgorithmCard({ algorithm }: AlgorithmCardProps) {
  return (
    <Link
      href={`/algorithms/${algorithm.slug}`}
      className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-indigo-600"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400">
          <Brain className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          {algorithm.difficulty}
        </span>
      </div>

      <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-white">
        {algorithm.title}
      </h3>

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {algorithm.description}
      </p>

      {/* Complexity badges */}
      <div className="mt-3 flex items-center gap-3">
        <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
          <Clock className="h-3 w-3" />
          <span>{algorithm.timeComplexity}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
          <HardDrive className="h-3 w-3" />
          <span>{algorithm.spaceComplexity}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors group-hover:text-indigo-700 dark:text-indigo-400 dark:group-hover:text-indigo-300">
        Explore
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
