import { Concept } from "../types";

export const collectionOperations: Concept = {
  slug: "collection-operations",
  title: "Collection Operations",
  category: "io",
  description: "Collection operations are the bread and butter of everyday programming. Map, filter, reduce, sort, find, and other transforms let you process data declaratively — describing what you want, not how to get it.",
  difficulty: "beginner",
  mentalModel: "Think of a factory assembly line. Items come in (collection), pass through stations (operations like filter, map, sort), and come out transformed. Each station does one job, and you chain them together.",
  commonMistakes: [
    "Confusing map (transform each) with filter (keep some) with reduce (combine all)",
    "Mutating the original array when you should create a new one",
    "Using forEach when map/filter/reduce would be cleaner and more functional",
    "Not providing initial value to reduce — can fail on empty arrays",
    "Performance: chaining many operations when a single pass would suffice",
    "In Java, forgetting to collect() a Stream — streams are lazy",
  ],
  examples: [
    {
      language: "javascript",
      code: `const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// map — transform each element
const doubled = nums.map(n => n * 2);        // [2,4,6,...,20]

// filter — keep elements matching condition
const evens = nums.filter(n => n % 2 === 0); // [2,4,6,8,10]

// reduce — combine into single value
const sum = nums.reduce((acc, n) => acc + n, 0); // 55

// find — first matching element
const first = nums.find(n => n > 5);         // 6

// findIndex
const idx = nums.findIndex(n => n > 5);      // 5

// some / every
nums.some(n => n > 9);   // true (at least one)
nums.every(n => n > 0);  // true (all)

// sort
const sorted = [...nums].sort((a, b) => b - a); // descending

// flat / flatMap
const nested = [[1, 2], [3, 4]];
nested.flat();              // [1, 2, 3, 4]
nums.flatMap(n => [n, n]);  // [1,1,2,2,...]

// Chaining
const result = nums
  .filter(n => n % 2 === 0)
  .map(n => n * 3)
  .reduce((a, b) => a + b, 0); // 90`,
      notes: "JS array methods return new arrays (immutable). Chain them for powerful data pipelines.",
    },
    {
      language: "typescript",
      code: `// Same as JS with type safety
const nums: number[] = [1, 2, 3, 4, 5];

// Typed transformations
const doubled: number[] = nums.map(n => n * 2);
const strings: string[] = nums.map(n => n.toString());

// Type narrowing with filter
const values: (string | number)[] = [1, "two", 3, "four"];
const onlyNums = values.filter((v): v is number => typeof v === "number");

// Generic utility functions
function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

function groupBy<T, K extends string>(
  arr: T[],
  key: (item: T) => K
): Record<K, T[]> {
  return arr.reduce((groups, item) => {
    const k = key(item);
    (groups[k] ??= []).push(item);
    return groups;
  }, {} as Record<K, T[]>);
}`,
      notes: "TypeScript adds type safety to all collection operations. Type guards in filter narrow types.",
    },
    {
      language: "python",
      code: `nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# List comprehension (Pythonic map+filter)
doubled = [n * 2 for n in nums]
evens = [n for n in nums if n % 2 == 0]
combined = [n * 3 for n in nums if n % 2 == 0]

# map / filter (functional)
doubled = list(map(lambda n: n * 2, nums))
evens = list(filter(lambda n: n % 2 == 0, nums))

# reduce
from functools import reduce
total = reduce(lambda a, b: a + b, nums, 0)

# sorted (returns new list)
sorted_desc = sorted(nums, reverse=True)

# any / all
any(n > 9 for n in nums)    # True
all(n > 0 for n in nums)    # True

# Dictionary comprehension
squares = {n: n**2 for n in nums}

# Generator expressions (lazy)
total = sum(n * 2 for n in nums if n % 2 == 0)

# Chaining
result = sum(n * 3 for n in nums if n % 2 == 0)`,
      notes: "Python prefers list comprehensions over map/filter. Generator expressions for lazy evaluation.",
    },
    {
      language: "java",
      code: `List<Integer> nums = List.of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// Stream API (Java 8+)
List<Integer> doubled = nums.stream()
    .map(n -> n * 2)
    .collect(Collectors.toList());

List<Integer> evens = nums.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());

int sum = nums.stream()
    .reduce(0, Integer::sum);

Optional<Integer> first = nums.stream()
    .filter(n -> n > 5)
    .findFirst();

boolean any = nums.stream().anyMatch(n -> n > 9);
boolean all = nums.stream().allMatch(n -> n > 0);

// Sorting
List<Integer> sorted = nums.stream()
    .sorted(Comparator.reverseOrder())
    .collect(Collectors.toList());`,
      notes: "Java Streams are lazy — nothing happens until terminal operation (collect, reduce, forEach).",
    },
    {
      language: "go",
      code: `// Go has no built-in map/filter/reduce — use loops
nums := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}

// Map (manual)
doubled := make([]int, len(nums))
for i, n := range nums {
    doubled[i] = n * 2
}

// Filter (manual)
var evens []int
for _, n := range nums {
    if n%2 == 0 {
        evens = append(evens, n)
    }
}

// Reduce (manual)
sum := 0
for _, n := range nums {
    sum += n
}

// Find
for _, n := range nums {
    if n > 5 {
        fmt.Println(n)
        break
    }
}

// Sort
sort.Ints(nums)
sort.Sort(sort.Reverse(sort.IntSlice(nums)))

// slices package (Go 1.21+)
slices.Sort(nums)
slices.Contains(nums, 5)`,
      notes: "Go prefers explicit loops over functional abstractions. slices package (1.21+) adds helpers.",
    },
    {
      language: "rust",
      code: `let nums = vec![1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Iterator adapters (lazy, chained)
let doubled: Vec<_> = nums.iter().map(|n| n * 2).collect();
let evens: Vec<_> = nums.iter().filter(|&&n| n % 2 == 0).collect();

// fold (reduce)
let sum: i32 = nums.iter().fold(0, |acc, n| acc + n);

// find
let first = nums.iter().find(|&&n| n > 5); // Option<&i32>

// any / all
let any = nums.iter().any(|&n| n > 9);
let all = nums.iter().all(|&n| n > 0);

// sort
let mut sorted = nums.clone();
sorted.sort();                    // ascending
sorted.sort_by(|a, b| b.cmp(a)); // descending

// Chaining
let result: i32 = nums.iter()
    .filter(|&&n| n % 2 == 0)
    .map(|&n| n * 3)
    .sum();`,
      notes: "Rust iterators are lazy — adapters build a pipeline, collect/sum consume it. Zero-cost abstractions.",
    },
    {
      language: "ruby",
      code: `nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# map
doubled = nums.map { |n| n * 2 }

# select (filter)
evens = nums.select { |n| n.even? }

# reject (inverse filter)
odds = nums.reject { |n| n.even? }

# reduce / inject
sum = nums.reduce(0) { |acc, n| acc + n }

# find / detect
first = nums.find { |n| n > 5 }

# any? / all?
nums.any? { |n| n > 9 }   # true
nums.all? { |n| n > 0 }   # true

# sort
sorted = nums.sort
sorted_desc = nums.sort { |a, b| b <=> a }

# flat_map
nested = [[1, 2], [3, 4]]
nested.flat_map { |arr| arr }

# Chaining
result = nums.select { |n| n.even? }
             .map { |n| n * 3 }
             .sum`,
      notes: "Ruby blocks make collection operations elegant. select/reject/map/reduce are the core four.",
    },
    {
      language: "php",
      code: `<?php
$nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// array_map
$doubled = array_map(fn($n) => $n * 2, $nums);

// array_filter
$evens = array_filter($nums, fn($n) => $n % 2 === 0);

// array_reduce
$sum = array_reduce($nums, fn($acc, $n) => $acc + $n, 0);

// array_find (PHP 8.0+: not built-in, use loop or array_filter)
$first = null;
foreach ($nums as $n) {
    if ($n > 5) { $first = $n; break; }
}

// Sorting
$sorted = $nums;
sort($sorted);
rsort($sorted);

// array_merge, array_unique, array_chunk
$merged = array_merge([1, 2], [3, 4]);
$unique = array_unique([1, 1, 2, 2, 3]);`,
      notes: "PHP array_* functions are the collection operations. Arrow functions (fn=>) make them concise.",
    },
    {
      language: "c",
      code: `#include <stdlib.h>
#include <string.h>

// C has no built-in collection operations — use loops
int nums[] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
int len = sizeof(nums) / sizeof(nums[0]);

// Map (manual)
int doubled[10];
for (int i = 0; i < len; i++) doubled[i] = nums[i] * 2;

// Filter (manual)
int evens[10], even_count = 0;
for (int i = 0; i < len; i++) {
    if (nums[i] % 2 == 0) evens[even_count++] = nums[i];
}

// Reduce (manual)
int sum = 0;
for (int i = 0; i < len; i++) sum += nums[i];

// Sort (stdlib qsort)
int cmp(const void *a, const void *b) {
    return (*(int*)a - *(int*)b);
}
qsort(nums, len, sizeof(int), cmp);

// Search (bsearch — array must be sorted)
int key = 5;
int *found = bsearch(&key, nums, len, sizeof(int), cmp);`,
      notes: "C has no functional collection APIs. Use loops and qsort/bsearch from stdlib.",
    },
    {
      language: "cpp",
      code: `#include <algorithm>
#include <vector>
#include <numeric>

std::vector<int> nums = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};

// transform (map)
std::vector<int> doubled(nums.size());
std::transform(nums.begin(), nums.end(), doubled.begin(),
    [](int n) { return n * 2; });

// copy_if (filter)
std::vector<int> evens;
std::copy_if(nums.begin(), nums.end(), std::back_inserter(evens),
    [](int n) { return n % 2 == 0; });

// accumulate (reduce)
int sum = std::accumulate(nums.begin(), nums.end(), 0);

// find
auto it = std::find_if(nums.begin(), nums.end(),
    [](int n) { return n > 5; });

// any_of / all_of
bool any = std::any_of(nums.begin(), nums.end(),
    [](int n) { return n > 9; });

// sort
std::vector<int> sorted = nums;
std::sort(sorted.begin(), sorted.end());`,
      notes: "C++ <algorithm> provides STL algorithms. Ranges (C++20) make chaining more natural.",
    },
    {
      language: "csharp",
      code: `var nums = new[] {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};

// LINQ (Language Integrated Query)
var doubled = nums.Select(n => n * 2);
var evens = nums.Where(n => n % 2 == 0);
var sum = nums.Sum();
var first = nums.FirstOrDefault(n => n > 5);

var any = nums.Any(n => n > 9);
var all = nums.All(n => n > 0);

var sorted = nums.OrderBy(n => n);
var sortedDesc = nums.OrderByDescending(n => n);

// GroupBy
var grouped = nums.GroupBy(n => n % 2 == 0 ? "even" : "odd");

// Chaining (query syntax)
var result = nums
    .Where(n => n % 2 == 0)
    .Select(n => n * 3)
    .Sum();

// Method syntax equivalent
var result2 = nums.Where(n => n % 2 == 0)
                  .Select(n => n * 3)
                  .Sum();`,
      notes: "C# LINQ is the most powerful collection API. Both query and method syntax are equivalent.",
    },
    {
      language: "kotlin",
      code: `val nums = listOf(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

// map
val doubled = nums.map { it * 2 }

// filter
val evens = nums.filter { it % 2 == 0 }

// reduce / fold
val sum = nums.reduce { acc, n -> acc + n }
val sumWithInit = nums.fold(0) { acc, n -> acc + n }

// find / first
val first = nums.find { it > 5 }
val firstOrNull = nums.firstOrNull { it > 5 }

// any / all / none
nums.any { it > 9 }    // true
nums.all { it > 0 }    // true

// sorted
val sorted = nums.sorted()
val sortedDesc = nums.sortedDescending()

// Chaining
val result = nums.filter { it % 2 == 0 }
    .map { it * 3 }
    .sum()`,
      notes: "Kotlin collection functions are clean and idiomatic. Use it for single-param lambdas.",
    },
    {
      language: "swift",
      code: `let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// map
let doubled = nums.map { $0 * 2 }

// filter
let evens = nums.filter { $0 % 2 == 0 }

// reduce
let sum = nums.reduce(0, +)

// first
let first = nums.first { $0 > 5 }

// contains / allSatisfy
nums.contains { $0 > 9 }      // true
nums.allSatisfy { $0 > 0 }    // true

// sorted
let sorted = nums.sorted()
let sortedDesc = nums.sorted(by: >)

// flatMap / compactMap
let nested = [[1, 2], [3, 4]]
nested.flatMap { $0 }  // [1, 2, 3, 4]

// Chaining
let result = nums.filter { $0 % 2 == 0 }
    .map { $0 * 3 }
    .reduce(0, +)`,
      notes: "Swift uses $0 for implicit first parameter. compactMap filters out nil values.",
    },
    {
      language: "solidity",
      code: `// Solidity has no collection operations — use loops

uint[] public nums;

function processNumbers() public view returns (uint[] memory) {
    uint[] memory result = new uint[](nums.length);
    for (uint i = 0; i < nums.length; i++) {
        result[i] = nums[i] * 2; // map
    }
    return result;
}

// Filter
function getEvens() public view returns (uint[] memory) {
    uint count = 0;
    for (uint i = 0; i < nums.length; i++) {
        if (nums[i] % 2 == 0) count++;
    }
    uint[] memory evens = new uint[](count);
    uint j = 0;
    for (uint i = 0; i < nums.length; i++) {
        if (nums[i] % 2 == 0) evens[j++] = nums[i];
    }
    return evens;
}`,
      notes: "Solidity has no functional collection APIs. Use loops — and keep them small to save gas.",
    },
    {
      language: "bash",
      code: `nums=(1 2 3 4 5 6 7 8 9 10)

# Map (manual loop)
doubled=()
for n in "\${nums[@]}"; do
    doubled+=($((n * 2)))
done

# Filter
evens=()
for n in "\${nums[@]}"; do
    ((n % 2 == 0)) && evens+=($n)
done

# Reduce (sum)
sum=0
for n in "\${nums[@]}"; do
    ((sum += n))
done

# Find
for n in "\${nums[@]}"; do
    ((n > 5)) && echo "$n" && break
done

# Sort (using sort command)
sorted=($(printf '%s\\n' "\${nums[@]}" | sort -n))

# Using awk for complex operations
echo "\${nums[@]}" | awk '{
    for(i=1;i<=NF;i++) {
        if($i%2==0) sum+=$i
    }
    print sum
}'`,
      notes: "Bash has no functional collection operations. Use loops, awk, or external commands.",
    },
  ],
  relatedConcepts: ["arrays-lists", "foreach-iteration", "functions"],
};
