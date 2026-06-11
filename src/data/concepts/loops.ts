import { Concept } from "../types";

export const loops: Concept = {
  slug: "loops",
  title: "Loops",
  category: "control-flow",
  description: "Loops let you execute a block of code repeatedly. They're essential for processing collections, implementing algorithms, and automating repetitive tasks. Most languages offer while loops, for loops, and do-while loops.",
  difficulty: "beginner",
  mentalModel: "A loop is like a merry-go-round. It keeps going around (iterating) until a condition tells it to stop. The three parts are: initialization (getting on), condition (keep riding while true), and update (the rotation).",
  commonMistakes: [
    "Infinite loops — forgetting to update the loop variable or having a condition that's always true",
    "Off-by-one errors — using <= instead of < (or vice versa) with the loop boundary",
    "Modifying the loop variable inside the loop body unexpectedly",
    "In Python, using range(n) and forgetting it goes from 0 to n-1",
    "Concurrent modification — adding/removing from a collection while iterating",
    "Not initializing loop variables before while loops",
  ],
  examples: [
    {
      language: "javascript",
      code: `// for loop (most common)
for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

// while loop
let count = 0;
while (count < 5) {
  console.log(count);
  count++;
}

// do-while (runs at least once)
let input = "";
do {
  input = getUserInput();
} while (!input);

// for...of (iterate values — arrays, strings, etc.)
for (const fruit of ["apple", "banana"]) {
  console.log(fruit);
}

// for...in (iterate keys — objects)
for (const key in { a: 1, b: 2 }) {
  console.log(key);
}

// break and continue
for (let i = 0; i < 10; i++) {
  if (i === 3) continue; // skip 3
  if (i === 7) break;    // stop at 7
  console.log(i);
}`,
      notes: "Use for...of for values, for...in for object keys. break exits, continue skips to next iteration.",
    },
    {
      language: "typescript",
      code: `// Same as JavaScript — all loop constructs are identical
for (let i: number = 0; i < 5; i++) {
  console.log(i);
}

// Type-safe iteration
const items: string[] = ["a", "b", "c"];
for (const item of items) {
  console.log(item.toUpperCase()); // item is string
}

// Object entries with types
const obj: Record<string, number> = { x: 1, y: 2 };
for (const [key, value] of Object.entries(obj)) {
  console.log(key, value); // key: string, value: number
}`,
      notes: "TypeScript loops are identical to JavaScript. Type narrowing happens automatically.",
    },
    {
      language: "python",
      code: `# for loop with range
for i in range(5):       # 0, 1, 2, 3, 4
    print(i)

for i in range(2, 6):    # 2, 3, 4, 5
    print(i)

for i in range(0, 10, 2): # 0, 2, 4, 6, 8 (step 2)
    print(i)

# while loop
count = 0
while count < 5:
    print(count)
    count += 1

# Iterating collections
for fruit in ["apple", "banana", "cherry"]:
    print(fruit)

# With index
for i, fruit in enumerate(["apple", "banana"]):
    print(f"{i}: {fruit}")

# break and continue
for i in range(10):
    if i == 3: continue  # skip 3
    if i == 7: break     # stop at 7
    print(i)

# else clause (runs if loop completes without break)
for i in range(5):
    if i == 10: break
else:
    print("Loop completed normally")`,
      notes: "Python for loops iterate over sequences. range() is exclusive of the end. Loop else runs if no break.",
    },
    {
      language: "java",
      code: `// Traditional for loop
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}

// Enhanced for (for-each)
String[] fruits = {"apple", "banana", "cherry"};
for (String fruit : fruits) {
    System.out.println(fruit);
}

// while loop
int count = 0;
while (count < 5) {
    System.out.println(count);
    count++;
}

// do-while
do {
    System.out.println(count);
    count--;
} while (count > 0);

// break and continue
for (int i = 0; i < 10; i++) {
    if (i == 3) continue;
    if (i == 7) break;
}`,
      notes: "Java enhanced for (for-each) is cleanest for simple iteration. Use traditional for when you need the index.",
    },
    {
      language: "go",
      code: `// Go only has the "for" keyword (no while)
// Traditional for
for i := 0; i < 5; i++ {
    fmt.Println(i)
}

// while-style
count := 0
for count < 5 {
    fmt.Println(count)
    count++
}

// Infinite loop
for {
    // break to exit
    if done {
        break
    }
}

// range — iterate collections
fruits := []string{"apple", "banana", "cherry"}
for i, fruit := range fruits {
    fmt.Printf("%d: %s\\n", i, fruit)
}

// Ignore index with _
for _, fruit := range fruits {
    fmt.Println(fruit)
}

// Iterate map
for key, value := range myMap {
    fmt.Printf("%s: %v\\n", key, value)
}`,
      notes: "Go has only 'for' — use it as while, do-while, or infinite loop. range iterates collections.",
    },
    {
      language: "rust",
      code: `// for loop with range
for i in 0..5 {       // 0, 1, 2, 3, 4
    println!("{}", i);
}

for i in 0..=5 {      // 0, 1, 2, 3, 4, 5 (inclusive)
    println!("{}", i);
}

// Iterating collections
let fruits = vec!["apple", "banana", "cherry"];
for fruit in &fruits {      // borrow
    println!("{}", fruit);
}

// With index
for (i, fruit) in fruits.iter().enumerate() {
    println!("{}: {}", i, fruit);
}

// while loop
let mut count = 0;
while count < 5 {
    println!("{}", count);
    count += 1;
}

// loop (infinite, use break)
loop {
    if done { break; }
}

// loop with return value
let result = loop {
    count += 1;
    if count == 10 { break count * 2; }
};`,
      notes: "Rust for uses iterators. loop is Rust's infinite loop. loop can return values with break.",
    },
    {
      language: "ruby",
      code: `# times
5.times { |i| puts i }      # 0, 1, 2, 3, 4

# for..in
for i in 0..4                # inclusive range
  puts i
end

for i in 0...5               # exclusive range
  puts i
end

# while
count = 0
while count < 5
  puts count
  count += 1
end

# until (opposite of while)
until count == 0
  count -= 1
end

# each (most Ruby-like)
[1, 2, 3].each { |n| puts n }

# each_with_index
["a", "b"].each_with_index do |val, idx|
  puts "#{idx}: #{val}"
end

# break and next (Ruby's continue)
(0..10).each do |i|
  next if i == 3   # skip
  break if i == 7  # stop
  puts i
end`,
      notes: "Ruby favors .each blocks over for loops. .times, .upto, .downto are common alternatives.",
    },
    {
      language: "php",
      code: `<?php
// for loop
for ($i = 0; $i < 5; $i++) {
    echo $i . "\\n";
}

// while
$count = 0;
while ($count < 5) {
    echo $count . "\\n";
    $count++;
}

// do-while
do {
    echo $count . "\\n";
    $count--;
} while ($count > 0);

// foreach (arrays)
$fruits = ["apple", "banana", "cherry"];
foreach ($fruits as $fruit) {
    echo $fruit . "\\n";
}

// foreach with key
foreach ($fruits as $i => $fruit) {
    echo "$i: $fruit\\n";
}

// break and continue
for ($i = 0; $i < 10; $i++) {
    if ($i == 3) continue;
    if ($i == 7) break;
    echo $i . "\\n";
}`,
      notes: "PHP foreach is the primary way to iterate arrays. Use break/continue for flow control.",
    },
    {
      language: "c",
      code: `#include <stdio.h>

// for loop
for (int i = 0; i < 5; i++) {
    printf("%d\\n", i);
}

// while
int count = 0;
while (count < 5) {
    printf("%d\\n", count);
    count++;
}

// do-while
do {
    printf("%d\\n", count);
    count--;
} while (count > 0);

// break and continue
for (int i = 0; i < 10; i++) {
    if (i == 3) continue;
    if (i == 7) break;
    printf("%d\\n", i);
}

// Iterating arrays
int nums[] = {10, 20, 30};
int len = sizeof(nums) / sizeof(nums[0]);
for (int i = 0; i < len; i++) {
    printf("%d\\n", nums[i]);
}`,
      notes: "C has for, while, and do-while. No built-in for-each — use index-based for arrays.",
    },
    {
      language: "cpp",
      code: `// Same as C, plus range-based for (C++11)
for (int i = 0; i < 5; i++) {
    std::cout << i << std::endl;
}

// Range-based for
std::vector<int> nums = {10, 20, 30};
for (int n : nums) {
    std::cout << n << std::endl;
}

// With reference (avoid copy)
for (const auto& s : strings) {
    std::cout << s << std::endl;
}

// With structured bindings (C++17)
std::map<std::string, int> scores = {{"math", 95}};
for (const auto& [name, score] : scores) {
    std::cout << name << ": " << score << std::endl;
}`,
      notes: "C++11 range-based for is the preferred way to iterate. Use const auto& to avoid copies.",
    },
    {
      language: "csharp",
      code: `// for loop
for (int i = 0; i < 5; i++) {
    Console.WriteLine(i);
}

// foreach
string[] fruits = {"apple", "banana", "cherry"};
foreach (string fruit in fruits) {
    Console.WriteLine(fruit);
}

// foreach with index (LINQ)
foreach (var (fruit, index) in fruits.Select((f, i) => (f, i))) {
    Console.WriteLine($"{index}: {fruit}");
}

// while
int count = 0;
while (count < 5) {
    Console.WriteLine(count);
    count++;
}

// do-while
do {
    Console.WriteLine(count);
    count--;
} while (count > 0);

// LINQ iteration
fruits.Where(f => f.Length > 5)
      .Select(f => f.ToUpper())
      .ToList()
      .ForEach(Console.WriteLine);`,
      notes: "C# foreach is cleanest for collections. LINQ provides functional iteration patterns.",
    },
    {
      language: "kotlin",
      code: `// for loop with range
for (i in 0 until 5) {     // 0, 1, 2, 3, 4
    println(i)
}
for (i in 0..5) {           // 0, 1, 2, 3, 4, 5
    println(i)
}
for (i in 0 until 10 step 2) { // 0, 2, 4, 6, 8
    println(i)
}
for (i in 5 downTo 0) {     // 5, 4, 3, 2, 1, 0
    println(i)
}

// Iterating collections
for (fruit in listOf("apple", "banana")) {
    println(fruit)
}

// With index
for ((i, fruit) in fruits.withIndex()) {
    println("$i: $fruit")
}

// while
var count = 0
while (count < 5) {
    println(count)
    count++
}`,
      notes: "Kotlin for uses ranges (0..5, 0 until 5, downTo, step). No traditional C-style for loop.",
    },
    {
      language: "swift",
      code: `// for-in loop
for i in 0..<5 {    // 0, 1, 2, 3, 4
    print(i)
}
for i in 0...5 {    // 0, 1, 2, 3, 4, 5 (inclusive)
    print(i)
}

// Stride
for i in stride(from: 0, to: 10, by: 2) { // 0, 2, 4, 6, 8
    print(i)
}

// Iterating collections
let fruits = ["apple", "banana", "cherry"]
for fruit in fruits {
    print(fruit)
}

// With index
for (index, fruit) in fruits.enumerated() {
    print("\\(index): \\(fruit)")
}

// while
var count = 0
while count < 5 {
    print(count)
    count += 1
}

// repeat-while (Swift's do-while)
repeat {
    print(count)
    count -= 1
} while count > 0`,
      notes: "Swift for-in uses ranges (0..<5 for exclusive, 0...5 for inclusive). stride() for custom steps.",
    },
    {
      language: "solidity",
      code: `// for loop (costs gas — minimize on-chain!)
function sumArray(uint[] memory nums) public pure returns (uint total) {
    for (uint i = 0; i < nums.length; i++) {
        total += nums[i];
    }
}

// while (rare — usually use for)
uint count = 0;
while (count < 10) {
    count++;
}

// Iterating mappings (not directly possible)
// Store keys in a separate array
address[] public users;

function processUsers() public {
    for (uint i = 0; i < users.length; i++) {
        // process users[i]
    }
}`,
      notes: "Loops cost gas in Solidity. Avoid unbounded loops. Prefer mappings over array iteration.",
    },
    {
      language: "bash",
      code: `# for loop (C-style)
for ((i=0; i<5; i++)); do
    echo $i
done

# for-in
for fruit in apple banana cherry; do
    echo $fruit
done

# for with glob
for file in *.txt; do
    echo $file
done

# while
count=0
while [ $count -lt 5 ]; do
    echo $count
    ((count++))
done

# until
until [ $count -eq 0 ]; do
    ((count--))
done

# Reading file line by line
while IFS= read -r line; do
    echo "$line"
done < file.txt

# break and continue
for i in {0..10}; do
    [ $i -eq 3 ] && continue
    [ $i -eq 7 ] && break
    echo $i
done`,
      notes: "Bash has C-style for, for-in, while, and until. Use (( )) for arithmetic in loops.",
    },
  ],
  relatedConcepts: ["foreach-iteration", "arrays-lists"],
};
