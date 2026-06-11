import { Concept } from "../types";

export const mapsObjectsDictionaries: Concept = {
  slug: "maps-objects-dictionaries",
  title: "Maps, Objects & Dictionaries",
  category: "fundamentals",
  description: "Maps, objects, and dictionaries store key-value pairs. Instead of accessing items by numeric index (like arrays), you access them by a meaningful key. This is one of the most versatile data structures in programming.",
  difficulty: "beginner",
  mentalModel: "Think of a dictionary (the book kind): you look up a word (key) to find its definition (value). A map/object works the same way — you provide a key and get back the associated value. Keys must be unique, but values can repeat.",
  commonMistakes: [
    "Accessing a missing key — some languages return null/nil, others throw an error",
    "Confusing dot notation (obj.key) with bracket notation (obj['key']) — bracket handles dynamic keys",
    "Using mutable objects as keys — if the key changes, you can't find the value anymore",
    "Not checking if a key exists before accessing it (null pointer exceptions)",
    "Assuming key order is guaranteed — some languages (older JS, Python <3.7) don't guarantee insertion order",
    "Confusing reference vs value semantics when copying maps/objects",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Object literal (most common)
let person = {
  name: "Alice",
  age: 25,
  active: true
};

// Access
person.name;         // "Alice"
person["age"];       // 25 (bracket notation)
person.email;        // undefined (missing key)

// Modify
person.age = 26;
person.email = "alice@example.com";
delete person.active;

// Check key
"name" in person;           // true
person.hasOwnProperty("age"); // true

// Map (ordered, any key type)
let map = new Map();
map.set("name", "Alice");
map.set(42, "answer");
map.get("name");     // "Alice"
map.has("name");     // true
map.delete("name");
map.size;

// Iterate
Object.keys(person);     // ["name", "age", "email"]
Object.values(person);   // ["Alice", 26, "alice@..."]
Object.entries(person);  // [["name","Alice"], ...]`,
      notes: "Objects work for string keys. Use Map when you need non-string keys, ordering, or frequent additions/deletions.",
    },
    {
      language: "typescript",
      code: `// Typed object
interface Person {
  name: string;
  age: number;
  active: boolean;
  email?: string; // optional
}

let person: Person = {
  name: "Alice",
  age: 25,
  active: true
};

// Record type
let scores: Record<string, number> = {
  math: 95,
  science: 87
};

// Map with types
let map = new Map<string, number>();
map.set("count", 42);
map.get("count"); // number | undefined

// Index signatures
let lookup: { [key: string]: string } = {};
lookup.color = "blue";

// Partial — all properties optional
let partial: Partial<Person> = { name: "Bob" };`,
      notes: "TypeScript adds compile-time checks to objects. Use interfaces to define the shape.",
    },
    {
      language: "python",
      code: `# Dictionary literal
person = {
    "name": "Alice",
    "age": 25,
    "active": True
}

# Access
person["name"]          # "Alice"
person.get("email")     # None (safe — no error)
person.get("email", "n/a")  # "n/a" (default)

# Modify
person["age"] = 26
person["email"] = "alice@example.com"
del person["active"]

# Check key
"name" in person         # True

# Methods
person.keys()            # dict_keys([...])
person.values()          # dict_values([...])
person.items()           # dict_items([("name","Alice"), ...])
person.update({"score": 100})

# Comprehension
squares = {x: x**2 for x in range(5)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# defaultdict — auto-create missing keys
from collections import defaultdict
counts = defaultdict(int)
counts["apple"] += 1  # works, starts at 0`,
      notes: "Python dicts are ordered (3.7+). Use .get() for safe access with defaults.",
    },
    {
      language: "java",
      code: `// Map interface (HashMap is most common)
Map<String, Object> person = new HashMap<>();
person.put("name", "Alice");
person.put("age", 25);
person.put("active", true);

// Access
person.get("name");         // "Alice"
person.getOrDefault("email", "n/a");
person.containsKey("name"); // true
person.size();

// Modify
person.put("age", 26);
person.remove("active");

// Iterate
for (String key : person.keySet()) {
    System.out.println(key + ": " + person.get(key));
}
for (Map.Entry<String, Object> entry : person.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}

// TreeMap (sorted keys)
Map<String, Integer> sorted = new TreeMap<>();`,
      notes: "Java Maps are interfaces. HashMap is O(1) lookup, TreeMap keeps keys sorted.",
    },
    {
      language: "go",
      code: `// Map literal
person := map[string]interface{}{
    "name":   "Alice",
    "age":    25,
    "active": true,
}

// Access
name := person["name"]    // "Alice"
email, ok := person["email"] // ok = false (missing)

// Modify
person["age"] = 26
person["email"] = "alice@example.com"
delete(person, "active")

// Check key (comma-ok idiom)
if _, ok := person["name"]; ok {
    fmt.Println("exists")
}

// Iterate
for key, value := range person {
    fmt.Printf("%s: %v\\n", key, value)
}

// Length
len(person)

// Typed map
scores := map[string]int{
    "math":    95,
    "science": 87,
}`,
      notes: "Go maps are reference types. Use the comma-ok idiom to safely check for missing keys.",
    },
    {
      language: "rust",
      code: `use std::collections::HashMap;

// Create a HashMap
let mut person: HashMap<String, String> = HashMap::new();
person.insert("name".into(), "Alice".into());
person.insert("email".into(), "alice@example.com".into());

// Access
let name = person.get("name"); // Option<&String>
person["name"]; // panics if missing!

// Safe access with get
if let Some(val) = person.get("name") {
    println!("{}", val);
}

// Entry API (insert if missing)
person.entry("age".into()).or_insert("25".into());

// Modify
person.insert("name".into(), "Bob".into());
person.remove("email");

// Iterate
for (key, value) in &person {
    println!("{}: {}", key, value);
}

// From iterator
let scores: HashMap<&str, i32> =
    [("math", 95), ("science", 87)].into();`,
      notes: "Rust's HashMap is not in the prelude — import it. Use .get() for safe access (returns Option).",
    },
    {
      language: "ruby",
      code: `# Hash literal
person = {
  name: "Alice",     # symbol key
  age: 25,
  active: true
}

# String keys
config = {
  "host" => "localhost",
  "port" => 3000
}

# Access
person[:name]         # "Alice"
person.fetch(:email, "n/a")  # with default

# Modify
person[:age] = 26
person[:email] = "alice@example.com"
person.delete(:active)

# Check key
person.key?(:name)    # true
person.has_key?(:name)

# Iterate
person.each do |key, value|
  puts "#{key}: #{value}"
end

# Transform
person.map { |k, v| [k, v.to_s] }.to_h
person.select { |k, v| v.is_a?(String) }`,
      notes: "Ruby hashes use => for string/symbol keys and :key for symbol-only keys.",
    },
    {
      language: "php",
      code: `<?php
// Associative array (PHP's map/dict)
$person = [
    "name" => "Alice",
    "age" => 25,
    "active" => true
];

// Access
$person["name"];         // "Alice"
$person["email"] ?? "n/a"; // null coalescing

// Modify
$person["age"] = 26;
$person["email"] = "alice@example.com";
unset($person["active"]);

// Check key
array_key_exists("name", $person);  // true
isset($person["name"]);             // true

// Iterate
foreach ($person as $key => $value) {
    echo "$key: $value\\n";
}

// Functions
array_keys($person);
array_values($person);
count($person);`,
      notes: "PHP associative arrays are ordered maps. Use ?? for null-safe access.",
    },
    {
      language: "c",
      code: `// C has no built-in map/dict type!
// Common alternatives:

// 1. Parallel arrays (simple lookup)
const char *keys[] = {"name", "age", "email"};
const char *values[] = {"Alice", "25", "alice@ex.com"};
int count = 3;

// Linear search
for (int i = 0; i < count; i++) {
    if (strcmp(keys[i], "name") == 0) {
        printf("Found: %s\\n", values[i]);
    }
}

// 2. Struct with named fields
typedef struct {
    char name[50];
    int age;
    char email[100];
} Person;

Person p = {"Alice", 25, "alice@example.com"};
printf("%s is %d\\n", p.name, p.age);

// 3. For real hashmaps, use a library (GLib, khash, etc.)
// or implement your own with linked lists for collisions`,
      notes: "C has no built-in dictionary. Use structs for fixed fields or implement a hash table.",
    },
    {
      language: "cpp",
      code: `#include <map>
#include <unordered_map>
#include <string>

// std::map (sorted by key, O(log n))
std::map<std::string, std::string> person;
person["name"] = "Alice";
person["age"] = "25";
person.insert({"email", "alice@example.com"});

// Access
person["name"];         // "Alice"
person.at("name");      // throws if missing
person.count("name");   // 1 if exists

// Modify / Delete
person["age"] = "26";
person.erase("age");

// Iterate
for (const auto& [key, value] : person) {
    std::cout << key << ": " << value << "\\n";
}

// unordered_map (hash map, O(1) average)
std::unordered_map<std::string, int> scores;
scores["math"] = 95;
scores["science"] = 87;`,
      notes: "Use unordered_map for O(1) lookup, map when you need sorted keys.",
    },
    {
      language: "csharp",
      code: `// Dictionary
var person = new Dictionary<string, object>
{
    ["name"] = "Alice",
    ["age"] = 25,
    ["active"] = true
};

// Access
person["name"];                      // "Alice"
person.GetValueOrDefault("email");   // null
person.ContainsKey("name");          // true

// Modify
person["age"] = 26;
person["email"] = "alice@example.com";
person.Remove("active");

// Iterate
foreach (var (key, value) in person)
{
    Console.WriteLine($"{key}: {value}");
}

// LINQ
var keys = person.Keys.Where(k => k.Length > 3);

// ConcurrentDictionary (thread-safe)
var concurrent = new ConcurrentDictionary<string, int>();`,
      notes: "C# Dictionary<K,V> is strongly typed. Use ConcurrentDictionary for thread safety.",
    },
    {
      language: "kotlin",
      code: `// Map (immutable)
val person = mapOf(
    "name" to "Alice",
    "age" to 25,
    "active" to true
)

// Mutable map
val mutable = mutableMapOf<String, Any>()
mutable["name"] = "Alice"
mutable["age"] = 25

// Access
person["name"]         // "Alice"
person.getOrDefault("email", "n/a")
person.containsKey("name") // true

// Modify (mutable only)
mutable["age"] = 26
mutable.remove("active")

// Iterate
for ((key, value) in person) {
    println("$key: $value")
}

// Transform
person.map { (k, v) -> "$k=$v" }
person.filter { (_, v) -> v is String }
person.keys
person.values`,
      notes: "Kotlin maps are immutable by default. Use mutableMapOf() when you need to add/remove.",
    },
    {
      language: "swift",
      code: `// Dictionary
var person: [String: Any] = [
    "name": "Alice",
    "age": 25,
    "active": true
]

// Access (returns Optional!)
person["name"]           // Optional("Alice")
person["email", default: "n/a"]

// Modify
person["age"] = 26
person["email"] = "alice@example.com"
person.removeValue(forKey: "active")

// Check
person.keys.contains("name")  // true

// Iterate
for (key, value) in person {
    print("\\(key): \\(value)")
}

// Typed dictionary
var scores: [String: Int] = [
    "math": 95,
    "science": 87
]

// Transform
scores.mapValues { $0 + 5 }
scores.filter { $0.value > 90 }`,
      notes: "Swift dictionaries return Optionals for access. Use default values for safe access.",
    },
    {
      language: "solidity",
      code: `// Mappings (key => value)
mapping(address => uint256) public balances;
mapping(address => mapping(address => bool)) public approvals;

// Set value
function deposit() public payable {
    balances[msg.sender] += msg.value;
}

// Read value
function balanceOf(address user) public view returns (uint256) {
    return balances[user]; // returns 0 if not set
}

// Check existence (not directly possible for mappings)
// Use a separate mapping:
mapping(address => bool) public hasDeposited;

// Can't iterate mappings (no .keys()!)
// Store keys separately if needed
address[] public depositors;`,
      notes: "Solidity mappings can't be iterated or get their size. Store keys in a separate array if needed.",
    },
    {
      language: "bash",
      code: `# Associative arrays (Bash 4+)
declare -A person
person[name]="Alice"
person[age]=25
person[active]=true

# Access
echo \${person[name]}    # Alice
echo \${person[email]:-n/a}  # default value

# Modify
person[age]=26
person[email]="alice@example.com"
unset person[active]

# Check key
[[ -v person[name] ]] && echo "exists"

# All keys
echo \${!person[@]}      # name age email

# All values
echo \${person[@]}

# Iterate
for key in "\${!person[@]}"; do
    echo "$key: \${person[$key]}"
done

# Length
echo \${#person[@]}`,
      notes: "Bash associative arrays require declare -A. Use -v to check if a key exists.",
    },
  ],
  relatedConcepts: ["arrays-lists", "collection-operations"],
};
