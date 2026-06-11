# EnoSyntax

An interactive coding fundamentals reference that lets you compare syntax across **15+ programming languages**. Built for students, junior developers, vibe coders, and working programmers who want to quickly revisit forgotten basics.

**The core idea:** Choose a concept first, then see how it looks in every language.

## Features

- **16 Programming Concepts** — Variables, data types, arrays, maps, if/else, switch, loops, foreach, functions, returns, classes, interfaces, exceptions, file I/O, string formatting, collection operations
- **13 Must-Know Algorithms** — Linear search, binary search, bubble sort, palindrome check, factorial, fibonacci, max-min scan, duplicate detection, frequency counting, prefix sum, two-sum, reverse string, matrix traversal
- **15+ Languages** — JavaScript, TypeScript, Python, Java, Go, Rust, Ruby, PHP, C, C++, C#, Kotlin, Swift, Solidity, Bash
- **Instant Language Tabs** — Switch between languages with one click
- **Copy Buttons** — One-click copy for every code example
- **Mental Models** — Understand the "why" behind each concept
- **Common Mistakes** — Avoid the pitfalls others fall into
- **Search & Filter** — Find any concept or algorithm instantly
- **Responsive Design** — Works beautifully on desktop, tablet, and mobile
- **Dark Mode** — Automatic dark/light theme
- **Static Site** — All pages pre-rendered for instant loading

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Icons:** Lucide React
- **Utilities:** clsx
- **Deployment:** Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/enosyntax.git
cd enosyntax

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with header/footer
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── concepts/
│   │   ├── page.tsx        # Concepts listing
│   │   └── [slug]/
│   │       └── page.tsx    # Individual concept page
│   ├── algorithms/
│   │   ├── page.tsx        # Algorithms listing
│   │   └── [slug]/
│   │       └── page.tsx    # Individual algorithm page
│   └── search/
│       └── page.tsx        # Search with filters
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── CodeBlock.tsx       # Syntax display with copy
│   ├── LanguageTabs.tsx    # Language switcher
│   ├── Sidebar.tsx         # Category navigation
│   ├── ConceptCard.tsx     # Concept preview card
│   ├── AlgorithmCard.tsx   # Algorithm preview card
│   └── InfoBox.tsx         # Warning/tip/info boxes
└── data/
    ├── types.ts            # TypeScript interfaces
    ├── languages.ts        # Language definitions
    ├── categories.ts       # Category structure
    ├── concepts/           # 16 concept data files
    │   ├── index.ts
    │   ├── variables.ts
    │   ├── arrays-lists.ts
    │   └── ...
    └── algorithms/         # 13 algorithm data files
        ├── index.ts
        ├── linear-search.ts
        ├── binary-search.ts
        └── ...
```

## Adding Content

### Adding a New Concept

1. Create a new file in `src/data/concepts/` (e.g., `my-concept.ts`)
2. Export a `Concept` object with the required fields
3. Add the import to `src/data/concepts/index.ts`
4. Add the slug to the appropriate category in `src/data/categories.ts`

### Adding a New Language

1. Add the language definition to `src/data/languages.ts`
2. Add code examples to each concept/algorithm file

### Data Structure

```typescript
interface Concept {
  slug: string;
  title: string;
  category: string;
  description: string;
  difficulty: "beginner" | "intermediate";
  mentalModel: string;
  commonMistakes: string[];
  examples: CodeExample[];
  relatedConcepts?: string[];
}

interface CodeExample {
  language: string;
  code: string;
  notes?: string;
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repository on [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js and deploys
4. No environment variables needed

### Other Platforms

```bash
npm run build
npm start
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Roadmap

- [ ] Syntax highlighting (Prism.js or Shiki)
- [ ] Side-by-side language comparison mode
- [ ] Bookmarking favorite concepts
- [ ] Progress tracking for learning
- [ ] More algorithms (sorting family, graph basics, DP intro)
- [ ] More languages (Scala, Dart, Elixir, Haskell, Lua)
- [ ] Interactive code playgrounds
- [ ] Print-friendly layouts
- [ ] Offline support (PWA)

## Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b add-new-concept`)
3. Add your changes
4. Ensure `npm run build` passes
5. Submit a pull request

### Contribution Ideas

- Add code examples for missing languages
- Fix incorrect code examples
- Add new concepts or algorithms
- Improve explanations and mental models
- Report bugs or suggest features

## License

MIT License.
