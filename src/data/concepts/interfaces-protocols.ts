import { Concept } from "../types";

export const interfacesProtocols: Concept = {
  slug: "interfaces-protocols",
  title: "Interfaces & Protocols",
  category: "oop",
  description: "Interfaces define a contract — they say 'anything that implements me must have these methods.' They let you write code that works with any type that satisfies the contract, without knowing the concrete type. This is the foundation of polymorphism.",
  difficulty: "beginner",
  mentalModel: "An interface is like a job description. It lists required skills (methods) but doesn't say how to do them. Any person (class) who has those skills can fill the role. The company (your code) doesn't care who fills it, as long as they can do the work.",
  commonMistakes: [
    "Making interfaces too large — keep them focused (Interface Segregation Principle)",
    "Confusing interface (contract) with abstract class (partial implementation)",
    "In Python, forgetting that interfaces are implicit (duck typing) — no interface keyword needed",
    "Overusing inheritance when interface implementation would be cleaner",
    "In Go, not understanding that interfaces are satisfied implicitly — no 'implements' keyword",
    "Creating interfaces with only one implementation — premature abstraction",
  ],
  examples: [
    {
      language: "javascript",
      code: `// JS has no formal interfaces — use duck typing
// "If it walks like a duck and quacks like a duck..."

// Convention: document expected shape
/**
 * @typedef {Object} Greeter
 * @property {(name: string) => string} greet
 */

// Any object with a greet method works
function processGreeter(greeter) {
  return greeter.greet("World");
}

// TypeScript would be:
// interface Greeter { greet(name: string): string; }

// Symbol.hasInstance for runtime checks
class Printable {
  static [Symbol.hasInstance](obj) {
    return typeof obj.print === "function";
  }
}`,
      notes: "JS uses duck typing — if an object has the right methods, it works. TypeScript adds formal interfaces.",
    },
    {
      language: "typescript",
      code: `// Interface definition
interface Greeter {
  greet(name: string): string;
}

interface Printable {
  print(): void;
}

// Implementing interfaces
class User implements Greeter, Printable {
  constructor(private name: string) {}

  greet(name: string): string {
    return \`Hello \${name}, I'm \${this.name}\`;
  }

  print(): void {
    console.log(this.name);
  }
}

// Interface as type
function processGreeter(g: Greeter) {
  return g.greet("World");
}

// Extending interfaces
interface Admin extends Greeter {
  ban(user: string): void;
}

// Interface for objects
interface Point {
  readonly x: number;
  readonly y: number;
}

// Optional properties
interface Config {
  host: string;
  port?: number;
}`,
      notes: "TypeScript interfaces define contracts for classes and object shapes. Use extends for inheritance.",
    },
    {
      language: "python",
      code: `# Python uses duck typing — no formal interface needed
# Any object with the right methods works

class User:
    def __init__(self, name: str):
        self.name = name

    def greet(self, other: str) -> str:
        return f"Hello {other}, I'm {self.name}"

# This works with any object that has greet()
def process(obj):
    return obj.greet("World")

# For formal contracts, use ABC (Abstract Base Class)
from abc import ABC, abstractmethod

class Greeter(ABC):
    @abstractmethod
    def greet(self, name: str) -> str:
        pass

class Admin(Greeter):
    def greet(self, name: str) -> str:
        return f"Admin greets {name}"

# Protocol (Python 3.8+ — structural typing)
from typing import Protocol

class Printable(Protocol):
    def print(self) -> None: ...

# Any class with a print() method satisfies Printable`,
      notes: "Python prefers duck typing. Use ABC for enforced contracts, Protocol for structural typing.",
    },
    {
      language: "java",
      code: `// Interface definition
interface Greeter {
    String greet(String name);

    // Default method (Java 8+)
    default String greetFormally(String name) {
        return "Dear " + name + ", " + greet(name);
    }
}

interface Printable {
    void print();
}

// Implementing interfaces
class User implements Greeter, Printable {
    private String name;

    public User(String name) {
        this.name = name;
    }

    @Override
    public String greet(String name) {
        return "Hello " + name + ", I'm " + this.name;
    }

    @Override
    public void print() {
        System.out.println(name);
    }
}

// Interface as type
void process(Greeter g) {
    System.out.println(g.greet("World"));
}

// Functional interface (single method — can use lambda)
interface Transformer<T, R> {
    R transform(T input);
}`,
      notes: "Java interfaces support default methods (8+) and static methods (9+). Functional interfaces enable lambdas.",
    },
    {
      language: "go",
      code: `// Interface definition
type Greeter interface {
    Greet(name string) string
}

type Printer interface {
    Print()
}

// No 'implements' keyword — implicit satisfaction
type User struct {
    Name string
}

// User satisfies Greeter automatically
func (u User) Greet(name string) string {
    return "Hello " + name + ", I'm " + u.Name
}

// Interface composition
type Admin interface {
    Greeter
    Printer
    Ban(user string)
}

// Empty interface (accepts anything)
func process(val interface{}) {
    // Type switch to handle different types
    switch v := val.(type) {
    case string:
        fmt.Println("String:", v)
    case int:
        fmt.Println("Int:", v)
    }
}

// Small interfaces are idiomatic in Go
// io.Reader, io.Writer — single method each`,
      notes: "Go interfaces are implicit — no 'implements' keyword. Keep interfaces small (1-2 methods).",
    },
    {
      language: "rust",
      code: `// Trait (Rust's interface)
trait Greeter {
    fn greet(&self, name: &str) -> String;

    // Default implementation
    fn greet_formally(&self, name: &str) -> String {
        format!("Dear {}, {}", name, self.greet(name))
    }
}

trait Printable {
    fn print(&self);
}

// Implement traits
struct User {
    name: String,
}

impl Greeter for User {
    fn greet(&self, name: &str) -> String {
        format!("Hello {}, I'm {}", name, self.name)
    }
}

impl Printable for User {
    fn print(&self) {
        println!("{}", self.name);
    }
}

// Trait bounds (generics with constraints)
fn process<T: Greeter + Printable>(item: &T) {
    item.print();
    println!("{}", item.greet("World"));
}

// dyn — dynamic dispatch
fn process_dynamic(item: &dyn Greeter) {
    println!("{}", item.greet("World"));
}`,
      notes: "Rust traits are like interfaces with default implementations. Use impl Trait or dyn Trait for polymorphism.",
    },
    {
      language: "ruby",
      code: `# Ruby uses duck typing — no formal interface
# Any object with the right methods works

module Greeter
  def greet(name)
    raise NotImplementedError
  end
end

module Printable
  def print
    raise NotImplementedError
  end
end

class User
  include Greeter
  include Printable

  def initialize(name)
    @name = name
  end

  def greet(name)
    "Hello #{name}, I'm #{@name}"
  end

  def print
    puts @name
  end
end

# Duck typing in practice
def process(obj)
  obj.greet("World") if obj.respond_to?(:greet)
end`,
      notes: "Ruby uses modules for shared behavior (mixins) and duck typing for polymorphism.",
    },
    {
      language: "php",
      code: `<?php
// Interface definition
interface Greeter {
    public function greet(string $name): string;
}

interface Printable {
    public function print(): void;
}

// Implementing interfaces
class User implements Greeter, Printable {
    public function __construct(private string $name) {}

    public function greet(string $name): string {
        return "Hello $name, I'm {$this->name}";
    }

    public function print(): void {
        echo $this->name;
    }
}

// Interface as type hint
function process(Greeter $g): string {
    return $g->greet("World");
}

// Extending interfaces
interface Admin extends Greeter {
    public function ban(string $user): void;
}`,
      notes: "PHP interfaces use the 'implements' keyword. Classes can implement multiple interfaces.",
    },
    {
      language: "c",
      code: `// C has no interfaces — use function pointers in structs

// Define a "vtable" (virtual function table)
typedef struct {
    void (*greet)(void *self, const char *name);
    void (*print)(void *self);
} GreeterVtbl;

typedef struct {
    const GreeterVtbl *vtable;
    char name[50];
} User;

void user_greet(void *self, const char *name) {
    User *u = (User *)self;
    printf("Hello %s, I'm %s\\n", name, u->name);
}

void user_print(void *self) {
    User *u = (User *)self;
    printf("%s\\n", u->name);
}

const GreeterVtbl user_vtable = {
    .greet = user_greet,
    .print = user_print,
};

// Usage
User alice = { .vtable = &user_vtable };
strncpy(alice.name, "Alice", 49);
alice.vtable->greet(&alice, "World");`,
      notes: "C simulates interfaces with function pointer tables (vtables). This is how C++ works internally.",
    },
    {
      language: "cpp",
      code: `// Abstract class (C++ interface)
class Greeter {
public:
    virtual ~Greeter() = default;
    virtual std::string greet(const std::string& name) = 0; // pure virtual

    // Default implementation
    virtual std::string greetFormally(const std::string& name) {
        return "Dear " + name + ", " + greet(name);
    }
};

class Printable {
public:
    virtual ~Printable() = default;
    virtual void print() const = 0;
};

// Multiple inheritance
class User : public Greeter, public Printable {
    std::string name;
public:
    User(std::string name) : name(std::move(name)) {}

    std::string greet(const std::string& name) override {
        return "Hello " + name + ", I'm " + this->name;
    }

    void print() const override {
        std::cout << name << std::endl;
    }
};`,
      notes: "C++ uses abstract classes with pure virtual functions as interfaces. Use override keyword.",
    },
    {
      language: "csharp",
      code: `// Interface definition
interface IGreeter {
    string Greet(string name);

    // Default implementation (C# 8+)
    string GreetFormally(string name) =>
        $"Dear {name}, {Greet(name)}";
}

interface IPrintable {
    void Print();
}

// Implementing interfaces
class User : IGreeter, IPrintable {
    public string Name { get; }

    public User(string name) => Name = name;

    public string Greet(string name) =>
        $"Hello {name}, I'm {Name}";

    public void Print() => Console.WriteLine(Name);
}

// Interface as type
void Process(IGreeter g) {
    Console.WriteLine(g.Greet("World"));
}

// Extending interfaces
interface IAdmin : IGreeter {
    void Ban(string user);
}`,
      notes: "C# interfaces support default implementations (8+), properties, and events.",
    },
    {
      language: "kotlin",
      code: `// Interface definition
interface Greeter {
    fun greet(name: String): String

    // Default implementation
    fun greetFormally(name: String): String =
        "Dear $name, \${greet(name)}"
}

interface Printable {
    fun print()
}

// Implementing interfaces
class User(val name: String) : Greeter, Printable {
    override fun greet(name: String): String =
        "Hello $name, I'm $this.name"

    override fun print() = println(name)
}

// Interface as type
fun process(g: Greeter) {
    println(g.greet("World"))
}

// Properties in interfaces
interface Named {
    val name: String
}`,
      notes: "Kotlin interfaces support default implementations and property declarations.",
    },
    {
      language: "swift",
      code: `// Protocol (Swift's interface)
protocol Greeter {
    func greet(name: String) -> String

    // Default implementation via extension
}

extension Greeter {
    func greetFormally(name: String) -> String {
        return "Dear \(name), \(greet(name: name))"
    }
}

protocol Printable {
    func print()
}

// Conforming to protocols
class User: Greeter, Printable {
    let name: String
    init(name: String) { self.name = name }

    func greet(name: String) -> String {
        return "Hello \(name), I'm \(self.name)"
    }
    func print() { Swift.print(name) }
}

// Protocol as type
func process(_ g: Greeter) {
    print(g.greet(name: "World"))
}

// Protocol composition
func processAll(_ item: Greeter & Printable) {
    item.print()
}`,
      notes: "Swift protocols are like interfaces. Use extensions for default implementations. & for composition.",
    },
    {
      language: "solidity",
      code: `// Interface (Solidity)
interface IGreeter {
    function greet(string memory name) external view returns (string memory);
}

interface IPrintable {
    function print() external;
}

// Implementing interfaces
contract User is IGreeter, IPrintable {
    string public name;

    constructor(string memory _name) {
        name = _name;
    }

    function greet(string memory name) external view override returns (string memory) {
        return string(abi.encodePacked("Hello ", name, ", I'm ", name));
    }

    function print() external view override {
        // emit event or return
    }
}

// Interface for ERC standards
interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}`,
      notes: "Solidity interfaces are used extensively for token standards (ERC-20, ERC-721).",
    },
    {
      language: "bash",
      code: `# Bash has no interfaces — use conventions

# Convention: document expected functions
# greet(name) -> string
# print() -> void

# "Implementation" is just having the function
greet() {
    echo "Hello, $1, I'm $USER_NAME"
}

print_user() {
    echo "$USER_NAME"
}

# Check if function exists (runtime "interface check")
if declare -f greet > /dev/null 2>&1; then
    greet "World"
fi

# Bash is not designed for OOP patterns
# Use it for scripts, not complex architectures`,
      notes: "Bash has no interface support. Use conventions and function existence checks.",
    },
  ],
  relatedConcepts: ["class-object-basics", "functions"],
};
