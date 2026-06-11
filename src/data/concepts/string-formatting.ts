import { Concept } from "../types";

export const stringFormatting: Concept = {
  slug: "string-formatting",
  title: "String Formatting",
  category: "fundamentals",
  description: "String formatting is how you create dynamic text by inserting variables, controlling number precision, aligning columns, and building readable output. It's essential for logging, user interfaces, and data presentation.",
  difficulty: "beginner",
  mentalModel: "String formatting is like filling in a form template. You have blanks (placeholders) and fill them in with actual values. Different languages have different 'pen styles' for filling in the blanks.",
  commonMistakes: [
    "Using + for string concatenation when interpolation is cleaner",
    "Forgetting to convert non-string types to strings before concatenating",
    "Not escaping special characters ($, {, \\, etc.) in template strings",
    "In Python, confusing f-strings with .format() and % formatting",
    "Locale-dependent number formatting — 1,234 vs 1.234 in different countries",
    "Forgetting that strings are immutable in most languages — concatenation creates new strings",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Template literals (preferred)
const name = "Alice";
const age = 25;
console.log(\`Hello, \${name}! You are \${age} years old.\`);

// Expressions inside templates
console.log(\`Next year you'll be \${age + 1}.\`);
console.log(\`\${name.toUpperCase()}\`);

// Multi-line
const msg = \`
  Dear \${name},
  Thank you for your order.
  Total: $\${(99.99).toFixed(2)}
\`;

// Concatenation (older style)
const greeting = "Hello, " + name + "!";

// Number formatting
(1234.5).toLocaleString();           // "1,234.5"
(0.856).toFixed(2);                  // "0.86"
(1234567).toLocaleString('id-ID');   // "1.234.567"

// Pad string
"42".padStart(5, "0");  // "00042"
"hi".padEnd(10, ".");   // "hi........"`,
      notes: "Template literals (backticks) are the modern way. Use toLocaleString for locale-aware formatting.",
    },
    {
      language: "typescript",
      code: `// Same as JavaScript — template literals
const name: string = "Alice";
const age: number = 25;
const msg: string = \`Hello, \${name}! You are \${age}.\`;

// Type-safe formatting with tagged templates
function format(strings: TemplateStringsArray, ...values: unknown[]): string {
  return strings.reduce((result, str, i) =>
    result + str + (values[i] !== undefined ? String(values[i]) : ''), '');
}
const formatted = format\`Name: \${name}, Age: \${age}\`;`,
      notes: "TypeScript template literals work the same as JS. Use tagged templates for custom formatting.",
    },
    {
      language: "python",
      code: `# f-strings (Python 3.6+, preferred)
name = "Alice"
age = 25
print(f"Hello, {name}! You are {age} years old.")

# Expressions in f-strings
print(f"Next year you'll be {age + 1}.")
print(f"Name in uppercase: {name.upper()}")

# Format specifiers
print(f"Pi is approximately {3.14159:.2f}")    # "3.14"
print(f"Padded: {42:05d}")                      # "00042"
print(f"Left aligned: {'hi':<10}")              # "hi        "
print(f"Right aligned: {'hi':>10}")             # "        hi"
print(f"Centered: {'hi':^10}")                  # "    hi    "

# .format() method (older)
"Hello, {}! You are {}.".format(name, age)
"Hello, {0}! You are {1}.".format(name, age)

# % formatting (oldest, avoid)
"Hello, %s! You are %d." % (name, age)

# Number formatting
f"{1234567:,}"         # "1,234,567"
f"{0.856:.1%}"         # "85.6%"`,
      notes: "f-strings are the Pythonic way. Use : for format specifiers (precision, padding, alignment).",
    },
    {
      language: "java",
      code: `// String concatenation
String greeting = "Hello, " + name + "!";

// String.format()
String msg = String.format("Hello, %s! You are %d.", name, age);
String pi = String.format("Pi is %.2f", 3.14159);
String padded = String.format("%05d", 42);      // "00042"
String aligned = String.format("%-10s", "hi");  // "hi        "

// Text blocks (Java 15+)
String html = """
    <html>
        <body>
            <p>Hello, %s!</p>
        </body>
    </html>
    """.formatted(name);

// StringBuilder (efficient for many concatenations)
StringBuilder sb = new StringBuilder();
sb.append("Hello, ").append(name).append("!");
String result = sb.toString();`,
      notes: "Java String.format() uses % placeholders. Text blocks (Java 15+) for multi-line strings.",
    },
    {
      language: "go",
      code: `import "fmt"

name := "Alice"
age := 25

// fmt.Sprintf (like C's printf)
msg := fmt.Sprintf("Hello, %s! You are %d.", name, age)
pi := fmt.Sprintf("Pi is %.2f", 3.14159)
padded := fmt.Sprintf("%05d", 42)       // "00042"

// fmt.Printf (print to stdout)
fmt.Printf("Name: %-10s | Age: %d\\n", name, age)

// Verbs: %s (string), %d (int), %f (float), %v (any), %T (type)
fmt.Sprintf("%v", name)      // "Alice"
fmt.Sprintf("%T", age)       // "int"
fmt.Sprintf("%+v", struct{}) // with field names

// String concatenation
greeting := "Hello, " + name + "!"

// strings.Builder (efficient)
var sb strings.Builder
sb.WriteString("Hello, ")
sb.WriteString(name)
result := sb.String()`,
      notes: "Go fmt.Sprintf uses % verbs. %v for any type, %T for type name. Use Builder for many concatenations.",
    },
    {
      language: "rust",
      code: `let name = "Alice";
let age = 25;

// format! macro
let msg = format!("Hello, {}! You are {}.", name, age);

// Named parameters
let msg = format!("Hello, {name}! You are {age}.");

// Format specifiers
let pi = format!("Pi is {:.2}", 3.14159);    // "3.14"
let padded = format!("{:05}", 42);            // "00042"
let aligned = format!("{:<10}", "hi");        // "hi        "

// Debug format
let debug = format!("{:?}", vec![1, 2, 3]);   // "[1, 2, 3]"
let pretty = format!("{:#?}", vec![1, 2, 3]);  // multi-line

// println! (print + newline)
println!("Hello, {name}!");
println!("Pi: {:.2}", 3.14159);

// Concatenation (less common)
let greeting = String::from("Hello, ") + name + "!";`,
      notes: "Rust format! macro uses {} for Display, {:?} for Debug. Named parameters are supported.",
    },
    {
      language: "ruby",
      code: `name = "Alice"
age = 25

# String interpolation
greeting = "Hello, #{name}! You are #{age}."
next_year = "Next year you'll be #{age + 1}."

# Expressions in interpolation
upper = "Name: #{name.upcase}"

# format / sprintf
pi = format("Pi is %.2f", 3.14159)    # "Pi is 3.14"
padded = sprintf("%05d", 42)           # "00042"
aligned = "%-10s" % "hi"              # "hi        "

# Multi-line
msg = <<~TEXT
  Dear #{name},
  Thank you for your order.
  Total: $#{'%.2f' % 99.99}
TEXT

# Concatenation
greeting = "Hello, " + name + "!"`,
      notes: "Ruby uses #{} for interpolation inside double-quoted strings. % for sprintf-style formatting.",
    },
    {
      language: "php",
      code: `<?php
$name = "Alice";
$age = 25;

// Variable interpolation (double quotes)
$greeting = "Hello, $name! You are $age.";

// Complex expressions (curly braces)
$next = "Next year you'll be " . ($age + 1) . ".";
$upper = "Name: " . strtoupper($name);

// sprintf
$msg = sprintf("Hello, %s! You are %d.", $name, $age);
$pi = sprintf("Pi is %.2f", 3.14159);    // "3.14"
$padded = sprintf("%05d", 42);            // "00042"

// number_format
$price = number_format(1234.5, 2, '.', ','); // "1,234.50"

// Heredoc (multi-line)
$html = <<<HTML
<div>
    <h1>Hello, $name!</h1>
    <p>Age: $age</p>
</div>
HTML;`,
      notes: "PHP interpolates $vars in double-quoted strings. sprintf for format specifiers. Heredoc for multi-line.",
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <string.h>

char name[] = "Alice";
int age = 25;

// sprintf (format to buffer)
char msg[100];
sprintf(msg, "Hello, %s! You are %d.", name, age);

// snprintf (safe — limits output size)
snprintf(msg, sizeof(msg), "Hello, %s!", name);

// printf (to stdout)
printf("Hello, %s! You are %d.\\n", name, age);
printf("Pi is %.2f\\n", 3.14159);     // "3.14"
printf("Padded: %05d\\n", 42);         // "00042"
printf("Left: %-10s\\n", "hi");        // "hi        "

// Concatenation
char greeting[100];
strcpy(greeting, "Hello, ");
strcat(greeting, name);
strcat(greeting, "!");

// String literal concatenation (adjacent strings)
char *multi = "Line 1\\n"
              "Line 2\\n"
              "Line 3";`,
      notes: "C uses sprintf/printf with % format specifiers. Use snprintf for safety. No built-in interpolation.",
    },
    {
      language: "cpp",
      code: `std::string name = "Alice";
int age = 25;

// Stream formatting
std::cout << "Hello, " << name << "! You are " << age << "." << std::endl;

// std::format (C++20)
auto msg = std::format("Hello, {}! You are {}.", name, age);
auto pi = std::format("Pi is {:.2}", 3.14159);

// sprintf (C-style, still works)
char buffer[100];
snprintf(buffer, sizeof(buffer), "Hello, %s! You are %d.", name.c_str(), age);

// Concatenation
auto greeting = "Hello, " + name + "!";

// stringstream
std::stringstream ss;
ss << "Hello, " << name << "!";
auto result = ss.str();`,
      notes: "C++20 std::format is the modern way. Streams (<<) are the traditional approach.",
    },
    {
      language: "csharp",
      code: `string name = "Alice";
int age = 25;

// String interpolation ($)
string greeting = $"Hello, {name}! You are {age}.";
string next = $"Next year you'll be {age + 1}.";

// Format specifiers in interpolation
string pi = $"Pi is {3.14159:F2}";           // "3.14"
string padded = $"Padded: {42:D5}";           // "00042"
string price = $"Price: {99.99:C}";           // "$99.99"
string percent = $"Rate: {0.856:P1}";         // "85.6%"

// String.Format
string msg = String.Format("Hello, {0}! You are {1}.", name, age);

// Verbatim string (@)
string path = @"C:\\Users\\Alice\\Documents";

// Raw string (C# 11)
string json = """
    {
        "name": "Alice"
    }
    """;`,
      notes: "C# $\"\" interpolation is the standard. Format specifiers (F2, D5, C, P) are powerful.",
    },
    {
      language: "kotlin",
      code: `val name = "Alice"
val age = 25

// String templates
val greeting = "Hello, $name! You are $age."
val next = "Next year you'll be \${age + 1}."
val upper = "Name: \${name.uppercase()}"

// Multi-line (trimIndent)
val msg = """
    Dear $name,
    Thank you for your order.
    Total: $price
""".trimIndent()

// format()
val pi = "Pi is %.2f".format(3.14159)
val padded = "Padded: %05d".format(42)

// Concatenation
val greeting2 = "Hello, " + name + "!"`,
      notes: "Kotlin uses $var and ${expr} for string templates. Multi-line with triple quotes.",
    },
    {
      language: "swift",
      code: `let name = "Alice"
let age = 25

// String interpolation
let greeting = "Hello, \\(name)! You are \\(age)."
let next = "Next year you'll be \\(age + 1)."
let upper = "Name: \\(name.uppercased())"

// Multi-line
let msg = """
    Dear \\(name),
    Thank you for your order.
    Total: $\\(String(format: "%.2f", 99.99))
    """

// String(format:)
let pi = String(format: "Pi is %.2f", 3.14159)
let padded = String(format: "%05d", 42)

// Concatenation
let greeting2 = "Hello, " + name + "!"

// Padding
let paddedStr = "hi".padding(toLength: 10, withPad: ".", startingAt: 0)`,
      notes: "Swift uses \\(expression) for interpolation. String(format:) for C-style formatting.",
    },
    {
      language: "solidity",
      code: `// Solidity has limited string formatting

// Concatenation (abi.encodePacked)
string memory greeting = string(abi.encodePacked("Hello, ", name, "!"));

// String.concat (Solidity 0.8.12+)
string memory msg = string.concat("Hello, ", name, "!");

// No number-to-string built-in — must implement
function uintToString(uint value) internal pure returns (string memory) {
    if (value == 0) return "0";
    uint temp = value;
    uint digits;
    while (temp != 0) { digits++; temp /= 10; }
    bytes memory buffer = new bytes(digits);
    while (value != 0) {
        digits -= 1;
        buffer[digits] = bytes1(uint8(48 + uint(value) % 10));
        value /= 10;
    }
    return string(buffer);
}`,
      notes: "Solidity has very limited string formatting. Use abi.encodePacked for concatenation.",
    },
    {
      language: "bash",
      code: `name="Alice"
age=25

# Variable interpolation (double quotes)
greeting="Hello, $name! You are $age."
next_year="Next year you'll be $((age + 1))."

# Curly braces for disambiguation
echo "File: \${name}.txt"

# printf (C-style)
printf "Pi is %.2f\\n" 3.14159    # "3.14"
printf "Padded: %05d\\n" 42        # "00042"
printf "Left: %-10s\\n" "hi"       # "hi        "

# Concatenation
greeting="Hello, "  "$name"  "!"   # adjacent strings
greeting2="Hello, \${name}!"

# Multi-line
msg="Dear $name,
Thank you for your order.
Total: \$99.99"

# Command substitution in strings
echo "Today is $(date +%Y-%m-%d)"
echo "Files: $(ls | wc -l)"`,
      notes: "Bash uses $var and ${var} in double-quoted strings. printf for format specifiers.",
    },
  ],
  relatedConcepts: ["variables", "primitive-data-types"],
};
