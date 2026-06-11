import { Algorithm } from "../types";

export const fibonacci: Algorithm = {
  slug: "fibonacci",
  title: "Fibonacci Sequence",
  category: "algorithms",
  description: "The Fibonacci sequence starts with 0 and 1, and each subsequent number is the sum of the two preceding ones: 0, 1, 1, 2, 3, 5, 8, 13, 21, ... It appears throughout nature, mathematics, and computer science. Computing Fibonacci numbers is a classic exercise in recursion, iteration, and dynamic programming.",
  difficulty: "beginner",
  timeComplexity: "O(n) iterative / O(2^n) naive recursive / O(log n) matrix exponentiation",
  spaceComplexity: "O(1) iterative / O(n) recursive",
  mentalModel: "Think of a growing rabbit population. Each month, every mature pair produces a new pair, and newborns take one month to mature. The total pairs each month follow the Fibonacci pattern. Each number stands on the shoulders of the two before it.",
  commonMistakes: [
    "Using naive recursion without memoization — this creates O(2^n) time complexity due to redundant calculations",
    "Off-by-one errors in the sequence index — F(0)=0, F(1)=1, F(2)=1 (some definitions start at F(1)=1, F(2)=1)",
    "Integer overflow for large n — Fibonacci numbers grow exponentially (F(50) exceeds 32-bit int range)",
    "Forgetting the base cases: fib(0) = 0 and fib(1) = 1",
    "Using O(n) space when only the last two values are needed — an iterative approach with two variables suffices",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Iterative — O(n) time, O(1) space
function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;

  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

// Recursive with memoization
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 0) return 0;
  if (n === 1) return 1;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

console.log(fibonacci(10)); // 55
console.log(fibonacci(0));  // 0
console.log(fibonacci(1));  // 1`,
    },
    {
      language: "typescript",
      code: `// Iterative — O(n) time, O(1) space
function fibonacci(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;

  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}

// Recursive with memoization
function fibMemo(n: number, memo: Map<number, number> = new Map()): number {
  if (memo.has(n)) return memo.get(n)!;
  if (n <= 0) return 0;
  if (n === 1) return 1;
  const result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}

console.log(fibonacci(10)); // 55`,
    },
    {
      language: "python",
      code: `# Iterative — O(n) time, O(1) space
def fibonacci(n):
    if n <= 0:
        return 0
    if n == 1:
        return 1
    prev, curr = 0, 1
    for _ in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr

# Recursive with memoization
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):
    if n <= 0: return 0
    if n == 1: return 1
    return fib_memo(n - 1) + fib_memo(n - 2)

print(fibonacci(10))  # 55
print(fib_memo(10))   # 55`,
    },
    {
      language: "java",
      code: `// Iterative — O(n) time, O(1) space
public static long fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;

    long prev = 0, curr = 1;
    for (int i = 2; i <= n; i++) {
        long next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}

// Usage
System.out.println(fibonacci(10)); // 55
System.out.println(fibonacci(0));  // 0
System.out.println(fibonacci(1));  // 1`,
    },
    {
      language: "go",
      code: `func fibonacci(n int) int {
	if n <= 0 {
		return 0
	}
	if n == 1 {
		return 1
	}
	prev, curr := 0, 1
	for i := 2; i <= n; i++ {
		prev, curr = curr, prev+curr
	}
	return curr
}

// Usage
fmt.Println(fibonacci(10)) // 55
fmt.Println(fibonacci(0))  // 0
fmt.Println(fibonacci(1))  // 1`,
    },
    {
      language: "rust",
      code: `// Iterative — O(n) time, O(1) space
fn fibonacci(n: u64) -> u64 {
    if n <= 0 { return 0; }
    if n == 1 { return 1; }

    let (mut prev, mut curr) = (0u64, 1u64);
    for _ in 2..=n {
        let next = prev + curr;
        prev = curr;
        curr = next;
    }
    curr
}

// Usage
println!("{}", fibonacci(10)); // 55
println!("{}", fibonacci(0));  // 0
println!("{}", fibonacci(1));  // 1`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Iterative — O(n) time, O(1) space
long long fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;

    long long prev = 0, curr = 1;
    for (int i = 2; i <= n; i++) {
        long long next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}

// Usage
printf("%lld\\n", fibonacci(10)); // 55
printf("%lld\\n", fibonacci(0));  // 0
printf("%lld\\n", fibonacci(1));  // 1`,
    },
    {
      language: "csharp",
      code: `// Iterative — O(n) time, O(1) space
static long Fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;

    long prev = 0, curr = 1;
    for (int i = 2; i <= n; i++) {
        (prev, curr) = (curr, prev + curr);
    }
    return curr;
}

// Usage
Console.WriteLine(Fibonacci(10)); // 55
Console.WriteLine(Fibonacci(0));  // 0
Console.WriteLine(Fibonacci(1));  // 1`,
    },
    {
      language: "ruby",
      code: `def fibonacci(n)
  return 0 if n <= 0
  return 1 if n == 1
  prev, curr = 0, 1
  (2..n).each do
    prev, curr = curr, prev + curr
  end
  curr
end

puts fibonacci(10)  # 55
puts fibonacci(0)   # 0
puts fibonacci(1)   # 1`,
    },
    {
      language: "php",
      code: `<?php
function fibonacci($n) {
    if ($n <= 0) return 0;
    if ($n === 1) return 1;
    $prev = 0;
    $curr = 1;
    for ($i = 2; $i <= $n; $i++) {
        $next = $prev + $curr;
        $prev = $curr;
        $curr = $next;
    }
    return $curr;
}

echo fibonacci(10) . "\\n";  // 55
echo fibonacci(0) . "\\n";   // 0
echo fibonacci(1) . "\\n";   // 1`,
    },
    {
      language: "cpp",
      code: `#include <iostream>

long long fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    long long prev = 0, curr = 1;
    for (int i = 2; i <= n; i++) {
        long long next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}

// Usage
std::cout << fibonacci(10) << std::endl;  // 55
std::cout << fibonacci(0) << std::endl;   // 0
std::cout << fibonacci(1) << std::endl;   // 1`,
    },
    {
      language: "kotlin",
      code: `fun fibonacci(n: Int): Long {
    if (n <= 0) return 0
    if (n == 1) return 1
    var prev = 0L
    var curr = 1L
    for (i in 2..n) {
        val next = prev + curr
        prev = curr
        curr = next
    }
    return curr
}

// Usage
println(fibonacci(10))  // 55
println(fibonacci(0))   // 0
println(fibonacci(1))   // 1`,
    },
    {
      language: "swift",
      code: `func fibonacci(_ n: Int) -> Int {
    if n <= 0 { return 0 }
    if n == 1 { return 1 }
    var prev = 0, curr = 1
    for _ in 2...n {
        let next = prev + curr
        prev = curr
        curr = next
    }
    return curr
}

// Usage
print(fibonacci(10))  // 55
print(fibonacci(0))   // 0
print(fibonacci(1))   // 1`,
    },
    {
      language: "solidity",
      code: `// Fibonacci (practical for small n only — overflows quickly)
function fibonacci(uint n) public pure returns (uint) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    uint prev = 0;
    uint curr = 1;
    for (uint i = 2; i <= n; i++) {
        uint next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
fibonacci() {
    local n=$1
    if [ "$n" -le 0 ]; then echo 0; return; fi
    if [ "$n" -eq 1 ]; then echo 1; return; fi
    local prev=0
    local curr=1
    for ((i = 2; i <= n; i++)); do
        local next=$((prev + curr))
        prev=$curr
        curr=$next
    done
    echo "$curr"
}

fibonacci 10  # 55
fibonacci 0   # 0
fibonacci 1   # 1`,
    },
  ],
  relatedAlgorithms: ["factorial"],
};
