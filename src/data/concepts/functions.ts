import { Concept } from "../types";

export const functions: Concept = {
  slug: "functions",
  title: "Functions",
  category: "functions",
  description: "Functions are reusable blocks of code that perform a specific task. They take inputs (parameters), do something, and optionally return an output. Functions are the primary way to organize and modularize code.",
  difficulty: "beginner",
  mentalModel: "A function is like a kitchen appliance. You put ingredients in (arguments), it does its job (function body), and gives you food back (return value). You can use the same appliance many times without rebuilding it.",
  commonMistakes: [
    "Forgetting to return a value — the function returns undefined/null by default",
    "Confusing parameters (definition) with arguments (call site)",
    "Not handling edge cases (empty input, null, negative numbers)",
    "Creating functions that do too many things — keep them focused on one task",
    "In JavaScript, forgetting that function declarations are hoisted but expressions are not",
    "In Python, using mutable default arguments (def f(x=[]) — the list is shared!)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Function declaration (hoisted)
function greet(name) {
  return \`Hello, \${name}!\`;
}

// Function expression
const add = function(a, b) {
  return a + b;
};

// Arrow function (preferred in modern JS)
const multiply = (a, b) => a * b;

// Default parameters
function createUser(name, role = "user") {
  return { name, role };
}

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

// Destructured parameters
function printUser({ name, age }) {
  console.log(\`\${name}, age \${age}\`);
}

// Higher-order function (takes/returns functions)
function repeat(n, fn) {
  for (let i = 0; i < n; i++) fn(i);
}`,
      notes: "Arrow functions don't have their own 'this'. Use function declarations for methods, arrows for callbacks.",
    },
    {
      language: "typescript",
      code: `// Typed function
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

// Arrow function with types
const add = (a: number, b: number): number => a + b;

// Optional parameters
function createUser(name: string, role?: string) {
  return { name, role: role ?? "user" };
}

// Function type
type MathFn = (a: number, b: number) => number;
const subtract: MathFn = (a, b) => a - b;

// Generic function
function first<T>(items: T[]): T | undefined {
  return items[0];
}
first([1, 2, 3]);    // number
first(["a", "b"]);   // string

// Overloads
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  return typeof value === "string" ? value : value.toFixed(2);
}`,
      notes: "TypeScript adds parameter types, return types, generics, and overloads to functions.",
    },
    {
      language: "python",
      code: `# Basic function
def greet(name):
    return f"Hello, {name}!"

# Default parameters
def create_user(name, role="user"):
    return {"name": name, "role": role}

# *args and **kwargs
def sum_all(*args):
    return sum(args)

def print_config(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}={value}")

# Type hints (Python 3.5+)
def add(a: int, b: int) -> int:
    return a + b

# Lambda (anonymous function)
double = lambda x: x * 2

# Higher-order functions
def apply(func, value):
    return func(value)

# Docstrings
def calculate_area(radius: float) -> float:
    """Calculate the area of a circle."""
    import math
    return math.pi * radius ** 2`,
      notes: "Python functions are first-class objects. Use type hints for clarity. Avoid mutable default args.",
    },
    {
      language: "java",
      code: `// Method (Java uses classes)
public static int add(int a, int b) {
    return a + b;
}

// Overloading (same name, different parameters)
public static int add(int a, int b, int c) {
    return a + b + c;
}

// Default values — not supported, use overloading instead
public static User createUser(String name) {
    return createUser(name, "user");
}
public static User createUser(String name, String role) {
    return new User(name, role);
}

// Varargs
public static int sum(int... numbers) {
    return Arrays.stream(numbers).sum();
}

// Generic method
public static <T> T first(List<T> items) {
    return items.get(0);
}

// Lambda (Java 8+)
Function<Integer, Integer> doubleIt = x -> x * 2;
list.stream().map(x -> x * 2).collect(Collectors.toList());`,
      notes: "Java methods belong to classes. Use overloading for default values. Lambdas for functional style.",
    },
    {
      language: "go",
      code: `// Basic function
func greet(name string) string {
    return "Hello, " + name + "!"
}

// Multiple return values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

// Named return values
func split(sum int) (x, y int) {
    x = sum * 4 / 9
    y = sum - x
    return // naked return
}

// Variadic
func sum(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}

// Functions as values
add := func(a, b int) int { return a + b }

// No default parameters — use functional options or variadic`,
      notes: "Go supports multiple return values — commonly used for (result, error) pattern.",
    },
    {
      language: "rust",
      code: `// Basic function
fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

// No return value (unit type)
fn print_hello() {
    println!("hello");
}

// Multiple parameters
fn add(a: i32, b: i32) -> i32 {
    a + b // no semicolon = return value
}

// Generic function
fn first<T>(items: &[T]) -> Option<&T> {
    items.first()
}

// Closures (Rust's lambdas)
let double = |x: i32| x * 2;
let add = |a, b| a + b;

// Higher-order functions
fn apply<F>(f: F, x: i32) -> i32
where F: Fn(i32) -> i32
{
    f(x)
}

// Result for error handling
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 { Err("division by zero".into()) }
    else { Ok(a / b) }
}`,
      notes: "Rust functions use -> for return types. Last expression without semicolon is the return value.",
    },
    {
      language: "ruby",
      code: `# Basic method
def greet(name)
  "Hello, #{name}!"
end

# Default parameters
def create_user(name, role = "user")
  { name: name, role: role }
end

# Keyword arguments
def print_user(name:, age:)
  puts "#{name}, age #{age}"
end
print_user(name: "Alice", age: 25)

# Splats (variadic)
def sum(*numbers)
  numbers.reduce(0, :+)
end

# Block (Ruby's closure)
def with_logging
  puts "Before"
  yield
  puts "After"
end
with_logging { puts "Doing work" }

# Lambda
double = ->(x) { x * 2 }
double.call(5) # 10`,
      notes: "Ruby methods implicitly return the last expression. Use keyword arguments for clarity.",
    },
    {
      language: "php",
      code: `<?php
// Basic function
function greet(string $name): string {
    return "Hello, $name!";
}

// Default parameters
function createUser(string $name, string $role = "user"): array {
    return ["name" => $name, "role" => $role];
}

// Variadic
function sum(int ...$numbers): int {
    return array_sum($numbers);
}

// Nullable and union types
function find(?int $id): string|null {
    return $id ? "found" : null;
}

// Arrow function (PHP 7.4+)
$double = fn($x) => $x * 2;

// Anonymous function (full closure)
$greet = function(string $name) use ($prefix) {
    return "$prefix, $name!";
};

// First-class functions
$numbers = [1, 2, 3];
$doubled = array_map(fn($n) => $n * 2, $numbers);`,
      notes: "PHP has typed parameters and return types. Arrow functions auto-capture outer scope.",
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Basic function
int add(int a, int b) {
    return a + b;
}

// No return value
void greet(const char *name) {
    printf("Hello, %s!\\n", name);
}

// No default parameters — use macros or overloading workaround
// Variadic
#include <stdarg.h>
int sum(int count, ...) {
    va_list args;
    va_start(args, count);
    int total = 0;
    for (int i = 0; i < count; i++) {
        total += va_arg(args, int);
    }
    va_end(args);
    return total;
}

// Function pointers
typedef int (*MathFn)(int, int);
int apply(MathFn fn, int a, int b) {
    return fn(a, b);
}
apply(add, 3, 4); // 7

// Static functions (file-local)
static int helper(int x) {
    return x * 2;
}`,
      notes: "C functions can't be overloaded. Use function pointers for callbacks. static limits scope to file.",
    },
    {
      language: "cpp",
      code: `// Basic function
int add(int a, int b) {
    return a + b;
}

// Default parameters
void greet(std::string name, std::string prefix = "Hello") {
    std::cout << prefix << ", " << name << "!" << std::endl;
}

// Overloading
int multiply(int a, int b) { return a * b; }
double multiply(double a, double b) { return a * b; }

// Templates (generics)
template<typename T>
T maximum(T a, T b) {
    return a > b ? a : b;
}

// Lambda (C++11)
auto add = [](int a, int b) { return a + b; };
auto capture = [x](int y) { return x + y; };

// constexpr function (compile-time)
constexpr int factorial(int n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}`,
      notes: "C++ supports overloading, default parameters, templates, and lambdas.",
    },
    {
      language: "csharp",
      code: `// Basic method
int Add(int a, int b) => a + b;

// Default parameters
void Greet(string name, string prefix = "Hello") {
    Console.WriteLine($"{prefix}, {name}!");
}

// Params (variadic)
int Sum(params int[] numbers) => numbers.Sum();

// Generic method
T First<T>(List<T> items) => items[0];

// Lambda
Func<int, int> doubleIt = x => x * 2;

// Local function
int Fibonacci(int n) {
    if (n <= 1) return n;
    return Fibonacci(n - 1) + Fibonacci(n - 2);
}

// Extension method (adds method to existing type)
static class StringExtensions {
    public static bool IsEmail(this string s) =>
        s.Contains("@") && s.Contains(".");
}
// Usage: "test@email.com".IsEmail()`,
      notes: "C# supports default parameters, generics, lambdas, and extension methods.",
    },
    {
      language: "kotlin",
      code: `// Basic function
fun greet(name: String): String {
    return "Hello, $name!"
}

// Single-expression function
fun add(a: Int, b: Int) = a + b

// Default parameters
fun createUser(name: String, role: String = "user") =
    mapOf("name" to name, "role" to role)

// Named arguments
printUser(name = "Alice", age = 25)

// Varargs
fun sum(vararg numbers: Int) = numbers.sum()

// Lambda
val double = { x: Int -> x * 2 }

// Higher-order functions
fun apply(f: (Int) -> Int, x: Int) = f(x)
apply(double, 5) // 10

// Extension function
fun String.isEmail() = contains("@") && contains(".")`,
      notes: "Kotlin supports default and named arguments, extension functions, and concise lambdas.",
    },
    {
      language: "swift",
      code: `// Basic function
func greet(name: String) -> String {
    return "Hello, \\(name)!"
}

// Default parameters
func createUser(_ name: String, role: String = "user") -> [String: String] {
    return ["name": name, "role": role]
}

// Argument labels
func move(from source: String, to dest: String) {
    print("\\(source) -> \\(dest)")
}
move(from: "A", to: "B")

// Variadic
func sum(_ numbers: Int...) -> Int {
    numbers.reduce(0, +)
}

// Closure
let double = { (x: Int) -> Int in x * 2 }

// Trailing closure
let mapped = [1, 2, 3].map { $0 * 2 }

// Higher-order
func apply(_ f: (Int) -> Int, to x: Int) -> Int {
    return f(x)
}`,
      notes: "Swift functions have argument labels (external and internal names). Trailing closures are idiomatic.",
    },
    {
      language: "solidity",
      code: `// Basic function
function add(uint a, uint b) public pure returns (uint) {
    return a + b;
}

// Visibility modifiers
function internalHelper() private pure returns (uint) {
    return 42;
}
function externalOnly() external view returns (uint) {
    return address(this).balance;
}

// No default parameters — use if/else
function createUser(string memory name) public returns (address) {
    return _createUserWithName(name, "user");
}

// Modifiers (reusable validation)
modifier onlyOwner() {
    require(msg.sender == owner, "Not owner");
    _;
}

function withdraw() public onlyOwner {
    payable(msg.sender).transfer(address(this).balance);
}`,
      notes: "Solidity functions have visibility (public/private/internal/external) and state mutability (pure/view).",
    },
    {
      language: "bash",
      code: `# Basic function
greet() {
    echo "Hello, $1!"   # $1 is first argument
}

# With return value (via echo + command substitution)
add() {
    echo $(( $1 + $2 ))
}
result=$(add 3 4)  # 7

# Local variables
process() {
    local temp="temporary"
    echo $temp
}

# Default value
create_user() {
    local name="$1"
    local role="\${2:-user}"  # default to "user"
    echo "$name ($role)"
}

# Multiple "return values" via global variables
divide() {
    DIV_RESULT=$(( $1 / $2 ))
    DIV_REMAINDER=$(( $1 % $2 ))
}
divide 10 3
echo "$DIV_RESULT remainder $DIV_REMAINDER"

# Function check
declare -f greet > /dev/null && echo "exists"`,
      notes: "Bash functions use $1, $2 for args. Return via echo + command substitution. Use local for variables.",
    },
  ],
  relatedConcepts: ["return-values", "class-object-basics"],
};
