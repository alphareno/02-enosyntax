import { Concept } from "../types";

export const arraysLists: Concept = {
  slug: "arrays-lists",
  title: "Arrays & Lists",
  category: "fundamentals",
  description: "Arrays and lists are ordered collections of values. They let you store multiple items under one variable name and access them by position (index). This is one of the most-used data structures in all of programming.",
  difficulty: "beginner",
  mentalModel: "Think of an array as a numbered row of mailboxes. Each mailbox (element) has a number (index), starting from 0. You can put something in, take it out, or look at what's inside by knowing the number.",
  commonMistakes: [
    "Off-by-one errors — arrays start at index 0, not 1",
    "Accessing an index that doesn't exist (index out of bounds)",
    "Forgetting that some languages (Python, JS) allow mixed types in arrays",
    "Confusing .length (property in JS) with len() (function in Python)",
    "Modifying an array while iterating over it — can cause skipped elements",
    "In Java/C, forgetting to allocate memory before using an array",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Create arrays
let fruits = ["apple", "banana", "cherry"];
let numbers = [1, 2, 3, 4, 5];
let mixed = [1, "hello", true, null]; // JS allows mixed types

// Access by index (0-based)
fruits[0];      // "apple"
fruits[2];      // "cherry"
fruits[99];     // undefined (no error!)

// Modify
fruits[1] = "blueberry";

// Add / Remove
fruits.push("date");        // add to end
fruits.pop();               // remove from end
fruits.unshift("avocado");  // add to start
fruits.shift();             // remove from start
fruits.splice(1, 1);        // remove 1 item at index 1

// Search
fruits.includes("apple");   // true
fruits.indexOf("banana");   // index or -1
fruits.find(x => x.startsWith("b")); // first match

// Transform
fruits.map(x => x.toUpperCase());
fruits.filter(x => x.length > 5);
fruits.sort();
fruits.reverse();`,
      notes: "JS arrays are dynamic — they grow and shrink automatically. They're actually objects with numeric keys.",
    },
    {
      language: "typescript",
      code: `// Typed arrays
let numbers: number[] = [1, 2, 3];
let names: string[] = ["Alice", "Bob"];
let flags: boolean[] = [true, false];

// Generic syntax (equivalent)
let nums: Array<number> = [1, 2, 3];

// Readonly arrays
let frozen: readonly number[] = [1, 2, 3];
// frozen.push(4); // Error!

// Tuples (fixed-length, typed positions)
let pair: [string, number] = ["age", 25];
let triple: [number, number, number] = [1, 2, 3];

// All array methods work the same as JS
numbers.map(n => n * 2);
numbers.filter(n => n > 1);
numbers.reduce((sum, n) => sum + n, 0);`,
      notes: "TypeScript adds type safety to arrays. Use tuples when position matters and types differ.",
    },
    {
      language: "python",
      code: `# Lists (dynamic arrays)
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True, None]  # Python allows mixed types

# Access (0-based, negative indexing from end)
fruits[0]    # "apple"
fruits[-1]   # "cherry" (last item)
fruits[1:3]  # ["banana", "cherry"] (slicing)

# Modify
fruits[1] = "blueberry"

# Add / Remove
fruits.append("date")       # add to end
fruits.insert(0, "avocado") # add at index
fruits.remove("banana")     # remove by value
fruits.pop()                # remove last
del fruits[0]               # remove by index

# Search
"apple" in fruits           # True
fruits.index("cherry")      # index

# Transform
sorted(fruits)              # new sorted list
fruits.sort()               # in-place sort
fruits.reverse()            # in-place reverse
[len(f) for f in fruits]    # list comprehension`,
      notes: "Python lists are dynamic arrays. Use list comprehensions for concise transformations.",
    },
    {
      language: "java",
      code: `// Fixed-size arrays
int[] numbers = {1, 2, 3, 4, 5};
String[] names = {"Alice", "Bob", "Cherry"};

// Access (0-based)
numbers[0];     // 1
numbers.length; // 5

// Modify
numbers[2] = 30;

// Dynamic lists (ArrayList)
List<String> fruits = new ArrayList<>();
fruits.add("apple");
fruits.add("banana");
fruits.get(0);           // "apple"
fruits.set(0, "avocado");
fruits.remove("banana");
fruits.size();
fruits.contains("apple");

// Transform
fruits.stream()
  .filter(f -> f.length() > 5)
  .map(String::toUpperCase)
  .collect(Collectors.toList());

fruits.sort(Comparator.naturalOrder());`,
      notes: "Java arrays are fixed-size. Use ArrayList for dynamic collections. Streams for functional transforms.",
    },
    {
      language: "go",
      code: `// Fixed-size arrays
var arr [5]int = [5]int{1, 2, 3, 4, 5}
arr2 := [...]int{1, 2, 3} // compiler counts

// Slices (dynamic, most common)
fruits := []string{"apple", "banana", "cherry"}

// Access
fruits[0]     // "apple"
len(fruits)   // 3
cap(fruits)   // capacity

// Add (append returns new slice)
fruits = append(fruits, "date")

// Slicing
subset := fruits[1:3] // ["banana", "cherry"]

// Search
for i, f := range fruits {
    if f == "apple" { fmt.Println(i) }
}

// Sort
sort.Strings(fruits)
sort.Ints(numbers)`,
      notes: "Go slices are references to underlying arrays. append() may allocate a new array.",
    },
    {
      language: "rust",
      code: `// Arrays (fixed size, same type)
let arr: [i32; 5] = [1, 2, 3, 4, 5];
let zeros = [0; 10]; // [0, 0, 0, ..., 0]

// Access
arr[0];       // 1
arr.len();    // 5

// Vec<T> (dynamic array, heap-allocated)
let mut fruits: Vec<&str> = vec!["apple", "banana", "cherry"];

// Add / Remove
fruits.push("date");
fruits.pop();                // Option<&str>
fruits.insert(0, "avocado");
fruits.remove(1);

// Search
fruits.contains(&"apple");   // true
fruits.iter().position(|&f| f == "banana");

// Transform
let upper: Vec<String> = fruits.iter()
    .map(|f| f.to_uppercase())
    .collect();

fruits.sort();`,
      notes: "Rust arrays are stack-allocated and fixed-size. Vec is the dynamic alternative. Access beyond bounds panics.",
    },
    {
      language: "ruby",
      code: `# Arrays (dynamic, mixed types allowed)
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", true, nil]

# Access
fruits[0]     # "apple"
fruits[-1]    # "cherry" (last)
fruits[1..2]  # ["banana", "cherry"] (range)

# Modify
fruits[1] = "blueberry"

# Add / Remove
fruits.push("date")
fruits << "elderberry"  # same as push
fruits.pop
fruits.unshift("avocado")
fruits.delete("banana")

# Search
fruits.include?("apple")  # true
fruits.index("cherry")

# Transform
fruits.map { |f| f.upcase }
fruits.select { |f| f.length > 5 }
fruits.sort
fruits.reverse
fruits.uniq  # remove duplicates`,
      notes: "Ruby arrays are very flexible. Use symbols and blocks for elegant iteration.",
    },
    {
      language: "php",
      code: `<?php
// Indexed arrays
$fruits = ["apple", "banana", "cherry"];
$numbers = [1, 2, 3, 4, 5];

// Access
$fruits[0];      // "apple"
count($fruits);  // 3

// Modify
$fruits[1] = "blueberry";

// Add / Remove
$fruits[] = "date";          // add to end
array_push($fruits, "elderberry");
array_pop($fruits);           // remove last
array_shift($fruits);         // remove first
array_unshift($fruits, "avocado");
unset($fruits[0]);            // remove by index

// Search
in_array("apple", $fruits);   // true
array_search("banana", $fruits); // index or false

// Transform
array_map(fn($f) => strtoupper($f), $fruits);
array_filter($fruits, fn($f) => strlen($f) > 5);
sort($fruits);`,
      notes: "PHP arrays are actually ordered maps. They can be both indexed and associative.",
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <string.h>

// Fixed-size arrays (must know size at compile time)
int numbers[5] = {1, 2, 3, 4, 5};
char fruits[3][10] = {"apple", "banana", "cherry"};

// Access (0-based)
numbers[0];     // 1
// No .length — use sizeof trick
int len = sizeof(numbers) / sizeof(numbers[0]); // 5

// Modify
numbers[2] = 30;

// No built-in dynamic arrays — must use malloc
#include <stdlib.h>
int *dynamic = malloc(5 * sizeof(int));
dynamic[0] = 42;
// Must free when done
free(dynamic);

// String arrays need careful handling
// Strings are char arrays — use strcpy, strcmp, etc.
strcpy(fruits[0], "avocado");
strcmp(fruits[0], "apple") == 0; // for equality`,
      notes: "C arrays are fixed-size and have no bounds checking. Buffer overflows are a common source of bugs.",
    },
    {
      language: "cpp",
      code: `#include <vector>
#include <algorithm>
#include <string>

// C-style arrays (same as C)
int arr[5] = {1, 2, 3, 4, 5};

// std::vector (dynamic array, preferred)
std::vector<std::string> fruits = {"apple", "banana", "cherry"};

// Access
fruits[0];           // "apple" (no bounds check)
fruits.at(0);        // "apple" (throws if out of bounds)
fruits.size();       // 3

// Add / Remove
fruits.push_back("date");
fruits.pop_back();
fruits.insert(fruits.begin(), "avocado");
fruits.erase(fruits.begin() + 1);

// Search
auto it = std::find(fruits.begin(), fruits.end(), "apple");
bool found = it != fruits.end();

// Transform
std::sort(fruits.begin(), fruits.end());
std::reverse(fruits.begin(), fruits.end());`,
      notes: "Prefer std::vector over C arrays. Use .at() for bounds-checked access.",
    },
    {
      language: "csharp",
      code: `// Arrays (fixed-size)
int[] numbers = {1, 2, 3, 4, 5};
string[] fruits = {"apple", "banana", "cherry"};

// Access
numbers[0];       // 1
numbers.Length;    // 5

// Lists (dynamic, preferred)
List<string> list = new List<string>();
list.Add("apple");
list.Add("banana");
list[0];           // "apple"
list.Count;        // 2
list.Remove("apple");
list.RemoveAt(0);
list.Contains("apple"); // bool

// Transform
list.Select(f => f.ToUpper()).ToList();
list.Where(f => f.Length > 5).ToList();
list.Sort();
list.Reverse();

// LINQ queries
var result = from f in fruits
             where f.Length > 5
             select f.ToUpper();`,
      notes: "Use List<T> for dynamic collections. LINQ provides SQL-like query syntax.",
    },
    {
      language: "kotlin",
      code: `// Lists
val fruits = listOf("apple", "banana", "cherry")     // immutable
val mutable = mutableListOf("apple", "banana")       // mutable

// Access
fruits[0]         // "apple"
fruits.size       // 3
fruits.first()    // "apple"
fruits.last()     // "cherry"

// Modify (mutableList only)
mutable.add("cherry")
mutable[0] = "avocado"
mutable.removeAt(1)
mutable.remove("banana")

// Search
fruits.contains("apple")  // true
fruits.indexOf("banana")  // 1

// Transform
fruits.map { it.uppercase() }
fruits.filter { it.length > 5 }
fruits.sorted()
fruits.reversed()
fruits.distinct()

// Arrays (fixed-size)
val arr = arrayOf(1, 2, 3)
val zeros = IntArray(10) // [0, 0, ...]`,
      notes: "Kotlin prefers immutable lists. Use mutableListOf when you need to add/remove items.",
    },
    {
      language: "swift",
      code: `// Arrays
var fruits = ["apple", "banana", "cherry"]
let numbers = [1, 2, 3, 4, 5]

// Access
fruits[0]         // "apple"
fruits.count      // 3
fruits.first       // Optional("apple")
fruits.last        // Optional("cherry")

// Modify (var only)
fruits.append("date")
fruits.insert("avocado", at: 0)
fruits.remove(at: 1)
fruits.removeLast()

// Search
fruits.contains("apple")    // true
fruits.firstIndex(of: "banana") // Optional(1)

// Transform
fruits.map { $0.uppercased() }
fruits.filter { $0.count > 5 }
fruits.sorted()
fruits.reversed()
fruits.shuffle()`,
      notes: "Swift arrays are value types. Modifying a copy doesn't affect the original.",
    },
    {
      language: "solidity",
      code: `// Fixed-size arrays
uint256[5] public fixedArr = [1, 2, 3, 4, 5];

// Dynamic arrays
string[] public fruits;
uint256[] public numbers;

function addFruit(string memory fruit) public {
    fruits.push(fruit);
}

function removeFruit(uint index) public {
    // Swap and pop (cheaper than shifting)
    fruits[index] = fruits[fruits.length - 1];
    fruits.pop();
}

// Access
fruits[0];          // first element
fruits.length;      // count

// Iterate (costs gas!)
function countFruits() public view returns (uint) {
    return fruits.length;
}`,
      notes: "Array operations cost gas in Solidity. Avoid loops over large arrays on-chain.",
    },
    {
      language: "bash",
      code: `# Create arrays
fruits=("apple" "banana" "cherry")
numbers=(1 2 3 4 5)

# Access (0-based)
echo \${fruits[0]}     # apple
echo \${fruits[-1]}    # last element (Bash 4.3+)

# All elements
echo \${fruits[@]}     # apple banana cherry
echo \${#fruits[@]}    # 3 (length)

# Add / Remove
fruits+=("date")        # add to end
unset fruits[1]         # remove index 1

# Slice
echo \${fruits[@]:1:2}  # elements 1-2

# Iteration
for fruit in "\${fruits[@]}"; do
    echo "$fruit"
done

# Associative arrays (Bash 4+)
declare -A colors
colors[apple]="red"
colors[banana]="yellow"
echo \${colors[apple]}`,
      notes: "Bash arrays are sparse — unset indices leave gaps. Use \"${arr[@]}\" with quotes for safe iteration.",
    },
  ],
  relatedConcepts: ["variables", "foreach-iteration", "collection-operations"],
};
