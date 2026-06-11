"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { CodeBlock } from "./CodeBlock";
import { getLanguage } from "@/data/languages";
import type { CodeExample } from "@/data/types";

interface LanguageTabsProps {
  examples: CodeExample[];
  defaultLanguage?: string;
}

export function LanguageTabs({ examples, defaultLanguage }: LanguageTabsProps) {
  const [active, setActive] = useState(
    defaultLanguage || examples[0]?.language || ""
  );

  const activeExample = examples.find((e) => e.language === active);
  const lang = getLanguage(active);

  return (
    <div className="space-y-3">
      {/* Tab bar */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 p-1.5 dark:border-zinc-700 dark:bg-zinc-900">
        {examples.map((ex) => {
          const l = getLanguage(ex.language);
          const isActive = ex.language === active;
          return (
            <button
              key={ex.language}
              onClick={() => setActive(ex.language)}
              className={clsx(
                "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                isActive
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
              )}
            >
              {l && (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: l.color }}
                />
              )}
              {l?.shortName || ex.language}
            </button>
          );
        })}
      </div>

      {/* Code display */}
      {activeExample && (
        <div className="space-y-3">
          <CodeBlock
            code={activeExample.code}
            language={lang?.name || active}
            color={lang?.color}
          />
          {activeExample.notes && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-800/30 dark:bg-amber-950/30 dark:text-amber-300">
              <span className="font-semibold">Note:</span>{" "}
              {activeExample.notes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
