import { Concept } from "../types";

export const classObjectBasics: Concept = {
  slug: "class-object-basics",
  title: "Class & Object Basics",
  category: "oop",
  description: "Classes are blueprints for creating objects. They bundle data (properties) and behavior (methods) together. Objects are instances of classes — they're the actual 'things' created from the blueprint.",
  difficulty: "beginner",
  mentalModel: "A class is like a cookie cutter. It defines the shape. Each cookie you make with it is an object. The cutter (class) defines what properties each cookie has (shape, size), but each cookie (object) has its own actual values (chocolate, vanilla).",
  commonMistakes: [
    "Confusing class (blueprint) with object (instance) — you create objects from classes",
    "Forgetting 'self'/'this' when referencing instance members in Python/JS/Java",
    "In Python, forgetting __init__ or mixing up __init__ vs __new__",
    "Making everything static — missing the point of object instances",
    "Not understanding that methods are just functions that belong to an object",
    "Deep inheritance hierarchies — prefer composition over inheritance",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Class declaration
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.active = true;
  }

  // Method
  greet() {
    return \`Hi, I'm \${this.name}\`;
  }

  // Getter
  get isAdult() {
    return this.age >= 18;
  }

  // Static method
  static create(name) {
    return new User(name, 0);
  }
}

// Create objects (instances)
const alice = new User("Alice", 25);
alice.greet();       // "Hi, I'm Alice"
alice.isAdult;       // true
User.create("Bob");  // Static method

// Private fields (ES2022)
class Counter {
  #count = 0;
  increment() { this.#count++; }
  get value() { return this.#count; }
}`,
      notes: "JS classes are syntactic sugar over prototypes. Use # for private fields (ES2022+).",
    },
    {
      language: "typescript",
      code: `// Typed class
class User {
  name: string;
  age: number;
  private password: string;
  protected role: string = "user";

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
    this.password = "";
  }

  greet(): string {
    return \`Hi, I'm \${this.name}\`;
  }

  get isAdult(): boolean {
    return this.age >= 18;
  }
}

// Shorthand constructor (parameter properties)
class Point {
  constructor(
    public x: number,
    public y: number
  ) {} // auto-assigns this.x, this.y
}

// Abstract class
abstract class Shape {
  abstract area(): number;
  describe(): string {
    return \`Area: \${this.area()}\`;
  }
}

// Interface implementation
interface Printable {
  print(): void;
}
class Document implements Printable {
  print() { console.log("printing"); }
}`,
      notes: "TypeScript adds access modifiers (public/private/protected), abstract classes, and interfaces.",
    },
    {
      language: "python",
      code: `# Basic class
class User:
    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age
        self._active = True  # convention: single _ = "protected"

    def greet(self) -> str:
        return f"Hi, I'm {self.name}"

    @property
    def is_adult(self) -> bool:
        return self.age >= 18

    def __str__(self) -> str:
        return f"User({self.name}, {self.age})"

# Create objects
alice = User("Alice", 25)
alice.greet()       # "Hi, I'm Alice"
alice.is_adult      # True

# Class variables (shared across instances)
class Counter:
    count = 0  # class variable

    def __init__(self):
        Counter.count += 1

# Inheritance
class Admin(User):
    def __init__(self, name: str, age: int):
        super().__init__(name, age)
        self.role = "admin"`,
      notes: "Python uses self explicitly. @property creates computed attributes. __str__ controls print().",
    },
    {
      language: "java",
      code: `// Basic class
public class User {
    private String name;
    private int age;
    private boolean active;

    // Constructor
    public User(String name, int age) {
        this.name = name;
        this.age = age;
        this.active = true;
    }

    // Getter/Setter
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    // Method
    public String greet() {
        return "Hi, I'm " + name;
    }

    // Static method
    public static User create(String name) {
        return new User(name, 0);
    }
}

// Records (Java 16+ — immutable data classes)
public record Point(int x, int y) {}

// Inheritance
public class Admin extends User {
    private String role = "admin";
}`,
      notes: "Java requires explicit getters/setters. Records (Java 16+) are concise immutable classes.",
    },
    {
      language: "go",
      code: `// Go uses structs, not classes
type User struct {
    Name   string
    Age    int
    Active bool
}

// Constructor (by convention, New<Type>)
func NewUser(name string, age int) *User {
    return &User{Name: name, Age: age, Active: true}
}

// Method (receiver)
func (u *User) Greet() string {
    return "Hi, I'm " + u.Name
}

// Value receiver (doesn't modify)
func (u User) IsAdult() bool {
    return u.Age >= 18
}

// No inheritance — use composition
type Admin struct {
    User        // embedded struct
    Role string
}

// Interface (implicit implementation)
type Greeter interface {
    Greet() string
}
// User satisfies Greeter automatically`,
      notes: "Go has no classes — use structs with methods. Interfaces are satisfied implicitly.",
    },
    {
      language: "rust",
      code: `// Struct (data)
struct User {
    name: String,
    age: u32,
    active: bool,
}

// Implementation (methods)
impl User {
    // Associated function (like static method)
    fn new(name: String, age: u32) -> Self {
        User { name, age, active: true }
    }

    // Method (borrows self)
    fn greet(&self) -> String {
        format!("Hi, I'm {}", self.name)
    }

    // Mutable method
    fn deactivate(&mut self) {
        self.active = false;
    }
}

// Usage
let mut alice = User::new("Alice".into(), 25);
alice.greet();
alice.deactivate();

// Trait (like interface)
trait Greeter {
    fn greet(&self) -> String;
}

impl Greeter for User {
    fn greet(&self) -> String {
        format!("Hello, {}!", self.name)
    }
}`,
      notes: "Rust separates data (struct) from behavior (impl). Traits define shared interfaces.",
    },
    {
      language: "ruby",
      code: `# Basic class
class User
  attr_accessor :name, :age, :active

  def initialize(name, age)
    @name = name
    @age = age
    @active = true
  end

  def greet
    "Hi, I'm #{@name}"
  end

  def adult?
    @age >= 18
  end

  # Class method
  def self.create(name)
    new(name, 0)
  end
end

# Create objects
alice = User.new("Alice", 25)
alice.greet       # "Hi, I'm Alice"
alice.adult?      # true

# Inheritance
class Admin < User
  def initialize(name, age)
    super(name, age)
    @role = "admin"
  end
end`,
      notes: "Ruby uses attr_accessor for automatic getters/setters. @ for instance variables.",
    },
    {
      language: "php",
      code: `<?php
// Basic class
class User {
    public string $name;
    private int $age;
    protected bool $active;

    public function __construct(string $name, int $age) {
        $this->name = $name;
        $this->age = $age;
        $this->active = true;
    }

    public function greet(): string {
        return "Hi, I'm {$this->name}";
    }

    public function isAdult(): bool {
        return $this->age >= 18;
    }

    // Static method
    public static function create(string $name): self {
        return new self($name, 0);
    }
}

// Readonly properties (PHP 8.1+)
class Point {
    public function __construct(
        public readonly float $x,
        public readonly float $y
    ) {}
}

// Inheritance
class Admin extends User {
    public string $role = "admin";
}`,
      notes: "PHP has typed properties, readonly, and constructor promotion (PHP 8.0+).",
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <string.h>

// C has no classes — use structs + functions
typedef struct {
    char name[50];
    int age;
    int active;
} User;

// "Constructor"
User user_create(const char *name, int age) {
    User u;
    strncpy(u.name, name, sizeof(u.name) - 1);
    u.age = age;
    u.active = 1;
    return u;
}

// "Method" (pass struct as first arg)
const char *user_greet(User *u) {
    // Note: can't return formatted string easily in C
    printf("Hi, I'm %s\\n", u->name);
    return u->name;
}

int user_is_adult(User *u) {
    return u->age >= 18;
}

// Usage
User alice = user_create("Alice", 25);
user_greet(&alice);`,
      notes: "C simulates OOP with structs and functions that take struct pointers.",
    },
    {
      language: "cpp",
      code: `// Basic class
class User {
private:
    std::string name;
    int age;
    bool active;

public:
    User(std::string name, int age)
        : name(std::move(name)), age(age), active(true) {}

    std::string greet() const {
        return "Hi, I'm " + name;
    }

    bool isAdult() const { return age >= 18; }

    // Static
    static User create(const std::string& name) {
        return User(name, 0);
    }
};

// Inheritance
class Admin : public User {
    std::string role;
public:
    Admin(const std::string& name, int age)
        : User(name, age), role("admin") {}
};

// Struct (public by default)
struct Point {
    int x, y;
};`,
      notes: "C++ classes have access modifiers, constructors with initializer lists, and inheritance.",
    },
    {
      language: "csharp",
      code: `// Basic class
public class User {
    public string Name { get; set; }
    public int Age { get; set; }
    public bool Active { get; set; } = true;

    public User(string name, int age) {
        Name = name;
        Age = age;
    }

    public string Greet() => $"Hi, I'm {Name}";
    public bool IsAdult => Age >= 18;

    // Static
    public static User Create(string name) => new(name, 0);
}

// Record (C# 9+ — immutable data)
public record Point(double X, double Y);

// Inheritance
public class Admin : User {
    public string Role { get; } = "admin";
    public Admin(string name, int age) : base(name, age) { }
}`,
      notes: "C# has properties, records, and clean inheritance syntax.",
    },
    {
      language: "kotlin",
      code: `// Data class (concise)
data class User(
    val name: String,
    var age: Int,
    var active: Boolean = true
) {
    fun greet() = "Hi, I'm $name"
    val isAdult get() = age >= 18
}

// Create objects (no 'new' keyword)
val alice = User("Alice", 25)
alice.greet()       // "Hi, I'm Alice"

// Inheritance
open class Animal(val name: String)
class Dog(name: String) : Animal(name)

// Interface
interface Greeter {
    fun greet(): String
}

// Companion object (like static)
class User {
    companion object {
        fun create(name: String) = User(name, 0)
    }
}`,
      notes: "Kotlin data classes auto-generate equals, hashCode, toString, and copy. No 'new' keyword.",
    },
    {
      language: "swift",
      code: `// Basic class
class User {
    let name: String
    var age: Int
    var active: Bool = true

    init(name: String, age: Int) {
        self.name = name
        self.age = age
    }

    func greet() -> String {
        return "Hi, I'm \\(name)"
    }

    var isAdult: Bool { age >= 18 }
}

// Struct (preferred for simple data)
struct Point {
    let x: Double
    let y: Double
}

// Protocol (like interface)
protocol Greeter {
    func greet() -> String
}

// Inheritance
class Admin: User {
    let role: String = "admin"
}`,
      notes: "Swift prefers structs over classes. Classes use reference semantics, structs use value semantics.",
    },
    {
      language: "solidity",
      code: `// Contract (Solidity's class)
contract User {
    string public name;
    uint public age;
    bool public active;

    constructor(string memory _name, uint _age) {
        name = _name;
        age = _age;
        active = true;
    }

    function greet() public view returns (string memory) {
        return string(abi.encodePacked("Hi, I'm ", name));
    }

    function isAdult() public view returns (bool) {
        return age >= 18;
    }
}

// Inheritance
contract Admin is User {
    string public role;

    constructor(string memory _name, uint _age)
        User(_name, _age)
    {
        role = "admin";
    }
}`,
      notes: "Solidity contracts are like classes deployed on the blockchain. State variables cost gas.",
    },
    {
      language: "bash",
      code: `# Bash has no classes — use functions + global variables

# Simulate a "User" with associative array
declare -A user

create_user() {
    local name="$1" age="$2"
    user[name]="$name"
    user[age]="$age"
    user[active]="true"
}

greet_user() {
    echo "Hi, I'm \${user[name]}"
}

is_adult() {
    [ "\${user[age]}" -ge 18 ]
}

# Usage
create_user "Alice" 25
greet_user          # "Hi, I'm Alice"
is_adult && echo "adult"

# Alternative: use files or temp files for "objects"
# Bash is not designed for OOP`,
      notes: "Bash has no OOP. Use associative arrays and functions for simple data structures.",
    },
  ],
  relatedConcepts: ["functions", "interfaces-protocols"],
};
