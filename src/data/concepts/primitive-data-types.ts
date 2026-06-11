import { Concept } from "../types";

export const primitiveDataTypes: Concept = {
  slug: "primitive-data-types",
  title: "Primitive Data Types",
  category: "fundamentals",
  description: "Primitive data types are the basic building blocks every language uses to represent simple values: integers, floating-point numbers, characters, booleans, and sometimes special types like null or undefined.",
  difficulty: "beginner",
  mentalModel: "Primitives are the atoms of programming. Just like the physical world has elements (hydrogen, oxygen), programming has primitives (numbers, text, true/false). Everything complex — arrays, objects, files — is built from these basics.",
  commonMistakes: [
    "Confusing integer and floating-point division (5/2 = 2 in many languages, 2.5 in Python/JS)",
    "Using floating-point for money — always use decimal/currency types or integer cents",
    "Assuming a character is a single-byte value — Unicode means multi-byte characters exist",
    "Confusing null/nil/undefined across languages — they have different semantics",
    "Integer overflow — most languages silently wrap around at the boundary",
    "String encoding issues — always assume UTF-8 unless proven otherwise",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Numbers (all floating-point in JS, no separate int type)
let integer = 42;
let float = 3.14;
let negative = -7;
let hex = 0xFF;         // 255
let billion = 1_000_000_000; // numeric separator

// BigInt for truly large integers
let huge = 9007199254740991n;

// Strings
let single = 'hello';
let double = "hello";
let template = \`Hello, \${name}!\`; // template literal

// Boolean
let active = true;
let inactive = false;

// Special types
let nothing = null;       // intentional absence
let undef = undefined;    // uninitialized

// typeof operator
typeof 42;         // "number"
typeof "hi";       // "string"
typeof true;       // "boolean"
typeof null;       // "object" (historical bug!)
typeof undefined;  // "undefined"`,
      notes: "JavaScript has only one number type (64-bit float). BigInt handles integers larger than 2^53.",
    },
    {
      language: "typescript",
      code: `// Same primitives as JS, with type annotations
let age: number = 25;
let name: string = "Alice";
let active: boolean = true;

// Literal types (exact values)
let direction: "north" | "south" | "east" | "west";
direction = "north";

// Union with null/undefined
let maybe: string | null = null;
let optional: string | undefined;

// Type guards narrow types
function process(val: string | number) {
  if (typeof val === "string") {
    console.log(val.toUpperCase()); // string context
  } else {
    console.log(val.toFixed(2));    // number context
  }
}`,
      notes: "TypeScript adds compile-time type checking. The runtime types are identical to JavaScript.",
    },
    {
      language: "python",
      code: `# int — arbitrary precision (no overflow!)
big = 10 ** 100  # works fine

# float — 64-bit IEEE 754
pi = 3.14159
small = 1.5e-10  # scientific notation

# str — Unicode text
name = "Alice"
multiline = """This
spans multiple
lines"""
fstring = f"Hello, {name}!"  # f-string formatting

# bool
active = True   # Note: capital T
inactive = False

# None — Python's null
value = None

# type() to check
type(42)      # <class 'int'>
type("hi")    # <class 'str'>
type(True)    # <class 'bool'>
type(None)    # <class 'NoneType'>`,
      notes: "Python integers have no size limit. Strings are always Unicode. None is a singleton object.",
    },
    {
      language: "java",
      code: `// Primitive types (8 total)
byte   b = 127;           // 8-bit signed
short  s = 32767;         // 16-bit signed
int    i = 2_147_483_647;  // 32-bit signed
long   l = 9_223_372_036_854_775_807L; // 64-bit signed

float  f = 3.14f;         // 32-bit float
double d = 3.14159;       // 64-bit float

char   c = 'A';           // 16-bit Unicode
boolean active = true;    // true or false only

// Wrapper classes (for collections, null-safety)
Integer boxedInt = 42;
String text = "Hello";    // String is an object, not primitive
Boolean flag = Boolean.TRUE;

// null only for objects, not primitives
// int x = null; // Compile error!`,
      notes: "Java has 8 primitive types. Primitives can't be null. Use wrapper classes when you need nullability.",
    },
    {
      language: "go",
      code: `// Integer types
var b int8 = 127
var s int16 = 32767
var i int32 = 2147483647
var l int64 = 9223372036854775807
var n int = 42            // platform-dependent (32 or 64 bit)

// Unsigned integers
var ub uint8 = 255       // byte is alias for uint8
var us uint16 = 65535

// Floating point
var f32 float32 = 3.14
var f64 float64 = 3.14159

// Boolean
var active bool = true

// String (immutable UTF-8)
var name string = "Alice"

// Zero values (Go has no null for primitives)
// int -> 0, float -> 0.0, bool -> false, string -> ""`,
      notes: "Go has explicit sizes (int8, int16, etc.) and no null for primitives. Every type has a zero value.",
    },
    {
      language: "rust",
      code: `// Signed integers
let a: i8 = 127;
let b: i16 = 32767;
let c: i32 = 2147483647;
let d: i64 = 9223372036854775807;
let e: i128 = 170141183460469231731_687303715884105727;
let f: isize = 42; // pointer-sized

// Unsigned integers
let g: u8 = 255;   // also: byte
let h: u32 = 4294967295;

// Floating point
let pi: f32 = 3.14;
let precise: f64 = 3.14159265358979;

// Boolean
let active: bool = true;

// Character (4 bytes, Unicode scalar)
let letter: char = 'A';
let emoji: char = '🦀';

// &str (string slice) and String
let s: &str = "borrowed";
let owned: String = String::from("owned");`,
      notes: "Rust requires explicit integer types or enough context for inference. No implicit conversions.",
    },
    {
      language: "ruby",
      code: `# Integer — arbitrary precision
small = 42
big = 10 ** 100  # no overflow

# Float — 64-bit
pi = 3.14159

# String — mutable, encoding-aware
name = "Alice"
template = "Hello, \#{name}!"  # string interpolation
heredoc = <<~TEXT
  Multi-line
  string here
TEXT

# Symbol — lightweight identifier (like interned string)
status = :active

# Boolean
active = true
inactive = false

# Nil — absence of value
nothing = nil

# Ranges (technically objects, but commonly used)
(1..10)   # inclusive
(1...10)  # exclusive`,
      notes: "Ruby treats everything as an object, even numbers and booleans. Symbols are unique to Ruby.",
    },
    {
      language: "php",
      code: `<?php
// Integer
$int = 42;
$hex = 0xFF;
$oct = 0777;
$bin = 0b1010;

// Float
$float = 3.14;
$sci = 1.5e10;

// String
$single = 'No interpolation';
$double = "Interpolation: $name";
$heredoc = <<<EOT
Multi-line
heredoc string
EOT;

// Boolean
$active = true;

// NULL — only one null value
$nothing = null;

// Array (technically a primitive in PHP)
$fruits = ["apple", "banana"];

// Type checking
is_int(42);       // true
is_string("hi");  // true
gettype($float);  // "double"`,
      notes: "PHP has 8 types: null, bool, int, float, string, array, object, callable/resource.",
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <stdbool.h> // for bool, true, false

// Integer types
char c = 'A';           // at least 8 bits
short s = 32767;        // at least 16 bits
int i = 2147483647;     // at least 16 bits (usually 32)
long l = 2147483647L;   // at least 32 bits
long long ll = 9223372036854775807LL; // at least 64 bits

// Unsigned variants
unsigned int ui = 4294967295U;

// Floating point
float f = 3.14f;        // 32-bit
double d = 3.14159;     // 64-bit

// Boolean (C99+)
bool active = true;

// String — null-terminated char array
char name[] = "Alice";
char *ptr = "immutable";`,
      notes: "C has no string type — strings are char arrays terminated by '\\0'. Sizes vary by platform.",
    },
    {
      language: "cpp",
      code: `#include <string>

// Same as C, plus:
char c = 'A';
int i = 42;
long long ll = 9223372036854775807LL;
float f = 3.14f;
double d = 3.14159;
bool active = true;

// std::string — proper string type
std::string name = "Alice";
std::string concat = name + " Smith";
std::string interp = "Size: " + std::to_string(name.size());

// auto deduction
auto x = 42;       // int
auto pi = 3.14;    // double
auto flag = true;  // bool

// string_view (C++17) — non-owning reference
std::string_view sv = "hello";`,
      notes: "C++ adds std::string, auto, and string_view on top of C's primitive types.",
    },
    {
      language: "csharp",
      code: `// Value types (primitives)
int i = 42;
long l = 9223372036854775807L;
float f = 3.14f;
double d = 3.14159;
decimal m = 99.99m;      // 128-bit, for money
bool active = true;
char c = 'A';

// Reference types
string name = "Alice";    // immutable
object obj = anything;    // base type

// Nullable value types
int? maybeNull = null;
double? optionalPi = 3.14;

// Type checking
Console.WriteLine(42.GetType());         // System.Int32
Console.WriteLine("hi".GetType());       // System.String
Console.WriteLine(typeof(bool));         // System.Boolean`,
      notes: "C# has decimal for financial calculations. All value types can be nullable with ? suffix.",
    },
    {
      language: "kotlin",
      code: `// Numbers
val intVal: Int = 42
val longVal: Long = 42L
val floatVal: Float = 3.14f
val doubleVal: Double = 3.14159

// Boolean
val active: Boolean = true

// Char
val letter: Char = 'A'

// String (immutable)
val name: String = "Alice"
val template = "Hello, $name!"
val multiline = """
    Multi-line
    string
""".trimIndent()

// Nullable types (must explicitly allow null)
var maybe: String? = null
maybe = "now has value"

// No implicit conversions
val x: Int = 42
// val y: Long = x  // Error! Use x.toLong()`,
      notes: "Kotlin has no implicit type conversions. Use toInt(), toLong(), etc. for conversions.",
    },
    {
      language: "swift",
      code: `// Integers
let intVal: Int = 42          // platform-sized
let int8: Int8 = 127
let int32: Int32 = 2147483647
let uint: UInt = 42           // unsigned

// Floating point
let float: Float = 3.14       // 32-bit
let double: Double = 3.14159  // 64-bit (default)

// Boolean
let active: Bool = true

// Character (single character)
let letter: Character = "A"

// String
let name: String = "Alice"
let interp = "Hello, \\(name)!"

// Optional — explicit nullability
var maybe: String? = nil
maybe = "value"
if let unwrapped = maybe {
    print(unwrapped)
}`,
      notes: "Swift has explicit sizes (Int8, Int32, etc.) and Optionals for nullability. No implicit conversions.",
    },
    {
      language: "solidity",
      code: `// Integers (no floating point in Solidity!)
int256 signed = -42;
uint256 unsigned = 42;      // most common
uint8 small = 255;
int128 medium = 170141183460469231731687303715884105727;

// Boolean
bool active = true;

// Address (20 bytes / 160 bits)
address addr = 0x5B38Da6a701c568545dCfcB03FcB875f56beddC4;
address payable wallet = payable(addr);

// Bytes (fixed-size)
bytes32 hash = keccak256("hello");
bytes1 single = 0xff;

// String (expensive on-chain, avoid if possible)
string name = "Alice"; // costly to store/manipulate`,
      notes: "Solidity has no floating-point math. Use fixed-point libraries or work with integer scaled values.",
    },
    {
      language: "bash",
      code: `# Bash variables are strings by default
name="Alice"
count=42
pi=3.14159

# Arithmetic (use $(( )) or let)
sum=$((5 + 3))
let "product = 4 * 7"
((result = 10 / 3))  # integer division: 3

# String operations
greeting="Hello, $name!"
length=\${#name}       # 5
upper=\${name^^}       # ALICE
lower=\${name,,}       # alice

# Boolean (exit codes: 0=true, nonzero=false)
true; echo $?   # 0
false; echo $?  # 1

# Arrays (Bash 4+)
fruits=("apple" "banana" "cherry")
echo \${fruits[1]}   # banana
echo \${#fruits[@]}   # 3`,
      notes: "Bash treats everything as strings. Arithmetic requires $(()) or let. Arrays are indexed from 0.",
    },
  ],
  relatedConcepts: ["variables", "string-formatting"],
};
