import { Concept } from "../types";

export const switchMatch: Concept = {
  slug: "switch-match",
  title: "Switch / Match",
  category: "control-flow",
  description: "Switch and match statements let you compare a value against multiple patterns and execute different code for each match. They're cleaner than long if/else chains when you have many discrete values to check.",
  difficulty: "beginner",
  mentalModel: "Think of switch/match as a sorting machine. You drop in a value, and the machine routes it to the correct bin based on what it matches. Each case is a bin. If nothing matches, there's usually a default bin.",
  commonMistakes: [
    "Forgetting break in C/Java/JS — causes fall-through to the next case",
    "Not handling the default case — can silently ignore unexpected values",
    "Using switch on floating-point numbers — exact equality on floats is unreliable",
    "In Python, forgetting that match is 3.10+ only",
    "In Rust, forgetting to handle all patterns — match must be exhaustive",
    "Confusing == (comparison) with === (strict comparison) in switch cases (JS)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Basic switch
let day = "Monday";
switch (day) {
  case "Monday":
    console.log("Start of week");
    break; // MUST break or it falls through!
  case "Friday":
    console.log("Almost weekend");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend!");
    break;
  default:
    console.log("Midweek");
}

// Fall-through (intentional)
switch (grade) {
  case "A":
  case "B":
    console.log("Great!");
    break;
  case "C":
    console.log("OK");
    break;
}

// Switch with strict comparison (===)
switch (value) {
  case 0:    // matches 0 (number)
  case "0":  // matches "0" (string)
}`,
      notes: "JS switch uses === (strict equality). Always include break unless fall-through is intentional.",
    },
    {
      language: "typescript",
      code: `// Same as JS, plus discriminated unions
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return 0.5 * shape.base * shape.height;
  }
  // TypeScript knows this is never reached (exhaustive)
}

// Exhaustiveness check
function assertNever(x: never): never {
  throw new Error("Unexpected value");
}`,
      notes: "TypeScript's discriminated unions with switch provide exhaustive pattern matching.",
    },
    {
      language: "python",
      code: `# match/case (Python 3.10+)
day = "Monday"
match day:
    case "Monday":
        print("Start of week")
    case "Friday":
        print("Almost weekend")
    case "Saturday" | "Sunday":  # OR pattern
        print("Weekend!")
    case _:  # wildcard (like default)
        print("Midweek")

# Pattern matching with destructuring
match command:
    case ["quit"]:
        print("Quitting")
    case ["go", direction]:
        print(f"Going {direction}")
    case ["get", item] if item in inventory:
        print(f"You pick up the {item}")

# Before Python 3.10, use if/elif chains
# or dictionary dispatch
handlers = {
    "quit": handle_quit,
    "go": handle_go,
}
handler = handlers.get(command, handle_default)`,
      notes: "Python 3.10+ match is powerful — it can destructure sequences, maps, and objects.",
    },
    {
      language: "java",
      code: `// Traditional switch (Java 14-)
String day = "MONDAY";
switch (day) {
    case "MONDAY":
        System.out.println("Start of week");
        break;
    case "FRIDAY":
        System.out.println("Almost weekend");
        break;
    case "SATURDAY":
    case "SUNDAY":
        System.out.println("Weekend!");
        break;
    default:
        System.out.println("Midweek");
}

// Switch expression (Java 14+)
String result = switch (day) {
    case "MONDAY" -> "Start of week";
    case "FRIDAY" -> "Almost weekend";
    case "SATURDAY", "SUNDAY" -> "Weekend!";
    default -> "Midweek";
};

// Pattern matching (Java 21+)
switch (obj) {
    case Integer i -> System.out.println("Int: " + i);
    case String s  -> System.out.println("Str: " + s);
    case null      -> System.out.println("Null!");
    default        -> System.out.println("Other");
}`,
      notes: "Java 14+ switch expressions use -> (no break needed). Java 21+ adds pattern matching.",
    },
    {
      language: "go",
      code: `// switch (no fall-through by default!)
day := "Monday"
switch day {
case "Monday":
    fmt.Println("Start of week")
case "Friday":
    fmt.Println("Almost weekend")
case "Saturday", "Sunday":
    fmt.Println("Weekend!")
default:
    fmt.Println("Midweek")
}

