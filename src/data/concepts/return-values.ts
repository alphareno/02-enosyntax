import { Concept } from "../types";

export const returnValues: Concept = {
  slug: "return-values",
  title: "Return Values",
  category: "functions",
  description: "Return values are how functions send results back to the caller. Understanding how to return data — single values, multiple values, or complex objects — is essential for writing composable, testable code.",
  difficulty: "beginner",
  mentalModel: "A return value is the function's answer to a question. You ask 'what is 2+2?' (call the function), and it answers '4' (returns the value). Without a return, the function does work but gives you nothing back — like asking a question and getting silence.",
  commonMistakes: [
    "Forgetting to return a value — the function silently returns undefined/null",
    "Returning early inside a loop but not handling the case where nothing matches",
    "In Python, forgetting that functions without return return None",
    "In Go, ignoring the error return value from (result, error) functions",
    "In Rust, confusing expressions (no semicolon = return) with statements (semicolon = no return)",
    "Returning mutable references to internal state (breaks encapsulation)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Single return value
function add(a, b) {
  return a + b;
}

// Implicit return (arrow functions)
const multiply = (a, b) => a * b;

// Return object
function createUser(name, age) {
  return { name, age, active: true };
}

// Early return (guard clause)
function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

// Returning undefined (no return statement)
function log(message) {
  console.log(message);
  // implicitly returns undefined
}

// Returning functions (closures)
function multiplier(factor) {
  return (number) => number * factor;
}
const double = multiplier(2);
double(5); // 10`,
      notes: "JS functions always return something. No return = undefined. Arrow functions have implicit return for single expressions.",
    },
    {
      language: "typescript",
      code: `// Typed return
function add(a: number, b: number): number {
  return a + b;
}

// Return type inference
const multiply = (a: number, b: number) => a * b; // inferred number

// Returning union types
function find(id: number): string | null {
  return id > 0 ? "found" : null;
}

// Returning promises
async function fetchUser(id: number): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  return res.json();
}

// Never return type (throws)
function throwError(msg: string): never {
  throw new Error(msg);
}

// Generic return
function first<T>(items: T[]): T | undefined {
  return items[0];
}`,
      notes: "TypeScript lets you annotate return types explicitly or let the compiler infer them.",
    },
    {
      language: "python",
      code: `# Single return
def add(a, b):
    return a + b

# No return (returns None)
def log(message):
    print(message)
    # implicitly returns None

# Multiple return values (tuple unpacking)
def get_user():
    return "Alice", 25   # returns a tuple

name, age = get_user()   # unpack

# Early return
def divide(a, b):
    if b == 0:
        return None
    return a / b

# Return dict
def create_user(name, age):
    return {"name": name, "age": age, "active": True}

# Generator (lazy return)
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b`,
      notes: "Python functions return None by default. Use tuple unpacking for multiple return values.",
    },
    {
      language: "java",
      code: `// Single return
int add(int a, int b) {
    return a + b;
}

// void — no return
void log(String message) {
    System.out.println(message);
}

// Return object
User createUser(String name) {
    return new User(name, "user");
}

// Return Optional (null-safe)
Optional<String> find(int id) {
    return id > 0 ? Optional.of("found") : Optional.empty();
}

// Return collection
List<String> getNames() {
    return List.of("Alice", "Bob");
}

// Return Stream (lazy)
Stream<Integer> fibonacci() {
    return Stream.iterate(new int[]{0, 1},
        arr -> new int[]{arr[1], arr[0] + arr[1]})
        .map(arr -> arr[0]);
}`,
      notes: "Java methods have declared return types. Use Optional for nullable returns.",
    },
    {
      language: "go",
      code: `// Single return
func add(a, b int) int {
    return a + b
}

// Multiple return values (Go idiom)
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

// Named return values
func rectangle(w, h float64) (area, perimeter float64) {
    area = w * h
    perimeter = 2 * (w + h)
    return // naked return
}

// No return value
func log(msg string) {
    fmt.Println(msg)
}

// Returning functions
func multiplier(factor int) func(int) int {
    return func(x int) int {
        return x * factor
    }
}`,
      notes: "Go's multiple return values are the standard error-handling pattern: (result, error).",
    },
    {
      language: "rust",
      code: `// Explicit return type
fn add(a: i32, b: i32) -> i32 {
    a + b  // no semicolon = return value
}

// Unit type (no meaningful return)
fn log(msg: &str) {
    println!("{}", msg);
    // returns () implicitly
}

// Result type (error handling)
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 { Err("division by zero".into()) }
    else { Ok(a / b) }
}

// Option type (nullable)
fn find(id: i32) -> Option<String> {
    if id > 0 { Some("found".into()) }
    else { None }
}

// Returning closures (use impl Fn)
fn multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    move |x| x * factor
}

// Early return with ?
fn process(path: &str) -> Result<String, std::io::Error> {
    let content = std::fs::read_to_string(path)?; // ? returns early on error
    Ok(content.trim().to_string())
}`,
      notes: "Rust uses Result<T, E> and Option<T> instead of null/exceptions. ? operator propagates errors.",
    },
    {
      language: "ruby",
      code: `# Implicit return (last expression)
def add(a, b)
  a + b
end

# Explicit return
def divide(a, b)
  return nil if b == 0
  a.to_f / b
end

# No return (returns nil)
def log(message)
  puts message
end

# Multiple return values (array unpacking)
def get_user
  ["Alice", 25]
end
name, age = get_user

# Return hash
def create_user(name, age)
  { name: name, age: age, active: true }
end

# Return lambda
def multiplier(factor)
  ->(x) { x * factor }
end`,
      notes: "Ruby implicitly returns the last expression. Use explicit return for early exit.",
    },
    {
      language: "php",
      code: `<?php
// Typed return
function add(int $a, int $b): int {
    return $a + $b;
}

// No return (returns null)
function log(string $message): void {
    echo $message;
}

// Nullable return
function find(int $id): ?string {
    return $id > 0 ? "found" : null;
}

// Union return (PHP 8.0+)
function process(mixed $input): string|int {
    return is_string($input) ? $input : $input * 2;
}

// Return array
function createUser(string $name): array {
    return ["name" => $name, "active" => true];
}

// Return closure
function multiplier(int $factor): Closure {
    return fn(int $x) => $x * $factor;
}`,
      notes: "PHP has typed returns including nullable (?), void, and union types.",
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Single return
int add(int a, int b) {
    return a + b;
}

// void — no return
void log(const char *msg) {
    printf("%s\\n", msg);
}

// Return via pointer (for multiple values)
void get_user(char **name, int *age) {
    *name = "Alice";
    *age = 25;
}

// Return struct
typedef struct { int x; int y; } Point;
Point make_point(int x, int y) {
    Point p = {x, y};
    return p;
}

// Return NULL for error
char *find(int id) {
    if (id > 0) return "found";
    return NULL;
}`,
      notes: "C returns one value. For multiple returns, use pointers or structs.",
    },
    {
      language: "cpp",
      code: `// Single return
int add(int a, int b) { return a + b; }

// Return by reference
int& get_element(std::vector<int>& v, int i) {
    return v[i];
}

// Return multiple (structured bindings, C++17)
std::pair<int, int> divide(int a, int b) {
    return {a / b, a % b};
}
auto [quotient, remainder] = divide(10, 3);

// Return optional (C++17)
std::optional<int> safe_divide(int a, int b) {
    if (b == 0) return std::nullopt;
    return a / b;
}

// Return unique_ptr (transfer ownership)
std::unique_ptr<Widget> create_widget() {
    return std::make_unique<Widget>();
}`,
      notes: "C++ can return references, pairs/tuples, optionals, and smart pointers.",
    },
    {
      language: "csharp",
      code: `// Typed return
int Add(int a, int b) => a + b;

// void
void Log(string msg) => Console.WriteLine(msg);

// Nullable return
string? Find(int id) => id > 0 ? "found" : null;

// Tuple return
(int quotient, int remainder) Divide(int a, int b) =>
    (a / b, a % b);

// Task (async)
async Task<User> GetUserAsync(int id) {
    var response = await _client.GetAsync($"/users/{id}");
    return await response.Content.ReadFromJsonAsync<User>();
}

// IEnumerable (lazy)
IEnumerable<int> Fibonacci() {
    int a = 0, b = 1;
    while (true) {
        yield return a;
        (a, b) = (b, a + b);
    }
}`,
      notes: "C# supports nullable returns, tuples, async Task, and yield for generators.",
    },
    {
      language: "kotlin",
      code: `// Explicit return type
fun add(a: Int, b: Int): Int {
    return a + b
}

// Expression body (implicit return)
fun multiply(a: Int, b: Int) = a * b

// Nullable return
fun find(id: Int): String? {
    return if (id > 0) "found" else null
}

// Unit (void equivalent)
fun log(msg: String): Unit {
    println(msg)
}

// Return pair/triple
fun divide(a: Int, b: Int): Pair<Int, Int> {
    return Pair(a / b, a % b)
}
val (q, r) = divide(10, 3)

// Sequence (lazy)
fun fibonacci(): Sequence<Int> = sequence {
    var (a, b) = 0 to 1
    while (true) {
        yield(a)
        val next = a + b
        a = b
        b = next
    }
}`,
      notes: "Kotlin uses = for expression bodies. Pair/Triple for multiple returns. sequence { } for lazy.",
    },
    {
      language: "swift",
      code: `// Typed return
func add(_ a: Int, _ b: Int) -> Int {
    return a + b
}

// Implicit return (single expression)
func multiply(_ a: Int, _ b: Int) -> Int { a * b }

// Optional return
func find(_ id: Int) -> String? {
    return id > 0 ? "found" : nil
}

// Tuple return
func divide(_ a: Int, _ b: Int) -> (quotient: Int, remainder: Int) {
    return (a / b, a % b)
}
let (q, r) = divide(10, 3)

// No return
func log(_ msg: String) {
    print(msg)
}

// Result type
func process(_ input: String) -> Result<String, Error> {
    guard !input.isEmpty else {
        return .failure(ValidationError.empty)
    }
    return .success(input.uppercased())
}`,
      notes: "Swift uses -> for return types. Optionals (?), tuples, and Result for different patterns.",
    },
    {
      language: "solidity",
      code: `// Single return
function add(uint a, uint b) public pure returns (uint) {
    return a + b;
}

// Multiple returns
function getUser() public view returns (string memory, uint) {
    return ("Alice", 25);
}
(string memory name, uint age) = getUser();

// No return
function emitEvent() public {
    emit SomethingHappened(msg.sender);
}

// Return array
function getNumbers() public pure returns (uint[] memory) {
    return new uint[](3);
}`,
      notes: "Solidity supports single and multiple returns. Use memory for reference types.",
    },
    {
      language: "bash",
      code: `# Return via echo + command substitution
add() {
    echo $(( $1 + $2 ))
}
result=$(add 3 4)

# Exit code (0=success, nonzero=error)
is_even() {
    (( $1 % 2 == 0 ))
}
if is_even 4; then echo "even"; fi

# Return string
greet() {
    echo "Hello, $1!"
}
msg=$(greet "Alice")

# Multiple values via global vars
get_user() {
    USER_NAME="Alice"
    USER_AGE=25
}
get_user
echo "$USER_NAME is $USER_AGE"

# Return array via newline-separated string
get_fruits() {
    echo "apple"
    echo "banana"
    echo "cherry"
}
mapfile -t fruits <<< "$(get_fruits)"
echo \${fruits[1]} # banana`,
      notes: "Bash functions return via echo (captured with $()) or exit codes (0=success).",
    },
  ],
  relatedConcepts: ["functions", "exceptions-error-handling"],
};
