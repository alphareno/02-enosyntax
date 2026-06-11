import Link from "next/link";
import { Code2, ExternalLink, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
                <Code2 className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-zinc-900 dark:text-white">
                EnoSyntax
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              An interactive coding fundamentals reference. Compare syntax across
              15+ languages, learn core concepts, and master essential
              algorithms. Built for students, juniors, and working programmers.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              Learn
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link
                  href="/concepts"
                  className="text-sm text-zinc-600 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  Concepts
                </Link>
              </li>
              <li>
                <Link
                  href="/algorithms"
                  className="text-sm text-zinc-600 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  Algorithms
                </Link>
              </li>
              <li>
                <Link
                  href="/search"
                  className="text-sm text-zinc-600 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
              Project
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-zinc-600 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-1 text-xs text-zinc-500 dark:text-zinc-500">
          Built with <Heart className="h-3 w-3 fill-red-400 text-red-400" /> for
          developers everywhere
        </div>
      </div>
    </footer>
  );
}
