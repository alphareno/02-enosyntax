import { Concept } from "../types";

export const variables: Concept = {
  slug: "variables",
  title: "Variables",
  category: "fundamentals",
  description: "Variables are named containers that store data values. They are the most fundamental building block in any program — every piece of data your code works with lives in a variable.",
  difficulty: "beginner",
  mentalModel: "Think of a variable as a labeled box. The label is the variable name, and the box holds whatever value you put inside. You can change what's in the box (reassign), look at it (read), or use it in calculations. Some boxes are sealed (const/immutable), some are open (let/mutable).",
  commonMistakes: [
    "Using a variable before declaring it — most languages require declaration first",
    "Confusing assignment (=) with comparison (== or ===) in languages like C, Java, JavaScript",
    "Mutating a const/final/readonly variable and wondering why it errors",
    "Shadowing a variable name in an inner scope, accidentally hiding the outer one",
    "Forgetting that some languages (Python, JavaScript) are dynamically typed — the type can change",
    "In statically typed languages, forgetting to initialize a variable before use",
  ],
  examples: [
    {
      language: "javascript",
      code: `// let — mutable, block-scoped
let age = 25;
age = 26; // OK

// const — cannot be reassigned
const name = "Alice";
// name = "Bob"; // TypeError!

// var — function-scoped (avoid in modern JS)
var legacy = "don't use me";

// Type is inferred, not declared
let count = 0;       // number
let active = true;   // boolean
let items = [1, 2];  // array`,
      notes: "Always prefer const, use let when reassignment is needed, avoid var entirely.",
    },
    {
      language: "typescript",
      code: `// Explicit type annotation
let age: number = 25;
let name: string = "Alice";
let active: boolean = true;

// Type inference (TypeScript figures it out)
let count = 0;        // inferred as number
let items = [1, 2];   // inferred as number[]

// const assertions
const PI = 3.14159;   // type is literal 3.14159

// Union types
let value: string | number = "hello";
value = 42; // OK`,
      notes: "TypeScript adds compile-time types. Use type annotations when the type isn't obvious from context.",
    },
    {
      language: "python",
      code: `# Python uses dynamic typing — no type declarations needed
age = 25
name = "Alice"
active = True

# Type hints (optional, for documentation)
count: int = 0
items: list[int] = [1, 2]

# Reassignment changes type freely
x = 10
x = "now I'm a string"  # Valid but confusing

# Constants by convention (SCREAMING_SNAKE_CASE)
MAX_RETRIES = 3`,
      notes: "Python variables are just names pointing to objects. The name has no type — the object does.",
    },
    {
      language: "java",
      code: `// Java is statically typed — must declare type
int age = 25;
String name = "Alice";
boolean active = true;
double price = 9.99;

// Cannot change type
// age = "hello"; // Compile error!

// final — immutable reference
final int MAX_SIZE = 100;
// MAX_SIZE = 200; // Compile error!

// var — type inference (Java 10+)
var count = 0;     // inferred as int
var items = List.of(1, 2, 3);`,
      notes: "Java requires explicit types (or var). Variables must be initialized before use in most cases.",
    },
    {
      language: "go",
      code: `// Short declaration (most common inside functions)
age := 25
name := "Alice"
active := true

// Explicit type
var count int = 0
var items []int

// Multiple declaration
x, y := 10, 20

// Constants
const Pi = 3.14159
const MaxRetries = 3

// Go requires all declared variables to be used
// unused := 42 // Compile error!`,
      notes: "Go is strict: unused variables cause compile errors. Use := inside functions, var at package level.",
    },
    {
      language: "rust",
      code: `// Immutable by default
let age = 25;
let name = "Alice";

// Mutable with mut keyword
let mut count = 0;
count += 1; // OK

// Explicit type annotation
let active: bool = true;
let items: Vec<i32> = vec![1, 2, 3];

// Constants (must have type, compile-time value)
const MAX_SIZE: u32 = 100;

// Shadowing — re-declare with same name
let x = 5;
let x = x + 1; // x is now 6
let x = "hello"; // x is now &str`,
      notes: "Rust's immutability-by-default catches bugs early. Use mut only when mutation is truly needed.",
    },
    {
      language: "ruby",
      code: `# Local variables (lowercase, snake_case)
age = 25
name = "Alice"
active = true

# Constants (uppercase start)
MAX_SIZE = 100
PI = 3.14159

# Ruby is dynamically typed
x = 10
x = "now a string" # Fine

# Multiple assignment
a, b, c = 1, 2, 3

# Nil is Ruby's null/undefined
maybe = nil`,
      notes: "Ruby variables are references to objects. No type declarations needed — just assign and go.",
    },
    {
      language: "php",
      code: `<?php
// Variables start with $
$age = 25;
$name = "Alice";
$active = true;

// PHP is loosely typed — types change freely
$x = 10;
$x = "now a string";

// Constants
define("MAX_SIZE", 100);
const PI = 3.14159;

// Typed properties (PHP 7.4+)
class User {
    public string $name;
    public int $age;
    public bool $active = true;
}`,
      notes: "All PHP variables start with $. Constants don't have $ and can't change once defined.",
    },
    {
      language: "c",
      code: `// C requires explicit type declaration
int age = 25;
char name[] = "Alice";
int active = 1; // No boolean in standard C

// Must declare before use
double price = 9.99;
float temperature = 98.6f;

// Constants
#define MAX_SIZE 100    // Preprocessor macro
const int LIMIT = 50;  // const qualifier

// Multiple declarations of same type
int x, y, z;
int a = 1, b = 2, c = 3;`,
      notes: "C requires explicit types and manual memory management. Variables are uninitialized by default — always initialize!",
    },
    {
      language: "cpp",
      code: `// Same as C, plus modern additions
int age = 25;
std::string name = "Alice";
bool active = true;

// auto — type deduction (C++11)
auto count = 0;       // int
auto items = {1, 2}; // initializer_list<int>

// constexpr — compile-time constant (C++11)
constexpr int MAX_SIZE = 100;

// const — runtime immutable
const double PI = 3.14159;

// References — aliases for existing variables
int original = 42;
int& ref = original;`,
      notes: "C++ has C's type system plus auto, constexpr, references, and string types.",
    },
    {
      language: "csharp",
      code: `// Explicit types
int age = 25;
string name = "Alice";
bool active = true;
double price = 9.99;

// var — implicit typing (compiler infers)
var count = 0;       // int
var items = new[] {1, 2, 3};

// const — compile-time constant
const int MaxSize = 100;

// readonly — set once, can be runtime
class Config {
    public readonly string Env;
    public Config(string env) { Env = env; }
}`,
      notes: "C# is strongly typed. Use var when the type is obvious from the right side.",
    },
    {
      language: "kotlin",
      code: `// val — immutable (read-only), preferred
val name = "Alice"
val age: Int = 25

// var — mutable
var count = 0
count += 1

// Type inference works for both
val active = true   // Boolean
val items = listOf(1, 2, 3) // List<Int>

// Late initialization
class User {
    lateinit var name: String
    val id: Int by lazy { generateId() }
}`,
      notes: "Kotlin defaults to immutable (val). Only use var when you genuinely need to reassign.",
    },
    {
      language: "swift",
      code: `// let — constant (immutable), preferred
let name = "Alice"
let age: Int = 25

// var — mutable
var count = 0
count += 1

// Type inference
let active = true       // Bool
let items = [1, 2, 3]   // [Int]

// Type annotation when needed
let score: Double = 98.5

// Optionals — may or may not have a value
var middleName: String? = nil
middleName = "Marie"`,
      notes: "Swift favors let (immutable). Only use var when mutation is needed. Optionals handle absence safely.",
    },
    {
      language: "solidity",
      code: `// State variables (stored on blockchain)
uint256 public age = 25;
string public name = "Alice";
bool public active = true;

// Constants (no storage cost)
uint256 constant MAX_SUPPLY = 1000000;
address constant ZERO_ADDRESS = address(0);

// Immutable (set once in constructor)
address public immutable owner;

// Local variables (in functions)
function getDouble(uint x) public pure returns (uint) {
    uint result = x * 2;
    return result;
}`,
      notes: "Solidity variables cost gas to store on-chain. Use constant/immutable to save gas.",
    },
    {
      language: "bash",
      code: `# Variables — no spaces around =
name="Alice"
age=25
active=true

# Use $ to reference
echo "Hello, $name"
echo "Age: $age"

# Read user input
read -p "Enter name: " input_name

# Environment variables
export PATH="$PATH:/usr/local/bin"
echo $HOME

# Local variables in functions
my_func() {
    local temp="only visible here"
    echo $temp
}`,
      notes: "Bash variables are strings by default. No spaces around = in assignment. Use ${} to disambiguate.",
    },
  ],
  relatedConcepts: ["primitive-data-types", "string-formatting"],
};
