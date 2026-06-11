import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { concepts, getConceptBySlug } from "@/data/concepts";
import { categories } from "@/data/categories";
import { Sidebar } from "@/components/Sidebar";
import { LanguageTabs } from "@/components/LanguageTabs";
import { InfoBox } from "@/components/InfoBox";
import NextLink from "next/link";

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) return {};
  return {
    title: concept.title,
    description: concept.description,
  };
}

export default async function ConceptPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) notFound();

  const category = categories.find((c) => c.id === concept.category);
  const related = (concept.relatedConcepts || [])
    .map((s) => concepts.find((c) => c.slug === s))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex gap-8">
        <Sidebar type="concepts" currentSlug={slug} />

        <article className="min-w-0 flex-1">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <NextLink
              href="/concepts"
              className="hover:text-violet-600 dark:hover:text-violet-400"
            >
              Concepts
            </NextLink>
            <span>/</span>
            {category && (
              <>
                <span>{category.name}</span>
                <span>/</span>
              </>
            )}
            <span className="text-zinc-900 dark:text-white">
              {concept.title}
            </span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
                {concept.title}
              </h1>
              <span className="rounded-full bg-violet-100 px-3 py-0.5 text-xs font-medium text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                {concept.difficulty}
              </span>
            </div>
            <p className="mt-3 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {concept.description}
            </p>
          </div>

          {/* Mental Model */}
          <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 dark:border-blue-800/30 dark:bg-blue-950/20">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-blue-800 dark:text-blue-300">
              <span className="text-lg">🧠</span>
              Mental Model
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-700 dark:text-blue-400">
              {concept.mentalModel}
            </p>
          </div>

          {/* Common Mistakes */}
          <div className="mb-8">
            <InfoBox
              type="warning"
              title="Common Mistakes"
              items={concept.commonMistakes}
            />
          </div>

          {/* Code Examples */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">
              Syntax by Language
            </h2>
            <LanguageTabs examples={concept.examples} />
          </div>

          {/* Related Concepts */}
          {related.length > 0 && (
            <div className="border-t border-zinc-200 pt-8 dark:border-zinc-700">
              <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                Related Concepts
              </h2>
              <div className="flex flex-wrap gap-2">
                {related.map((r) => r && (
                  <NextLink
                    key={r.slug}
                    href={`/concepts/${r.slug}`}
                    className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-violet-600 dark:hover:text-violet-400"
                  >
                    {r.title}
                  </NextLink>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