// Switch with no condition (cleaner if/else chain)
score := 85
switch {
case score >= 90:
    fmt.Println("A")
case score >= 80:
    fmt.Println("B")
default:
    fmt.Println("C")
}

// Type switch
func describe(i interface{}) {
    switch v := i.(type) {
    case int:
        fmt.Printf("Integer: %d\\n", v)
    case string:
        fmt.Printf("String: %s\\n", v)
    default:
        fmt.Printf("Unknown: %T\\n", v)
    }
}`,
      notes: "Go switch doesn't fall through by default. Use 'switch {}' as a clean alternative to if/else chains.",
    },
    {
      language: "rust",
      code: `// match — exhaustive pattern matching
let day = "Monday";
match day {
    "Monday" => println!("Start of week"),
    "Friday" => println!("Almost weekend"),
    "Saturday" | "Sunday" => println!("Weekend!"),
    _ => println!("Midweek"), // wildcard
}

// match with values
let score = 85;
let grade = match score {
    90..=100 => "A",
    80..=89 => "B",
    70..=79 => "C",
    _ => "F",
};

// match with destructuring
enum Shape {
    Circle(f64),
    Rectangle(f64, f64),
}
let area = match shape {
    Shape::Circle(r) => std::f64::consts::PI * r * r,
    Shape::Rectangle(w, h) => w * h,
};

// if let — single pattern match
if let Some(value) = optional {
    println!("{}", value);
}`,
      notes: "Rust match must be exhaustive. Use _ for the default case. if let is shorthand for single patterns.",
    },
    {
      language: "ruby",
      code: `# case/when
day = "Monday"
case day
when "Monday"
  puts "Start of week"
when "Friday"
  puts "Almost weekend"
when "Saturday", "Sunday"
  puts "Weekend!"
else
  puts "Midweek"
end

# case with ranges
score = 85
grade = case score
        when 90..100 then "A"
        when 80..89  then "B"
        when 70..79  then "C"
        else "F"
        end

# case with regex
case input
when /^\\d+$/
  puts "Number"
when /^\\w+$/
  puts "Word"
else
  puts "Unknown"
end`,
      notes: "Ruby case uses when (not case). Supports ranges, regex, and any object with ===.",
    },
    {
      language: "php",
      code: `<?php
// Traditional switch
$day = "Monday";
switch ($day) {
    case "Monday":
        echo "Start of week";
        break;
    case "Friday":
        echo "Almost weekend";
        break;
    case "Saturday":
    case "Sunday":
        echo "Weekend!";
        break;
    default:
        echo "Midweek";
}

// match expression (PHP 8+)
$result = match($day) {
    "Monday" => "Start of week",
    "Friday" => "Almost weekend",
    "Saturday", "Sunday" => "Weekend!",
    default => "Midweek",
};

