<div align="center">

# EnoSyntax ⚡

**Compare syntax across 15+ programming languages. Master the fundamentals.**

An interactive, zero-bloat coding fundamentals reference built for students, junior developers, vibe coders, and working programmers who want to quickly compare syntax or revisit forgotten basics.

[![CI](https://github.com/AlphaIsYour/youralpha-02-enosyntax/actions/workflows/ci.yml/badge.svg)](https://github.com/AlphaIsYour/youralpha-02-enosyntax/actions)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Live Demo](http://localhost:3000) · [Browse Concepts](#-features) · [Explore Algorithms](#-must-know-algorithms) · [Contribute](CONTRIBUTING.md)

</div>

---

## 💡 Why EnoSyntax?

Most tutorials teach you one language from scratch: from how to install it, to how variables work, to OOP.

**EnoSyntax flips this approach:**
> *"I already know what a Map/Dictionary or a Binary Search is — I just need to know how to write it in Go, Rust, or Python right now."*

Choose a concept first, and instantly see idiomatic code snippets side-by-side across **15+ languages**, complete with intuitive **mental models** and **common mistakes** to watch out for.

---

## ✨ Features

- **16 Core Programming Concepts** — Variables, primitive data types, string formatting, arrays/lists, maps/dictionaries, if/else, switch/match, loops, foreach iteration, functions, returns, classes, interfaces, exception handling, file I/O, and collection operations.
- **13 Must-Know Algorithms** — Linear search, binary search, bubble sort, palindrome check, factorial, fibonacci, max-min scan, duplicate detection, frequency counting, prefix sum, two-sum, reverse string, and matrix traversal.
- **15+ Languages Covered** — JavaScript, TypeScript, Python, Java, Go, Rust, Ruby, PHP, C, C++, C#, Kotlin, Swift, Solidity, and Bash.
- **Instant Language Tabs** — Switch between languages seamlessly with zero page reload.
- **One-Click Copy** — Grab clean snippets directly to your clipboard.
- **Mental Models & Gotchas** — Understand the underlying intuition and avoid common traps.
- **Time & Space Complexity** — Big-O notations documented for every algorithm.
- **Instant Search & Filter** — Fast, client-side search across all concepts, algorithms, and languages.
- **Pure Static Performance** — Pre-rendered SSG with Next.js 16 App Router for blazing-fast load times.
- **Dark Mode** — Clean, modern design supporting both light and dark preferences.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 16 (App Router with Turbopack)
- **Library**: [React](https://react.dev/) 19
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) 4
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Quickstart

EnoSyntax has **no external database or API key requirements**. You can clone and run it locally in under a minute:

```bash
# 1. Clone the repository
git clone https://github.com/AlphaIsYour/youralpha-02-enosyntax.git
cd youralpha-02-enosyntax

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start development server with Turbopack on port 3000 |
| `npm test` | Run automated data integrity tests (slugs, schemas, language IDs) |
| `npm run typecheck` | Run TypeScript compiler typechecking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run build` | Build static production bundle |
| `npm start` | Serve production build locally |

---

## 📂 Project Structure

```
src/
├── app/                  # Next.js App Router (pages & layouts)
│   ├── algorithms/       # Algorithm catalog & [slug] pages
│   ├── concepts/         # Concept catalog & [slug] pages
│   ├── search/           # Instant search and filter page
│   ├── globals.css       # Tailwind 4 CSS setup
│   └── layout.tsx        # Root layout with Header & Footer
├── components/           # Reusable UI components
│   ├── CodeBlock.tsx     # Snippet container with copy functionality
│   ├── LanguageTabs.tsx  # Dynamic language tab switcher
│   ├── Header.tsx        # Top navigation
│   ├── Footer.tsx        # Site footer
│   └── ...
└── data/                 # Modular static content layer
    ├── types.ts          # TypeScript interfaces (Concept, Algorithm, Language)
    ├── languages.ts      # 15+ language definitions and theme colors
    ├── categories.ts     # Category mappings
    ├── concepts/         # 16 concept data definitions
    └── algorithms/       # 13 algorithm data definitions
scripts/
└── validate-data.mjs     # Automated data integrity validator
```

---

## 🗺️ Roadmap

- [x] 16 core concepts with 15 languages
- [x] 13 essential algorithms with time/space complexity
- [x] Real-time search & filter page
- [x] Automated data integrity test suite
- [x] GitHub Actions CI pipeline
- [ ] **[Help Wanted]** Syntax highlighting integration (Shiki / Prism)
- [ ] **[Help Wanted]** Support for more languages (Dart, Elixir, Lua, Zig, Haskell)
- [ ] **[Help Wanted]** Additional algorithms (Merge Sort, Quick Sort, Stack/Queue, BFS/DFS)
- [ ] Side-by-side split comparison mode
- [ ] Local bookmarking / favorites (`localStorage`)
- [ ] Offline PWA support

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn and build. Any contributions you make are **greatly appreciated**!

Please check out our [Contributing Guide](CONTRIBUTING.md) for:
- Step-by-step instructions for adding new languages or concepts.
- Code style and snippet conventions.
- Pre-flight checklist before opening a Pull Request.

Please also read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 👥 Contributors

Thank you to everyone who has contributed to making EnoSyntax better!

<!-- You can see all contributors on GitHub -->
[![Contributors](https://img.shields.io/github/contributors/AlphaIsYour/youralpha-02-enosyntax)](https://github.com/AlphaIsYour/youralpha-02-enosyntax/graphs/contributors)

*Want to see your name here? Check out our open [`good first issues`](https://github.com/AlphaIsYour/youralpha-02-enosyntax/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and submit your first PR!*

---

## ☕ Support

If EnoSyntax saved you time, helped you ace a coding interview, or proved useful in your day-to-day work, you can optionally support its development and maintenance:

<a href="https://buymeacoffee.com/enoalph" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" width="160" />
</a>

*Contributions in the form of code, suggestions, and feedback are equally valued!*

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.
