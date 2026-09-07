import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

console.log("🔍 Running EnoSyntax data integrity checks...\n");

let errors = [];

function checkFileExists(relPath) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required file: ${relPath}`);
    return false;
  }
  return true;
}

// 1. Check languages
const languagesPath = path.join(rootDir, "src/data/languages.ts");
checkFileExists("src/data/languages.ts");
const languagesContent = fs.readFileSync(languagesPath, "utf-8");

const langIdMatches = [...languagesContent.matchAll(/id:\s*["']([^"']+)["']/g)].map(m => m[1]);
const uniqueLangs = new Set(langIdMatches);

if (langIdMatches.length !== uniqueLangs.size) {
  errors.push("Duplicate language IDs found in src/data/languages.ts");
}
console.log(`✓ Tracked ${uniqueLangs.size} languages in languages.ts`);

// 2. Check concepts
const conceptsDir = path.join(rootDir, "src/data/concepts");
const conceptFiles = fs.readdirSync(conceptsDir).filter(f => f.endsWith(".ts") && f !== "index.ts");
const conceptSlugs = new Set();

for (const file of conceptFiles) {
  const filePath = path.join(conceptsDir, file);
  const content = fs.readFileSync(filePath, "utf-8");

  // Slug check
  const slugMatch = content.match(/slug:\s*["']([^"']+)["']/);
  if (!slugMatch) {
    errors.push(`Concept ${file}: Missing slug property`);
  } else {
    const slug = slugMatch[1];
    if (conceptSlugs.has(slug)) {
      errors.push(`Concept ${file}: Duplicate slug '${slug}'`);
    }
    conceptSlugs.add(slug);
  }

  // Required fields check
  const requiredFields = ["title", "category", "description", "mentalModel", "commonMistakes", "examples"];
  for (const field of requiredFields) {
    if (!content.includes(`${field}:`)) {
      errors.push(`Concept ${file}: Missing required property '${field}'`);
    }
  }

  // Language check in examples
  const exampleLangs = [...content.matchAll(/language:\s*["']([^"']+)["']/g)].map(m => m[1]);
  for (const lang of exampleLangs) {
    if (!uniqueLangs.has(lang)) {
      errors.push(`Concept ${file}: Unknown language '${lang}' not defined in languages.ts`);
    }
  }
}
console.log(`✓ Validated ${conceptFiles.length} concept files with valid schema`);

// 3. Check algorithms
const algosDir = path.join(rootDir, "src/data/algorithms");
const algoFiles = fs.readdirSync(algosDir).filter(f => f.endsWith(".ts") && f !== "index.ts");
const algoSlugs = new Set();

for (const file of algoFiles) {
  const filePath = path.join(algosDir, file);
  const content = fs.readFileSync(filePath, "utf-8");

  // Slug check
  const slugMatch = content.match(/slug:\s*["']([^"']+)["']/);
  if (!slugMatch) {
    errors.push(`Algorithm ${file}: Missing slug property`);
  } else {
    const slug = slugMatch[1];
    if (algoSlugs.has(slug)) {
      errors.push(`Algorithm ${file}: Duplicate slug '${slug}'`);
    }
    algoSlugs.add(slug);
  }

  // Required fields check
  const requiredFields = [
    "title",
    "category",
    "description",
    "timeComplexity",
    "spaceComplexity",
    "mentalModel",
    "commonMistakes",
    "examples"
  ];
  for (const field of requiredFields) {
    if (!content.includes(`${field}:`)) {
      errors.push(`Algorithm ${file}: Missing required property '${field}'`);
    }
  }

  // Language check in examples
  const exampleLangs = [...content.matchAll(/language:\s*["']([^"']+)["']/g)].map(m => m[1]);
  for (const lang of exampleLangs) {
    if (!uniqueLangs.has(lang)) {
      errors.push(`Algorithm ${file}: Unknown language '${lang}' not defined in languages.ts`);
    }
  }
}
console.log(`✓ Validated ${algoFiles.length} algorithm files with valid schema`);

// Check category mappings
const categoriesPath = path.join(rootDir, "src/data/categories.ts");
checkFileExists("src/data/categories.ts");
const categoriesContent = fs.readFileSync(categoriesPath, "utf-8");

for (const slug of conceptSlugs) {
  if (!categoriesContent.includes(`"${slug}"`) && !categoriesContent.includes(`'${slug}'`)) {
    errors.push(`Concept slug '${slug}' is missing from categories.ts concepts list`);
  }
}

for (const slug of algoSlugs) {
  if (!categoriesContent.includes(`"${slug}"`) && !categoriesContent.includes(`'${slug}'`)) {
    errors.push(`Algorithm slug '${slug}' is missing from categories.ts concepts list`);
  }
}
console.log(`✓ Verified category associations for all concepts & algorithms`);

if (errors.length > 0) {
  console.error(`\n❌ Validation failed with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
} else {
  console.log("\n🎉 All data integrity checks passed successfully!\n");
  process.exit(0);
}
