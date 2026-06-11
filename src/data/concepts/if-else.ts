import { Concept } from "../types";

export const ifElse: Concept = {
  slug: "if-else",
  title: "If / Else",
  category: "control-flow",
  description: "If/else statements let your program make decisions. They check a condition and execute different code blocks depending on whether the condition is true or false. This is the most fundamental form of branching in programming.",
  difficulty: "beginner",
  mentalModel: "Think of if/else as a fork in the road. You arrive at the fork, check a sign (the condition), and go left (if true) or right (if false). You can also chain multiple forks with else-if for more options.",
  commonMistakes: [
    "Using = (assignment) instead of == or === (comparison) in conditions",
    "Forgetting that 0, '', null, undefined are falsy in many languages",
    "Not using braces {} for single-line if bodies — adding a second line later breaks logic",
    "Confusing && (AND) with || (OR) in complex conditions",
    "In Python, using = instead of ==, or forgetting the colon after if",
    "Deeply nested if/else instead of early returns or switch statements",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Basic if/else
let age = 20;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

// else-if chain
let score = 85;
if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else if (score >= 70) {
  console.log("C");
} else {
  console.log("F");
}

// Ternary operator (shorthand)
let status = age >= 18 ? "adult" : "minor";

// Truthy/Falsy values
if ("hello")  console.log("non-empty string is truthy");
if (0)        console.log("this won't run"); // 0 is falsy
if (null)     console.log("null is falsy");
if ("")       console.log("empty string is falsy");

// Logical operators in conditions
if (age >= 18 && age <= 65) console.log("working age");
if (age < 13 || age > 19)  console.log("not a teen");`,
      notes: "JS has truthy/falsy values. Empty strings, 0, null, undefined, NaN, and false are all falsy.",
    },
    {
      language: "typescript",
      code: `// Same as JS, but with type narrowing
function check(value: string | number) {
  if (typeof value === "string") {
    // TypeScript knows: value is string here
    console.log(value.toUpperCase());
  } else {
    // TypeScript knows: value is number here
    console.log(value.toFixed(2));
  }
}

// Null checks narrow types
function greet(name: string | null) {
  if (name !== null) {
    console.log(\`Hello, \${name}\`); // name is string
  } else {
    console.log("Hello, stranger");
  }
}

// Discriminated unions
type Shape = { kind: "circle"; r: number } | { kind: "rect"; w: number; h: number };
function area(s: Shape) {
  if (s.kind === "circle") return Math.PI * s.r ** 2;
  return s.w * s.h;
}`,
      notes: "TypeScript narrows types inside if blocks. typeof and equality checks act as type guards.",
    },
    {
      language: "python",
      code: `# Basic if/else (note the colon and indentation!)
age = 20
if age >= 18:
    print("Adult")
else:
    print("Minor")

# elif chain (not else-if)
score = 85
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
else:
    print("F")

# Ternary operator
status = "adult" if age >= 18 else "minor"

# Truthy/Falsy
if "hello":    print("truthy")
if 0:          print("won't run")  # 0 is falsy
if []:         print("empty list is falsy")
if None:       print("None is falsy")

# Chained comparisons (Pythonic!)
if 18 <= age <= 65:
    print("working age")`,
      notes: "Python uses elif (not else-if) and requires colon + indentation. Chained comparisons are idiomatic.",
    },
    {
      language: "java",
      code: `// Basic if/else
int age = 20;
if (age >= 18) {
    System.out.println("Adult");
} else {
    System.out.println("Minor");
}

// else-if chain
int score = 85;
if (score >= 90) {
    System.out.println("A");
} else if (score >= 80) {
    System.out.println("B");
} else {
    System.out.println("C");
}

// Ternary operator
String status = age >= 18 ? "adult" : "minor";

// Must use boolean (not truthy/falsy)
// if (1) {} // Compile error! Java requires boolean

// Null-safe check
String name = getName();
if (name != null && !name.isEmpty()) {
    System.out.println(name);
}`,
      notes: "Java requires boolean expressions in conditions — no truthy/falsy. Use && for null-safe checks.",
    },
    {
      language: "go",
      code: `// Basic if/else
age := 20
if age >= 18 {
    fmt.Println("Adult")
} else {
    fmt.Println("Minor")
}

// if with initialization (Go idiom)
if score := getScore(); score >= 90 {
    fmt.Println("A")
} else if score >= 80 {
    fmt.Println("B")
}

// No ternary operator in Go — use if/else

// Truthy/Falsy: Go has NONE
// Must use explicit comparisons
if active == true { }  // or just: if active { }
if count != 0 { }
if name != "" { }

// Multiple conditions
if age >= 18 && age <= 65 {
    fmt.Println("working age")
}`,
      notes: "Go has no ternary operator and no truthy/falsy — all conditions must be explicit booleans.",
    },
    {
      language: "rust",
      code: `// Basic if/else (no parens needed around condition)
let age = 20;
if age >= 18 {
    println!("Adult");
} else {
    println!("Minor");
}

// else-if chain
let score = 85;
let grade = if score >= 90 {
    "A"
} else if score >= 80 {
    "B"
} else {
    "C"
}; // if is an expression!

// Ternary: use if expression instead
let status = if age >= 18 { "adult" } else { "minor" };

// Pattern matching with match (preferred over chains)
match score {
    90..=100 => println!("A"),
    80..=89 => println!("B"),
    70..=79 => println!("C"),
    _ => println!("F"),
}

// No truthy/falsy — must be bool
// if 1 {} // Compile error!`,
      notes: "Rust if is an expression — it returns a value. No truthy/falsy, no ternary needed.",
    },
    {
      language: "ruby",
      code: `# Basic if/else
age = 20
if age >= 18
  puts "Adult"
else
  puts "Minor"
end

# One-line if (postfix)
puts "Adult" if age >= 18
puts "Minor" unless age >= 18

# elsif chain (not elif)
score = 85
if score >= 90
  puts "A"
elsif score >= 80
  puts "B"
else
  puts "C"
end

# Ternary operator
status = age >= 18 ? "adult" : "minor"

# Truthy/Falsy: only nil and false are falsy
if "hello"   # truthy
if 0         # truthy! (unlike most languages)
if []        # truthy!
if nil       # falsy
if false     # falsy`,
      notes: "Ruby has postfix if/unless. Only nil and false are falsy — 0 and '' are truthy!",
    },
    {
      language: "php",
      code: `<?php
// Basic if/else
$age = 20;
if ($age >= 18) {
    echo "Adult";
} else {
    echo "Minor";
}

// elseif chain
$score = 85;
if ($score >= 90) {
    echo "A";
} elseif ($score >= 80) {  // one word: elseif
    echo "B";
} else {
    echo "C";
}

// Ternary operator
$status = $age >= 18 ? "adult" : "minor";

// Null coalescing (PHP 7+)
$name = $user["name"] ?? "Anonymous";

// Spaceship operator (PHP 7+)
echo 1 <=> 2;  // -1 (left is less)
echo 2 <=> 2;  // 0 (equal)
echo 3 <=> 2;  // 1 (left is greater)

// Truthy/Falsy: 0, "", "0", null, [] are falsy`,
      notes: "PHP uses elseif (one word). The ?? operator provides elegant null defaults.",
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Basic if/else
int age = 20;
if (age >= 18) {
    printf("Adult\\n");
} else {
    printf("Minor\\n");
}

// else-if chain
int score = 85;
if (score >= 90) {
    printf("A\\n");
} else if (score >= 80) {
    printf("B\\n");
} else {
    printf("C\\n");
}

// Ternary operator
const char *status = age >= 18 ? "adult" : "minor";

// WATCH OUT: = vs ==
// if (age = 18) {} // Assignment, always true!
// if (age == 18) {} // Comparison

// Truthy/Falsy: 0 is false, non-zero is true
if (1)    printf("truthy\\n");
if (0)    printf("falsy\\n");
if (NULL) printf("NULL is falsy\\n");`,
      notes: "C treats 0 as false and non-zero as true. Always use braces to avoid dangling else problems.",
    },
    {
      language: "cpp",
      code: `// Same as C, plus modern additions
int age = 20;
if (age >= 18) {
    std::cout << "Adult" << std::endl;
} else {
    std::cout << "Minor" << std::endl;
}

// if with initialization (C++17)
if (auto score = getScore(); score >= 90) {
    std::cout << "A" << std::endl;
}

// constexpr if (compile-time branching, C++17)
template<typename T>
auto convert(T val) {
    if constexpr (std::is_integral_v<T>) {
        return static_cast<double>(val);
    } else {
        return val;
    }
}

// Ternary
auto status = age >= 18 ? "adult" : "minor";`,
      notes: "C++17 adds if-with-initializer and constexpr if for compile-time branching.",
    },
    {
      language: "csharp",
      code: `// Basic if/else
int age = 20;
if (age >= 18) {
    Console.WriteLine("Adult");
} else {
    Console.WriteLine("Minor");
}

// Pattern matching (C# 7+)
object value = "hello";
if (value is string s) {
    Console.WriteLine(s.ToUpper());
}

// Switch expression (C# 8+)
string grade = score switch {
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F"
};

// Null-conditional + null coalescing
string name = user?.Name ?? "Anonymous";

// Ternary
string status = age >= 18 ? "adult" : "minor";`,
      notes: "C# has pattern matching with 'is' and switch expressions for cleaner branching.",
    },
    {
      language: "kotlin",
      code: `// Basic if/else (is an expression!)
val age = 20
if (age >= 18) {
    println("Adult")
} else {
    println("Minor")
}

// if as expression (returns value)
val status = if (age >= 18) "adult" else "minor"

// else-if chain
val score = 85
val grade = if (score >= 90) "A"
            else if (score >= 80) "B"
            else "C"

// when expression (Kotlin's enhanced switch)
val description = when {
    age < 13 -> "child"
    age < 18 -> "teen"
    age < 65 -> "adult"
    else -> "senior"
}

// Safe calls + Elvis operator
val name = user?.name ?: "Anonymous"`,
      notes: "Kotlin if is an expression. Prefer 'when' for multi-branch logic — it's cleaner than if chains.",
    },
    {
      language: "swift",
      code: `// Basic if/else
let age = 20
if age >= 18 {
    print("Adult")
} else {
    print("Minor")
}

// Ternary
let status = age >= 18 ? "adult" : "minor"

// if let — unwrap optionals safely
let name: String? = getName()
if let unwrapped = name {
    print("Hello, \\(unwrapped)")
} else {
    print("Hello, stranger")
}

// Guard — early return pattern
func process(_ input: String?) {
    guard let value = input else {
        print("No input")
        return
    }
    // value is available here
    print(value)
}

// Switch with ranges
let score = 85
switch score {
case 90...100: print("A")
case 80..<90:  print("B")
default:       print("C")
}`,
      notes: "Swift has if let and guard for safe optional unwrapping. Use guard for early returns.",
    },
    {
      language: "solidity",
      code: `// Basic if/else
function checkAge(uint age) public pure returns (string memory) {
    if (age >= 18) {
        return "adult";
    } else {
        return "minor";
    }
}

// else-if chain
function grade(uint score) public pure returns (string memory) {
    if (score >= 90) return "A";
    else if (score >= 80) return "B";
    else if (score >= 70) return "C";
    else return "F";
}

// Ternary
string memory status = age >= 18 ? "adult" : "minor";

// require() for validation (reverts on failure)
function deposit() public payable {
    require(msg.value > 0, "Must send ETH");
    require(balances[msg.sender] + msg.value >= minDeposit, "Below minimum");
    balances[msg.sender] += msg.value;
}

// No switch statement in Solidity`,
      notes: "Solidity uses require() for input validation — it reverts the transaction on failure.",
    },
    {
      language: "bash",
      code: `# Basic if/else (note spaces around [ ])
age=20
if [ "$age" -ge 18 ]; then
    echo "Adult"
else
    echo "Minor"
fi

# elif chain
score=85
if [ "$score" -ge 90 ]; then
    echo "A"
elif [ "$score" -ge 80 ]; then
    echo "B"
else
    echo "C"
fi

# One-line if
[ "$age" -ge 18 ] && echo "Adult" || echo "Minor"

# File tests
if [ -f "file.txt" ]; then echo "exists"; fi
if [ -d "dir" ]; then echo "directory"; fi
if [ -z "$var" ]; then echo "empty string"; fi
if [ -n "$var" ]; then echo "non-empty"; fi

# Double brackets (Bash-specific, safer)
if [[ "$name" == "Alice" && "$age" -ge 18 ]]; then
    echo "Hello, adult Alice"
fi`,
      notes: "Bash requires spaces inside [ ]. Use [[ ]] for safer string comparison and pattern matching.",
    },
  ],
  relatedConcepts: ["switch-match", "loops"],
};
