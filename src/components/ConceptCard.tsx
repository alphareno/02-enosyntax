import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { Concept } from "@/data/types";

interface ConceptCardProps {
  concept: Concept;
}

export function ConceptCard({ concept }: ConceptCardProps) {
  return (
    <Link
      href={`/concepts/${concept.slug}`}
      className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-violet-600"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400">
          <BookOpen className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          {concept.difficulty}
        </span>
      </div>

      <h3 className="mt-3 text-base font-semibold text-zinc-900 dark:text-white">
        {concept.title}
      </h3>

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {concept.description}
      </p>

      <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-violet-600 transition-colors group-hover:text-violet-700 dark:text-violet-400 dark:group-hover:text-violet-300">
        Explore
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>

      {/* Languages preview */}
      <div className="mt-3 flex flex-wrap gap-1">
        {concept.examples.slice(0, 6).map((ex) => (
          <span
            key={ex.language}
            className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
          >
            {ex.language}
          </span>
        ))}
        {concept.examples.length > 6 && (
          <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            +{concept.examples.length - 6}
          </span>
        )}
      </div>
    </Link>
  );
}
