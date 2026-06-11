import { Concept } from "../types";

export const foreachIteration: Concept = {
  slug: "foreach-iteration",
  title: "Foreach / For-In / Range Iteration",
  category: "control-flow",
  description: "Foreach-style loops iterate over every element in a collection without managing an index variable. They're cleaner, safer, and more readable than traditional for loops when you just need to visit each item.",
  difficulty: "beginner",
  mentalModel: "Imagine dealing cards from a deck. You don't count cards — you just pick up the next one, do something with it, and repeat until the deck is empty. Foreach works the same way: one element at a time, no counting needed.",
  commonMistakes: [
    "Modifying the collection while iterating (can cause errors or skipped elements)",
    "Needing the index but using foreach — use enumerate()/entries() instead",
    "Confusing for-in (keys/indices) with for-of (values) in JavaScript",
    "In Python, modifying a list while iterating — use a copy or list comprehension instead",
    "Forgetting that foreach creates a copy of the value in some languages (not a reference)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// for...of — iterate VALUES (arrays, strings, Maps, Sets)
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}

// for...in — iterate KEYS/INDICES (objects, arrays)
for (const index in fruits) {
  console.log(index); // "0", "1", "2"
}

// forEach method (array only)
fruits.forEach((fruit, index) => {
  console.log(\`\${index}: \${fruit}\`);
});

// Iterating Maps
const map = new Map([["a", 1], ["b", 2]]);
for (const [key, value] of map) {
  console.log(key, value);
}

// Iterating Sets
const set = new Set([1, 2, 3]);
for (const item of set) {
  console.log(item);
}

// Iterating strings
for (const char of "hello") {
  console.log(char); // h, e, l, l, o
}`,
      notes: "Use for...of for values, for...in for keys. forEach doesn't support break/continue.",
    },
    {
      language: "typescript",
      code: `// Same as JS with type safety
const fruits: string[] = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit.toUpperCase()); // fruit is string
}

// forEach with types
fruits.forEach((fruit: string, index: number) => {
  console.log(\`\${index}: \${fruit}\`);
});

// Iterating typed objects
const scores: Record<string, number> = { math: 95, science: 87 };
for (const [subject, score] of Object.entries(scores)) {
  console.log(\`\${subject}: \${score}\`);
}`,
      notes: "TypeScript provides the same iteration as JS with added type safety.",
    },
    {
      language: "python",
      code: `# for..in — iterate over any iterable
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

# With index using enumerate()
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")

# Iterating dictionaries
person = {"name": "Alice", "age": 25}
for key in person:             # keys only
    print(key)
for value in person.values():  # values only
    print(value)
for key, value in person.items(): # both
    print(f"{key}: {value}")

# Iterating with zip (parallel)
names = ["Alice", "Bob"]
ages = [25, 30]
for name, age in zip(names, ages):
    print(f"{name} is {age}")

# range() for numeric iteration
for i in range(5):       # 0-4
    print(i)

# Iterating strings
for char in "hello":
    print(char)`,
      notes: "Python for-in works with any iterable. Use enumerate() for index+value, zip() for parallel iteration.",
    },
    {
      language: "java",
      code: `// Enhanced for loop (for-each)
String[] fruits = {"apple", "banana", "cherry"};
for (String fruit : fruits) {
    System.out.println(fruit);
}

// Iterating lists
List<String> list = List.of("a", "b", "c");
for (String item : list) {
    System.out.println(item);
}

// Iterating maps
Map<String, Integer> scores = Map.of("math", 95, "science", 87);
for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

// Streams (functional iteration)
list.stream()
    .map(String::toUpperCase)
    .filter(s -> s.length() > 1)
    .forEach(System.out::println);

// With index (no built-in, use IntStream)
IntStream.range(0, fruits.length)
    .forEach(i -> System.out.println(i + ": " + fruits[i]));`,
      notes: "Java enhanced for is clean and simple. Use Streams for functional transformations.",
    },
    {
      language: "go",
      code: `// range — the only foreach-style loop in Go
fruits := []string{"apple", "banana", "cherry"}

// Index and value
for i, fruit := range fruits {
    fmt.Printf("%d: %s\\n", i, fruit)
}

// Value only (ignore index with _)
for _, fruit := range fruits {
    fmt.Println(fruit)
}

// Index only
for i := range fruits {
    fmt.Println(i)
}

// Range over map
scores := map[string]int{"math": 95, "science": 87}
for subject, score := range scores {
    fmt.Printf("%s: %d\\n", subject, score)
}

// Range over string (iterates runes/characters)
for i, char := range "hello" {
    fmt.Printf("%d: %c\\n", i, char)
}

// Range over channel
for msg := range ch {
    fmt.Println(msg)
}`,
      notes: "Go range works with slices, maps, strings, and channels. Use _ to ignore unwanted values.",
    },
    {
      language: "rust",
      code: `// for..in with iterators
let fruits = vec!["apple", "banana", "cherry"];
for fruit in &fruits {     // borrow
    println!("{}", fruit);
}

// With index
for (i, fruit) in fruits.iter().enumerate() {
    println!("{}: {}", i, fruit);
}

// Consuming iteration (takes ownership)
for fruit in fruits {  // fruits is moved
    println!("{}", fruit);
}

// Iterating ranges
for i in 0..5 {
    println!("{}", i);
}

// Iterator adapters (lazy, chained)
let result: Vec<_> = fruits.iter()
    .filter(|f| f.len() > 5)
    .map(|f| f.to_uppercase())
    .collect();

// Iterating HashMap
use std::collections::HashMap;
let mut map = HashMap::from([("a", 1), ("b", 2)]);
for (key, value) in &map {
    println!("{}: {}", key, value);
}`,
      notes: "Rust iterators are lazy — nothing happens until consumed. Chain adapters, then collect/sum/count.",
    },
    {
      language: "ruby",
      code: `# .each — the Ruby way
["apple", "banana", "cherry"].each do |fruit|
  puts fruit
end

# One-liner
["apple", "banana"].each { |f| puts f }

# .each_with_index
fruits.each_with_index do |fruit, i|
  puts "#{i}: #{fruit}"
end

# .each_pair (hashes)
{name: "Alice", age: 25}.each_pair do |key, value|
  puts "#{key}: #{value}"
end

# .each_char (strings)
"hello".each_char { |c| puts c }

# Range iteration
(1..5).each { |i| puts i }
1.upto(5) { |i| puts i }
5.downto(1) { |i| puts i }

# .map — transform
upper = fruits.map { |f| f.upcase }

# .select — filter
long = fruits.select { |f| f.length > 5 }`,
      notes: "Ruby uses .each blocks everywhere. .map, .select, .reject are common chainable iterators.",
    },
    {
      language: "php",
      code: `<?php
// foreach — the primary loop for arrays
$fruits = ["apple", "banana", "cherry"];
foreach ($fruits as $fruit) {
    echo $fruit . "\\n";
}

// With key
foreach ($fruits as $i => $fruit) {
    echo "$i: $fruit\\n";
}

// By reference (modify in place)
foreach ($fruits as &$fruit) {
    $fruit = strtoupper($fruit);
}
unset($fruit); // Important: break reference

// Iterating associative arrays
$person = ["name" => "Alice", "age" => 25];
foreach ($person as $key => $value) {
    echo "$key: $value\\n";
}

// array_map — transform
$upper = array_map(fn($f) => strtoupper($f), $fruits);

// array_filter
$long = array_filter($fruits, fn($f) => strlen($f) > 5);`,
      notes: "PHP foreach is the standard iteration method. Use & for reference, unset() after to avoid bugs.",
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <string.h>

// C has no foreach — use for with index
int nums[] = {10, 20, 30, 40, 50};
int len = sizeof(nums) / sizeof(nums[0]);

for (int i = 0; i < len; i++) {
    printf("%d\\n", nums[i]);
}

// String arrays
const char *fruits[] = {"apple", "banana", "cherry"};
int fruit_count = sizeof(fruits) / sizeof(fruits[0]);

for (int i = 0; i < fruit_count; i++) {
    printf("%s\\n", fruits[i]);
}

// Iterating a string (char array)
const char *str = "hello";
for (int i = 0; str[i] != '\\0'; i++) {
    printf("%c\\n", str[i]);
}

// Macro for foreach (common pattern)
#define FOREACH(item, array) \\
    for (int _keep = 1, _count = 0; _keep && _count != sizeof(array)/sizeof(*(array)); _keep = !_keep, _count++) \\
        for (item = (array)[_count]; _keep; _keep = 0)`,
      notes: "C has no built-in foreach. Use for loops with index, or define a macro for cleaner syntax.",
    },
    {
      language: "cpp",
      code: `#include <vector>
#include <map>
#include <string>

// Range-based for (C++11) — closest to foreach
std::vector<std::string> fruits = {"apple", "banana", "cherry"};

for (const auto& fruit : fruits) {
    std::cout << fruit << std::endl;
}

// With index (no built-in, use enumerate pattern)
for (size_t i = 0; i < fruits.size(); i++) {
    std::cout << i << ": " << fruits[i] << std::endl;
}

// Iterating maps
std::map<std::string, int> scores = {{"math", 95}, {"science", 87}};
for (const auto& [subject, score] : scores) {  // C++17
    std::cout << subject << ": " << score << std::endl;
}

// With auto deduction
for (auto it = fruits.begin(); it != fruits.end(); ++it) {
    std::cout << *it << std::endl;
}`,
      notes: "C++11 range-based for is the idiomatic foreach. C++17 structured bindings for maps.",
    },
    {
      language: "csharp",
      code: `// foreach
string[] fruits = {"apple", "banana", "cherry"};
foreach (string fruit in fruits) {
    Console.WriteLine(fruit);
}

// With index (LINQ)
foreach (var (fruit, index) in fruits.Select((f, i) => (f, i))) {
    Console.WriteLine($"{index}: {fruit}");
}

// Iterating dictionaries
var scores = new Dictionary<string, int>
{
    ["math"] = 95,
    ["science"] = 87
};
foreach (var (subject, score) in scores) {
    Console.WriteLine($"{subject}: {score}");
}

// LINQ functional iteration
fruits.Where(f => f.Length > 5)
      .Select(f => f.ToUpper())
      .ToList()
      .ForEach(f => Console.WriteLine(f));`,
      notes: "C# foreach is clean and type-safe. Use LINQ for functional transforms.",
    },
    {
      language: "kotlin",
      code: `// for-in
val fruits = listOf("apple", "banana", "cherry")
for (fruit in fruits) {
    println(fruit)
}

// With index
for ((i, fruit) in fruits.withIndex()) {
    println("$i: $fruit")
}

// Iterating maps
val scores = mapOf("math" to 95, "science" to 87)
for ((subject, score) in scores) {
    println("$subject: $score")
}

// Iterating ranges
for (i in 1..5) println(i)

// forEach (functional)
fruits.forEach { println(it) }
fruits.forEachIndexed { i, fruit -> println("$i: $fruit") }

// Functional chains
fruits.filter { it.length > 5 }
      .map { it.uppercase() }
      .forEach { println(it) }`,
      notes: "Kotlin for-in and forEach are both idiomatic. Use withIndex() for index+value.",
    },
    {
      language: "swift",
      code: `// for-in
let fruits = ["apple", "banana", "cherry"]
for fruit in fruits {
    print(fruit)
}

// With index
for (index, fruit) in fruits.enumerated() {
    print("\\(index): \\(fruit)")
}

// Iterating dictionaries
let scores = ["math": 95, "science": 87]
for (subject, score) in scores {
    print("\\(subject): \\(score)")
}

// Iterating ranges
for i in 0..<5 {
    print(i)
}

// Iterating strings
for char in "hello" {
    print(char)
}

// forEach
fruits.forEach { print($0) }
fruits.enumerated().forEach { index, fruit in
    print("\\(index): \\(fruit)")
}`,
      notes: "Swift for-in is the standard iteration. Use enumerated() for index+value pairs.",
    },
    {
      language: "solidity",
      code: `// Iterating arrays (costs gas!)
string[] public fruits;

function listFruits() public view returns (string[] memory) {
    string[] memory result = new string[](fruits.length);
    for (uint i = 0; i < fruits.length; i++) {
        result[i] = fruits[i];
    }
    return result;
}

// No foreach — use for with index
// Mappings can't be iterated directly
// Store keys in parallel array if needed`,
      notes: "Solidity has no foreach. Array iteration costs gas — keep loops small.",
    },
    {
      language: "bash",
      code: `# for-in
for fruit in apple banana cherry; do
    echo $fruit
done

# Array iteration
fruits=("apple" "banana" "cherry")
for fruit in "\${fruits[@]}"; do
    echo $fruit
done

# Associative array iteration
declare -A scores=([math]=95 [science]=87)
for subject in "\${!scores[@]}"; do
    echo "$subject: \${scores[$subject]}"
done

# File glob iteration
for file in /tmp/*.txt; do
    echo $file
done

# Command output iteration
for user in $(cat /etc/passwd | cut -d: -f1); do
    echo $user
done

# Line-by-line (safer for filenames with spaces)
while IFS= read -r line; do
    echo "$line"
done < file.txt`,
      notes: "Bash for-in iterates words. Use while read for line-by-line file processing.",
    },
  ],
  relatedConcepts: ["loops", "arrays-lists", "collection-operations"],
};
