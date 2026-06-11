import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { algorithms, getAlgorithmBySlug } from "@/data/algorithms";
import { Sidebar } from "@/components/Sidebar";
import { LanguageTabs } from "@/components/LanguageTabs";
import { InfoBox } from "@/components/InfoBox";
import { Clock, HardDrive } from "lucide-react";
import Link from "next/link";

export function generateStaticParams() {
  return algorithms.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const algo = getAlgorithmBySlug(slug);
  if (!algo) return {};
  return {
    title: algo.title,
    description: algo.description,
  };
}

export default async function AlgorithmPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const algo = getAlgorithmBySlug(slug);
  if (!algo) notFound();

  const related = (algo.relatedAlgorithms || [])
    .map((s) => algorithms.find((a) => a.slug === s))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex gap-8">
        <Sidebar type="algorithms" currentSlug={slug} />

        <article className="min-w-0 flex-1">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <Link
              href="/algorithms"
              className="hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              Algorithms
            </Link>
            <span>/</span>
            <span className="text-zinc-900 dark:text-white">{algo.title}</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
                {algo.title}
              </h1>
              <span className="rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
                {algo.difficulty}
              </span>
            </div>
            <p className="mt-3 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {algo.description}
            </p>

            {/* Complexity badges */}
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-800">
                <Clock className="h-4 w-4 text-zinc-500" />
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Time: {algo.timeComplexity}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-800">
                <HardDrive className="h-4 w-4 text-zinc-500" />
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Space: {algo.spaceComplexity}
                </span>
              </div>
            </div>
          </div>

          {/* Mental Model */}
          <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 dark:border-blue-800/30 dark:bg-blue-950/20">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-blue-800 dark:text-blue-300">
              <span className="text-lg">🧠</span>
              Mental Model
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-700 dark:text-blue-400">
              {algo.mentalModel}
            </p>
          </div>

          {/* Common Mistakes */}
          <div className="mb-8">
            <InfoBox
              type="warning"
              title="Common Mistakes"
              items={algo.commonMistakes}
            />
          </div>

          {/* Code Examples */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">
              Implementation by Language
            </h2>
            <LanguageTabs examples={algo.examples} />
          </div>

          {/* Related Algorithms */}
          {related.length > 0 && (
            <div className="border-t border-zinc-200 pt-8 dark:border-zinc-700">
              <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                Related Algorithms
              </h2>
              <div className="flex flex-wrap gap-2">
                {related.map(
                  (r) =>
                    r && (
                      <Link
                        key={r.slug}
                        href={`/algorithms/${r.slug}`}
                        className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-indigo-600 dark:hover:text-indigo-400"
                      >
                        {r.title}
                      </Link>
                    )
                )}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
