import { Concept } from "../types";

export const exceptionsErrorHandling: Concept = {
  slug: "exceptions-error-handling",
  title: "Exceptions & Error Handling",
  category: "error-handling",
  description: "Error handling is how programs deal with things going wrong — invalid input, missing files, network failures, or logic bugs. Good error handling makes software robust and user-friendly instead of crashing silently.",
  difficulty: "beginner",
  mentalModel: "Error handling is like a safety net under a trapeze artist. The normal flow is the performance (try). When something goes wrong, the net catches you (catch/except). Finally, you always clean up (finally), whether you fell or not.",
  commonMistakes: [
    "Catching exceptions and doing nothing (swallowing errors) — at least log them",
    "Catching too broadly (catch Exception) — catch specific errors when possible",
    "Using exceptions for normal flow control — exceptions are for exceptional situations",
    "Not cleaning up resources — use finally/with/defer/RAII for cleanup",
    "In Go, ignoring error returns — always check the error value",
    "Throwing exceptions in destructors/finalizers — can cause cascading failures",
  ],
  examples: [
    {
      language: "javascript",
      code: `// try/catch/finally
try {
  const data = JSON.parse(input);
  processData(data);
} catch (error) {
  console.error("Failed:", error.message);
} finally {
  cleanup(); // always runs
}

// Throwing errors
function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

// Custom errors
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

// Async error handling
async function fetchData() {
  try {
    const res = await fetch("/api/data");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("Fetch failed:", err);
    return null;
  }
}`,
      notes: "JS has try/catch/finally. async/await uses the same pattern. Always handle promise rejections.",
    },
    {
      language: "typescript",
      code: `// Same as JS with type narrowing in catch
try {
  const data = JSON.parse(input);
} catch (error) {
  if (error instanceof SyntaxError) {
    console.error("Invalid JSON:", error.message);
  } else if (error instanceof Error) {
    console.error("Error:", error.message);
  } else {
    console.error("Unknown error:", error);
  }
}

// Result type pattern (instead of exceptions)
type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function safeDivide(a: number, b: number): Result<number> {
  if (b === 0) return { ok: false, error: new Error("Division by zero") };
  return { ok: true, value: a / b };
}

const result = safeDivide(10, 0);
if (result.ok) {
  console.log(result.value);
} else {
  console.error(result.error.message);
}`,
      notes: "TypeScript narrows error types in catch. Consider Result types for expected failures.",
    },
    {
      language: "python",
      code: `# try/except/else/finally
try:
    data = json.loads(input)
    process(data)
except json.JSONDecodeError as e:
    print(f"Invalid JSON: {e}")
except ValueError as e:
    print(f"Bad value: {e}")
except Exception as e:
    print(f"Unexpected: {e}")
else:
    print("Success!")  # runs if no exception
finally:
    cleanup()  # always runs

# Raising exceptions
def divide(a, b):
    if b == 0:
        raise ValueError("Division by zero")
    return a / b

# Custom exceptions
class ValidationError(Exception):
    def __init__(self, message, field):
        super().__init__(message)
        self.field = field

# Context managers (with statement)
with open("file.txt") as f:
    content = f.read()
# file is automatically closed`,
      notes: "Python has try/except/else/finally. Use 'with' for resource cleanup. except Exception for catch-all.",
    },
    {
      language: "java",
      code: `// try/catch/finally
try {
    String data = new String(Files.readAllBytes(path));
    process(data);
} catch (IOException e) {
    System.err.println("IO error: " + e.getMessage());
} catch (Exception e) {
    System.err.println("Error: " + e.getMessage());
} finally {
    cleanup();
}

// try-with-resources (auto-close)
try (BufferedReader br = new BufferedReader(new FileReader("file.txt"))) {
    String line = br.readLine();
}

// Checked vs unchecked exceptions
// Checked: must declare or catch (IOException)
// Unchecked: RuntimeException subclasses

// Custom exception
class ValidationError extends Exception {
    private final String field;
    public ValidationError(String message, String field) {
        super(message);
        this.field = field;
    }
}`,
      notes: "Java has checked (must handle) and unchecked (RuntimeException) exceptions. Use try-with-resources.",
    },
    {
      language: "go",
      code: `// Go uses error values, not exceptions
result, err := doSomething()
if err != nil {
    // handle error
    return fmt.Errorf("failed: %w", err) // wrap error
}

// Multiple return with error
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

// Custom error types
type ValidationError struct {
    Field   string
    Message string
}

func (e *ValidationError) Error() string {
    return e.Field + ": " + e.Message
}

// Errors.Is and Errors.As (Go 1.13+)
if errors.Is(err, os.ErrNotExist) {
    fmt.Println("File not found")
}

var ve *ValidationError
if errors.As(err, &ve) {
    fmt.Println("Validation:", ve.Field)
}

// panic/recover (exception-like, rare usage)
defer func() {
    if r := recover(); r != nil {
        fmt.Println("Recovered:", r)
    }
}();`,
      notes: "Go prefers error values over exceptions. Use panic/recover only for truly unrecoverable situations.",
    },
    {
      language: "rust",
      code: `// Rust uses Result<T, E>, not exceptions
fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 { Err("Division by zero".into()) }
    else { Ok(a / b) }
}

// Pattern matching on Result
match divide(10.0, 0.0) {
    Ok(value) => println!("Result: {}", value),
    Err(e) => println!("Error: {}", e),
}

// ? operator (propagate errors)
fn process(path: &str) -> Result<String, std::io::Error> {
    let content = std::fs::read_to_string(path)?; // returns early on error
    Ok(content.trim().to_string())
}

// unwrap() — panics on error (use only when sure)
let value = divide(10.0, 2.0).unwrap();

// Custom error types
#[derive(Debug)]
enum AppError {
    NotFound(String),
    Validation { field: String, message: String },
    Io(std::io::Error),
}`,
      notes: "Rust uses Result<T, E> and Option<T> for error handling. ? operator propagates errors elegantly.",
    },
    {
      language: "ruby",
      code: `# begin/rescue/ensure
begin
  data = JSON.parse(input)
  process(data)
rescue JSON::ParserError => e
  puts "Invalid JSON: #{e.message}"
rescue StandardError => e
  puts "Error: #{e.message}"
ensure
  cleanup # always runs
end

# Inline rescue
value = Integer(input) rescue nil

# Raising exceptions
def divide(a, b)
  raise ZeroDivisionError, "Division by zero" if b == 0
  a.to_f / b
end

# Custom exceptions
class ValidationError < StandardError
  attr_reader :field
  def initialize(message, field)
    super(message)
    @field = field
  end
end`,
      notes: "Ruby uses begin/rescue/ensure. Inline rescue is concise but hides specific errors.",
    },
    {
      language: "php",
      code: `<?php
// try/catch/finally
try {
    $data = json_decode($input, true, 512, JSON_THROW_ON_ERROR);
    process($data);
} catch (JsonException $e) {
    echo "Invalid JSON: " . $e->getMessage();
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
} finally {
    cleanup();
}

// Throwing exceptions
function divide(float $a, float $b): float {
    if ($b == 0) {
        throw new InvalidArgumentException("Division by zero");
    }
    return $a / $b;
}

// Custom exception
class ValidationError extends Exception {
    private string $field;
    public function __construct(string $message, string $field) {
        parent::__construct($message);
        $this->field = $field;
    }
}`,
      notes: "PHP has try/catch/finally. Use JSON_THROW_ON_ERROR for better JSON error handling.",
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <string.h>

// C has no exceptions — use return codes and errno
FILE *f = fopen("file.txt", "r");
if (f == NULL) {
    printf("Error: %s\\n", strerror(errno));
    return -1;
}

// Return code convention (0=success, nonzero=error)
int result = do_something();
if (result != 0) {
    printf("Failed with code %d\\n", result);
    return result;
}

// setjmp/longjmp (exception-like, rarely used)
#include <setjmp.h>
jmp_buf env;

if (setjmp(env) == 0) {
    // try block
    risky_operation();
} else {
    // catch block (longjmp was called)
    printf("Error occurred\\n");
}

// Goto for cleanup (common pattern)
int process() {
    int *buf = malloc(100);
    if (!buf) return -1;

    FILE *f = fopen("file.txt", "r");
    if (!f) { free(buf); return -1; }

    // ... do work ...

    fclose(f);
    free(buf);
    return 0;
}`,
      notes: "C uses return codes, errno, and goto for cleanup. setjmp/longjmp for rare exception-like behavior.",
    },
    {
      language: "cpp",
      code: `// try/catch/finally (C++ has no finally — use RAII)
try {
    auto data = parse(input);
    process(data);
} catch (const std::invalid_argument& e) {
    std::cerr << "Invalid: " << e.what() << std::endl;
} catch (const std::exception& e) {
    std::cerr << "Error: " << e.what() << std::endl;
}

// RAII (Resource Acquisition Is Initialization)
{
    std::ifstream file("data.txt");
    // file is automatically closed when scope ends
}

// Custom exceptions
class ValidationError : public std::exception {
    std::string field, message;
public:
    ValidationError(std::string field, std::string msg)
        : field(std::move(field)), message(std::move(msg)) {}
    const char* what() const noexcept override {
        return message.c_str();
    }
};`,
      notes: "C++ uses RAII for cleanup (no finally). Custom exceptions inherit from std::exception.",
    },
    {
      language: "csharp",
      code: `// try/catch/finally
try {
    var data = JsonSerializer.Deserialize<Input>(input);
    Process(data);
} catch (JsonException e) {
    Console.WriteLine($"Invalid JSON: {e.Message}");
} catch (Exception e) {
    Console.WriteLine($"Error: {e.Message}");
} finally {
    Cleanup();
}

// Custom exception
class ValidationException : Exception {
    public string Field { get; }
    public ValidationException(string message, string field)
        : base(message) { Field = field; }
}

// using statement (auto-dispose)
using (var reader = new StreamReader("file.txt")) {
    var content = reader.ReadToEnd();
}

// Result pattern (alternative to exceptions)
record Result<T>(bool IsSuccess, T? Value, string? Error);`,
      notes: "C# uses try/catch/finally and 'using' for disposable resources.",
    },
    {
      language: "kotlin",
      code: `// try/catch/finally (expression!)
val result = try {
    Integer.parseInt(input)
} catch (e: NumberFormatException) {
    null // returns null on error
}

// Custom exception
class ValidationError(val field: String, message: String)
    : Exception(message)

// throw is an expression
val value = input ?: throw IllegalArgumentException("Input required")

// Result type (Kotlin stdlib)
fun divide(a: Int, b: Int): Result<Int> =
    if (b == 0) Result.failure(IllegalArgumentException("Division by zero"))
    else Result.success(a / b)

divide(10, 0).fold(
    onSuccess = { println("Result: $it") },
    onFailure = { println("Error: \${it.message}") }
)`,
      notes: "Kotlin try/catch is an expression that returns a value. Result type for functional error handling.",
    },
    {
      language: "swift",
      code: `// do/try/catch
do {
    let data = try JSONDecoder().decode(Input.self, from: input)
    process(data)
} catch is DecodingError {
    print("Invalid JSON")
} catch {
    print("Error: \\(error)")
}

// try? and try! (optional or force-unwrap)
let value = try? riskyOperation() // nil on error
let forced = try! mustWork()      // crash on error

// Custom error
enum ValidationError: Error {
    case invalidField(field: String, reason: String)
}

// throw with guard
func divide(_ a: Double, _ b: Double) throws -> Double {
    guard b != 0 else { throw ValidationError.invalidField(field: "b", reason: "cannot be zero") }
    return a / b
}`,
      notes: "Swift uses do/try/catch. try? returns Optional, try! crashes on error. Errors conform to Error protocol.",
    },
    {
      language: "solidity",
      code: `// require — revert with message if condition fails
function deposit() public payable {
    require(msg.value > 0, "Must send ETH");
    require(balances[msg.sender] + msg.value >= minDeposit, "Below minimum");
    balances[msg.sender] += msg.value;
}

// revert — explicit revert
function withdraw(uint amount) public {
    if (amount > balances[msg.sender]) {
        revert InsufficientBalance(balances[msg.sender], amount);
    }
    balances[msg.sender] -= amount;
}

// Custom errors (gas-efficient, Solidity 0.8.4+)
error InsufficientBalance(uint available, uint requested);

// try/catch (external calls only)
function safeCall(address target) public {
    try IExternal(target).doSomething() {
        // success
    } catch Error(string memory reason) {
        // revert with reason
    } catch {
        // unknown error
    }
}`,
      notes: "Solidity uses require/revert for validation. try/catch only works for external calls.",
    },
    {
      language: "bash",
      code: `# Exit codes (0=success, nonzero=error)
if ! command_that_might_fail; then
    echo "Command failed with exit code $?"
    exit 1
fi

# set -e (exit on first error)
set -e
command1
command2  # skipped if command1 fails

# trap for cleanup
cleanup() {
    rm -f "$TEMP_FILE"
}
trap cleanup EXIT

# || for error handling
mkdir -p /tmp/mydir || { echo "Failed to create dir"; exit 1; }

# Subshell error handling
(
    set -e
    risky_command1
    risky_command2
) || echo "Subshell failed"

# Checking specific exit codes
command
case $? in
    0) echo "Success" ;;
    1) echo "General error" ;;
    2) echo "Misuse" ;;
    *) echo "Unknown error" ;;
esac`,
      notes: "Bash uses exit codes (0=success). Use set -e, trap, and || for error handling.",
    },
  ],
  relatedConcepts: ["functions", "return-values"],
};
