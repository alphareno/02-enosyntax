"use client";

import Link from "next/link";
import { clsx } from "clsx";
import {
  Box,
  GitBranch,
  Blocks,
  Boxes,
  ShieldAlert,
  FileText,
  Brain,
  Search,
} from "lucide-react";
import { categories } from "@/data/categories";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Box,
  GitBranch,
  Blocks,
  Boxes,
  ShieldAlert,
  FileText,
  Brain,
};

interface SidebarProps {
  type: "concepts" | "algorithms";
  currentSlug?: string;
}

export function Sidebar({ type, currentSlug }: SidebarProps) {

  const relevantCategories =
    type === "algorithms"
      ? categories.filter((c) => c.id === "algorithms")
      : categories.filter((c) => c.id !== "algorithms");

  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-20 space-y-6">
        {/* Search link */}
        <Link
          href="/search"
          className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-500 transition-colors hover:border-violet-300 hover:text-violet-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-violet-600 dark:hover:text-violet-400"
        >
          <Search className="h-4 w-4" />
          Quick search...
        </Link>

        {/* Category nav */}
        {relevantCategories.map((cat) => {
          const Icon = iconMap[cat.icon] || Box;
          return (
            <div key={cat.id}>
              <div className="flex items-center gap-2 px-2 py-1.5">
                <Icon className="h-4 w-4 text-zinc-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {cat.name}
                </span>
              </div>
              <ul className="mt-1 space-y-0.5">
                {cat.concepts.map((slug) => {
                  const isActive = currentSlug === slug;
                  const href =
                    type === "algorithms"
                      ? `/algorithms/${slug}`
                      : `/concepts/${slug}`;
                  return (
                    <li key={slug}>
                      <Link
                        href={href}
                        className={clsx(
                          "block rounded-lg px-3 py-1.5 text-sm transition-colors",
                          isActive
                            ? "bg-violet-50 font-medium text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
                            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                        )}
                      >
                        {slug
                          .split("-")
                          .map(
                            (w) => w.charAt(0).toUpperCase() + w.slice(1)
                          )
                          .join(" ")}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
