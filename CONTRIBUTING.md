# Contributing to EnoSyntax

First off, thank you for considering contributing to **EnoSyntax**! 🎉

EnoSyntax is an open-source interactive reference that helps developers, students, and vibe coders quickly compare programming concepts and algorithms across multiple languages. Whether you are fixing a typo, refining an explanation, adding a missing language, or contributing a new algorithm, your help is truly appreciated.

---

## 🌟 Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please be respectful, inclusive, and constructive in all interactions.

---

## 🚀 Quickstart: Setting Up Locally

EnoSyntax has **zero external database or API dependencies**. You can get it running locally in under 2 minutes:

### Prerequisites
- **Node.js**: v18 or higher (v20+ recommended)
- **npm** (or `pnpm` / `yarn`)
- **Git**

### Steps
```bash
# 1. Fork the repository on GitHub, then clone your fork
git clone https://github.com/AlphaIsYour/youralpha-02-enosyntax.git
cd youralpha-02-enosyntax

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your local instance.

---

## 🧪 Running Tests & Validations

Before submitting any Pull Request, ensure that your changes pass all local verification steps:

```bash
# 1. Validate data integrity (checks slugs, categories, language IDs)
npm test

# 2. Verify TypeScript types
npm run typecheck

# 3. Validate static site production build
npm run build
```

If all three commands pass with code `0`, your PR is in great shape!

---

## 🧭 Contribution Workflows

### 1. Adding a New Language

To add support for a new language (e.g., Dart, Elixir, Lua, Zig):

1. **Register the language** in [`src/data/languages.ts`](src/data/languages.ts):
   ```typescript
   {
     id: "dart",
     name: "Dart",
     shortName: "DT",
     color: "#0175C2",
     bgColor: "#0175C215",
     textColor: "#0175C2",
     paradigm: "Object-oriented, client-optimized",
     year: 2011,
     description: "Optimized for client development, powers Flutter.",
     fileExtension: ".dart",
   }
   ```
2. **Add examples** to existing concepts or algorithms in `src/data/concepts/*.ts` and `src/data/algorithms/*.ts`:
   ```typescript
   examples: [
     // ...
     {
       language: "dart",
       code: `void main() {\n  var name = 'Alice';\n  print('Hello, $name!');\n}`,
       notes: "Dart supports type inference using the var keyword.",
     },
   ]
   ```
3. Run `npm test` to verify your language ID matches across all files.

---

### 2. Adding a New Concept

1. Create a new file in `src/data/concepts/<your-concept-slug>.ts`.
2. Export a `Concept` object adhering to the schema:
   ```typescript
   import { Concept } from "../types";

   export const myConcept: Concept = {
     slug: "my-concept",
     title: "My Concept Title",
     category: "fundamentals", // Must match an ID in src/data/categories.ts
     description: "Clear and concise 1-2 sentence description.",
     difficulty: "beginner", // "beginner" | "intermediate"
     mentalModel: "Explain the 'why' using an intuitive mental model or real-life analogy.",
     commonMistakes: [
       "Common pitfall #1 that developers stumble upon.",
       "Common pitfall #2 to watch out for.",
     ],
     examples: [
       {
         language: "javascript",
         code: `// idiomatic code snippet`,
       },
     ],
     relatedConcepts: ["variables", "loops"], // optional slugs
   };
   ```
3. Export your concept in [`src/data/concepts/index.ts`](src/data/concepts/index.ts).
4. Add your concept slug to the appropriate category array in [`src/data/categories.ts`](src/data/categories.ts).
5. Run `npm test` and `npm run build`.

---

### 3. Adding a New Algorithm

1. Create a new file in `src/data/algorithms/<algorithm-slug>.ts`.
2. Include both `timeComplexity` (e.g. `O(n log n)`) and `spaceComplexity` (e.g. `O(1)`).
3. Export it in [`src/data/algorithms/index.ts`](src/data/algorithms/index.ts) and add the slug to the `"algorithms"` category in [`src/data/categories.ts`](src/data/categories.ts).

---

### 4. Improving Existing Explanations or Snippets

Found an error, an un-idiomatic snippet, or an outdated syntax?
- Edits to fix incorrect code or improve explanations are warmly welcomed.
- Keep examples idiomatic, clean, and focused strictly on the concept at hand. Avoid unnecessary third-party libraries or overly complex boilerplate.

---

## 🌿 Git & Pull Request Guidelines

1. **Branch Naming**:
   - `feat/add-dart-language`
   - `fix/python-file-io-snippet`
   - `docs/clarify-quickstart`
2. **Commit Messages**:
   Use clear, conventional commit messages:
   - `feat(language): add Dart support for fundamentals`
   - `fix(concepts): correct Go switch fallthrough explanation`
   - `docs: update contributing guide with test instructions`
3. **Submitting a Pull Request**:
   - Open a PR against the `master` branch.
   - Fill out the PR template checklist.
   - Link any relevant issue using `Closes #123`.

---

## ❓ Need Help?

If you have questions, run into issues, or want to discuss a new feature before building it:
- Open an [Issue](https://github.com/AlphaIsYour/youralpha-02-enosyntax/issues) with the **Question / Discussion** label.
- Leave a comment on the relevant issue or PR — we are happy to guide you through the process!