// match uses === (strict comparison)
// match supports multiple values per arm
// match must be exhaustive (or have default)`,
      notes: "PHP 8+ match uses strict comparison (===) and returns a value. No break needed.",
    },
    {
      language: "c",
      code: `#include <stdio.h>

// switch (falls through without break!)
int day = 1;
switch (day) {
    case 1:
        printf("Monday\\n");
        break; // MUST break!
    case 5:
        printf("Friday\\n");
        break;
    case 6:
    case 7:
        printf("Weekend!\\n");
        break;
    default:
        printf("Other day\\n");
}

// switch only works with integers/chars
// Not strings, floats, or ranges

// Intentional fall-through for ranges
int score = 85;
switch (score / 10) {
    case 10:
    case 9:
        printf("A\\n"); break;
    case 8:
        printf("B\\n"); break;
    default:
        printf("C or below\\n");
}`,
      notes: "C switch only works with integer types. Always include break or document intentional fall-through.",
    },
    {
      language: "cpp",
      code: `// Same as C, plus C++17 additions
int day = 1;
switch (day) {
    case 1: std::cout << "Monday" << std::endl; break;
    case 5: std::cout << "Friday" << std::endl; break;
    case 6: case 7:
        std::cout << "Weekend!" << std::endl; break;
    default: std::cout << "Other" << std::endl;
}

// C++17: if with initializer + switch
switch (auto val = getValue(); val) {
    case 1: handleOne(); break;
    case 2: handleTwo(); break;
    default: handleOther(val);
}`,
      notes: "C++ switch is the same as C. C++17 adds the initializer syntax.",
    },
    {
      language: "csharp",
      code: `// Traditional switch
string day = "Monday";
switch (day) {
    case "Monday":
        Console.WriteLine("Start of week");
        break;
    case "Friday":
        Console.WriteLine("Almost weekend");
        break;
    case "Saturday":
    case "Sunday":
        Console.WriteLine("Weekend!");
        break;
    default:
        Console.WriteLine("Midweek");
        break;
}

// Switch expression (C# 8+)
string result = day switch {
    "Monday" => "Start of week",
    "Friday" => "Almost weekend",
    "Saturday" or "Sunday" => "Weekend!",
    _ => "Midweek"
};

// Pattern matching
object value = 42;
switch (value) {
    case int n when n > 0: Console.WriteLine("Positive int"); break;
    case string s: Console.WriteLine($"String: {s}"); break;
    case null: Console.WriteLine("Null"); break;
}`,
      notes: "C# 8+ switch expressions use => and are exhaustive. Pattern matching with 'when' guards.",
    },
    {
      language: "kotlin",
      code: `// when expression (Kotlin's switch replacement)
val day = "Monday"
val result = when (day) {
    "Monday" -> "Start of week"
    "Friday" -> "Almost weekend"
    "Saturday", "Sunday" -> "Weekend!"
    else -> "Midweek"
}

// when with ranges
val score = 85
val grade = when (score) {
    in 90..100 -> "A"
    in 80..89 -> "B"
    in 70..79 -> "C"
    else -> "F"
}

// when without argument (cleaner if/else)
when {
    age < 13 -> println("child")
    age < 18 -> println("teen")
    else -> println("adult")
}

// when with type checking
when (value) {
    is Int -> println("Int: $value")
    is String -> println("String: $value")
    else -> println("Other")
}`,
      notes: "Kotlin when is an expression that returns a value. Supports ranges, types, and arbitrary conditions.",
    },
    {
      language: "swift",
      code: `// switch (must be exhaustive!)
let day = "Monday"
switch day {
case "Monday":
    print("Start of week")
case "Friday":
    print("Almost weekend")
case "Saturday", "Sunday":
    print("Weekend!")
default:
    print("Midweek")
}

// Switch with ranges
let score = 85
switch score {
case 90...100: print("A")
case 80..<90:  print("B")
case 70..<80:  print("C")
default:       print("F")
}

// Switch with tuples
let point = (1, 0)
switch point {
case (0, 0): print("Origin")
case (_, 0): print("On x-axis")
case (0, _): print("On y-axis")
default:     print("Elsewhere")
}

// Switch with where
let num = 42
switch num {
case let x where x % 2 == 0: print("\\(x) is even")
default: print("odd")
}`,
      notes: "Swift switch must be exhaustive. Supports tuples, ranges, where clauses, and value binding.",
    },
    {
      language: "solidity",
      code: `// No switch in Solidity — use if/else or mappings

// if/else chain
function getGrade(uint score) public pure returns (string memory) {
    if (score >= 90) return "A";
    else if (score >= 80) return "B";
    else if (score >= 70) return "C";
    else return "F";
}

// Mapping dispatch (gas-efficient)
mapping(uint => string) public gradeMap;

function initGrades() public {
    gradeMap[90] = "A";
    gradeMap[80] = "B";
    gradeMap[70] = "C";
}`,
      notes: "Solidity has no switch statement. Use if/else chains or mappings for dispatch.",
    },
    {
      language: "bash",
      code: `# case statement
day="Monday"
case "$day" in
    "Monday")
        echo "Start of week"
        ;;
    "Friday")
        echo "Almost weekend"
        ;;
    "Saturday"|"Sunday")
        echo "Weekend!"
        ;;
    *)
        echo "Midweek"
        ;;
esac

# Pattern matching with globs
case "$filename" in
    *.jpg|*.png|*.gif) echo "Image" ;;
    *.txt|*.md)        echo "Text" ;;
    *.sh)              echo "Script" ;;
    *)                 echo "Unknown" ;;
esac

# Ranges
case "$age" in
    [0-9]|[1-9][0-9]) echo "Valid age" ;;
    *)                echo "Invalid" ;;
esac`,
      notes: "Bash case uses ;; to end each arm (no fall-through). Use | for OR patterns, * for wildcards.",
    },
  ],
  relatedConcepts: ["if-else"],
};
