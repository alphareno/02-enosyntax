import { Algorithm } from "../types";

export const factorial: Algorithm = {
  slug: "factorial",
  title: "Factorial",
  category: "algorithms",
  description: "The factorial of a non-negative integer n (written as n!) is the product of all positive integers less than or equal to n. It is defined recursively: 0! = 1 and n! = n * (n-1)!. Factorials appear frequently in combinatorics, probability, and mathematical analysis.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1) iterative / O(n) recursive",
  mentalModel: "Think of factorial as a chain of multiplications. 5! means 'multiply 5 by every number counting down to 1': 5 * 4 * 3 * 2 * 1 = 120. Each step reduces the problem by one until you hit the base case of 1.",
  commonMistakes: [
    "Forgetting the base case — 0! = 1, not 0. Without this, recursive implementations will loop forever or return 0",
    "Stack overflow with recursive approach on large inputs — use iteration or tail-call optimization for n > ~1000",
    "Integer overflow — factorials grow extremely fast (13! overflows a 32-bit int, 21! overflows a 64-bit int)",
    "Using floating-point arithmetic unnecessarily, which can introduce precision errors for large values",
    "Not handling negative inputs — factorial is undefined for negative numbers",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Iterative
function factorial(n) {
  if (n < 0) throw new Error("Undefined for negative numbers");
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Recursive
function factorialRecursive(n) {
  if (n < 0) throw new Error("Undefined for negative numbers");
  if (n <= 1) return 1;
  return n * factorialRecursive(n - 1);
}

console.log(factorial(5));  // 120
console.log(factorial(0));  // 1
console.log(factorial(10)); // 3628800`,
    },
    {
      language: "typescript",
      code: `// Iterative
function factorial(n: number): number {
  if (n < 0) throw new Error("Undefined for negative numbers");
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Recursive
function factorialRecursive(n: number): number {
  if (n < 0) throw new Error("Undefined for negative numbers");
  if (n <= 1) return 1;
  return n * factorialRecursive(n - 1);
}

console.log(factorial(5));  // 120
console.log(factorial(0));  // 1`,
    },
    {
      language: "python",
      code: `# Iterative
def factorial(n):
    if n < 0:
        raise ValueError("Undefined for negative numbers")
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

# Recursive
def factorial_recursive(n):
    if n < 0:
        raise ValueError("Undefined for negative numbers")
    if n <= 1:
        return 1
    return n * factorial_recursive(n - 1)

# Built-in
import math
print(math.factorial(5))  # 120

print(factorial(5))   # 120
print(factorial(0))   # 1`,
    },
    {
      language: "java",
      code: `// Iterative
public static long factorial(int n) {
    if (n < 0) throw new IllegalArgumentException("Undefined for negative numbers");
    long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Recursive
public static long factorialRecursive(int n) {
    if (n < 0) throw new IllegalArgumentException("Undefined for negative numbers");
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

// Usage
System.out.println(factorial(5));  // 120
System.out.println(factorial(0));  // 1`,
    },
    {
      language: "go",
      code: `func factorial(n int) (int, error) {
	if n < 0 {
		return 0, fmt.Errorf("undefined for negative numbers")
	}
	result := 1
	for i := 2; i <= n; i++ {
		result *= i
	}
	return result, nil
}

// Recursive
func factorialRecursive(n int) int {
	if n <= 1 {
		return 1
	}
	return n * factorialRecursive(n-1)
}

// Usage
fmt.Println(factorial(5))              // 120 <nil>
fmt.Println(factorialRecursive(5))     // 120`,
    },
    {
      language: "rust",
      code: `// Iterative
fn factorial(n: u64) -> u64 {
    (1..=n).product()
}

// Recursive
fn factorial_recursive(n: u64) -> u64 {
    if n <= 1 { 1 } else { n * factorial_recursive(n - 1) }
}

// Usage
println!("{}", factorial(5));           // 120
println!("{}", factorial(0));           // 1
println!("{}", factorial_recursive(10)); // 3628800`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Iterative
long long factorial(int n) {
    if (n < 0) return -1; // error
    long long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Recursive
long long factorial_recursive(int n) {
    if (n <= 1) return 1;
    return n * factorial_recursive(n - 1);
}

// Usage
printf("%lld\\n", factorial(5));           // 120
printf("%lld\\n", factorial(0));           // 1
printf("%lld\\n", factorial_recursive(10)); // 3628800`,
    },
    {
      language: "csharp",
      code: `// Iterative
static long Factorial(int n) {
    if (n < 0) throw new ArgumentException("Undefined for negative numbers");
    long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Recursive
static long FactorialRecursive(int n) {
    if (n < 0) throw new ArgumentException("Undefined for negative numbers");
    if (n <= 1) return 1;
    return n * FactorialRecursive(n - 1);
}

// Usage
Console.WriteLine(Factorial(5));  // 120
Console.WriteLine(Factorial(0));  // 1`,
    },
    {
      language: "ruby",
      code: `# Iterative
def factorial(n)
  raise ArgumentError, "Undefined for negative numbers" if n < 0
  (1..n).inject(1, :*)
end

# Recursive
def factorial_recursive(n)
  raise ArgumentError, "Undefined for negative numbers" if n < 0
  return 1 if n <= 1
  n * factorial_recursive(n - 1)
end

puts factorial(5)           # 120
puts factorial(0)           # 1
puts factorial_recursive(10) # 3628800`,
    },
    {
      language: "php",
      code: `<?php
// Iterative
function factorial($n) {
    if ($n < 0) throw new InvalidArgumentException("Undefined for negative numbers");
    $result = 1;
    for ($i = 2; $i <= $n; $i++) {
        $result *= $i;
    }
    return $result;
}

// Recursive
function factorialRecursive($n) {
    if ($n < 0) throw new InvalidArgumentException("Undefined for negative numbers");
    if ($n <= 1) return 1;
    return $n * factorialRecursive($n - 1);
}

echo factorial(5) . "\\n";           // 120
echo factorial(0) . "\\n";           # 1
echo factorialRecursive(10) . "\\n"; # 3628800`,
    },
    {
      language: "cpp",
      code: `#include <iostream>

// Iterative
long long factorial(int n) {
    if (n < 0) return -1;
    long long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Recursive
long long factorialRecursive(int n) {
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

// Usage
std::cout << factorial(5) << std::endl;           // 120
std::cout << factorial(0) << std::endl;           // 1
std::cout << factorialRecursive(10) << std::endl; // 3628800`,
    },
    {
      language: "kotlin",
      code: `// Iterative
fun factorial(n: Int): Long {
    require(n >= 0) { "Undefined for negative numbers" }
    var result = 1L
    for (i in 2..n) result *= i
    return result
}

// Recursive
fun factorialRecursive(n: Int): Long {
    require(n >= 0) { "Undefined for negative numbers" }
    if (n <= 1) return 1L
    return n * factorialRecursive(n - 1)
}

// Usage
println(factorial(5))           // 120
println(factorial(0))           // 1
println(factorialRecursive(10)) // 3628800`,
    },
    {
      language: "swift",
      code: `// Iterative
func factorial(_ n: Int) -> Int {
    precondition(n >= 0, "Undefined for negative numbers")
    var result = 1
    for i in 2...n { result *= i }
    return result
}

// Recursive
func factorialRecursive(_ n: Int) -> Int {
    precondition(n >= 0, "Undefined for negative numbers")
    if n <= 1 { return 1 }
    return n * factorialRecursive(n - 1)
}

// Usage
print(factorial(5))           // 120
print(factorial(0))           // 1
print(factorialRecursive(10)) // 3628800`,
    },
    {
      language: "solidity",
      code: `// Factorial (practical for small n only — results grow extremely fast)
function factorial(uint n) public pure returns (uint) {
    uint result = 1;
    for (uint i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
factorial() {
    local n=$1
    if [ "$n" -lt 0 ]; then echo "Undefined"; return; fi
    local result=1
    for ((i = 2; i <= n; i++)); do
        result=$((result * i))
    done
    echo "$result"
}

factorial 5   # 120
factorial 0   # 1
factorial 10  # 3628800`,
    },
  ],
  relatedAlgorithms: ["fibonacci"],
};
