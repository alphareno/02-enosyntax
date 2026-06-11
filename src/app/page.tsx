import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Code2,
  Globe,
  Search,
  Zap,
  Copy,
} from "lucide-react";
import { categories } from "@/data/categories";
import { concepts } from "@/data/concepts";
import { algorithms } from "@/data/algorithms";
import { languages } from "@/data/languages";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-violet-50 to-white dark:border-zinc-800 dark:from-violet-950/20 dark:to-zinc-950">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(139,92,246,0.08)_1px,transparent_0)] [background-size:24px_24px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300">
              <Code2 className="h-4 w-4" />
              {concepts.length} concepts · {algorithms.length} algorithms ·{" "}
              {languages.length} languages
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
              Compare syntax.{" "}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Master fundamentals.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Choose a concept, then see how it works across{" "}
              {languages.length} programming languages. From variables to
              algorithms — everything you need to stop forgetting the basics.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-xl hover:shadow-violet-500/30"
              >
                <BookOpen className="h-4 w-4" />
                Browse Concepts
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/algorithms"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition-all hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:bg-zinc-800"
              >
                <Brain className="h-4 w-4" />
                13 Must-Know Algorithms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Globe,
              title: "15+ Languages",
              desc: "JavaScript, Python, Java, Go, Rust, C, C++, C#, Kotlin, Swift, Ruby, PHP, Solidity, Bash, and more.",
            },
            {
              icon: Copy,
              title: "Copy Instantly",
              desc: "One-click copy for every code example. Get the syntax you need without typing it yourself.",
            },
            {
              icon: Search,
              title: "Search & Filter",
              desc: "Find any concept or algorithm instantly. Filter by topic, language, or difficulty.",
            },
            {
              icon: Zap,
              title: "Mental Models",
              desc: "Understand the 'why' behind each concept with clear mental models and common mistake warnings.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <f.icon className="h-5 w-5 text-violet-600 dark:text-violet-400" />
              <h3 className="mt-3 text-sm font-semibold text-zinc-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Supported Languages
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {languages.map((lang) => (
              <div
                key={lang.id}
                className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-700 dark:bg-zinc-800"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {lang.name}
                </span>
                <span className="text-xs text-zinc-400">{lang.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Concept Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
            What do you want to learn?
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Pick a topic, then compare how it looks across languages.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const href =
              cat.id === "algorithms" ? "/algorithms" : `/concepts#${cat.id}`;
            return (
              <Link
                key={cat.id}
                href={href}
                className="group rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:border-violet-300 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-violet-600"
              >
                <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                  {cat.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {cat.description}
                </p>
                <div className="mt-3 flex items-center gap-1 text-sm font-medium text-violet-600 dark:text-violet-400">
                  {cat.concepts.length} topics
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-200 bg-gradient-to-b from-violet-50 to-white dark:border-zinc-800 dark:from-violet-950/10 dark:to-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
            Ready to stop forgetting the basics?
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Pick any concept and see it in your language — and every other
            language.
          </p>
          <Link
            href="/concepts"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25"
          >
            Start Learning
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
