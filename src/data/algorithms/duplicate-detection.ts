import { Algorithm } from "../types";

export const duplicateDetection: Algorithm = {
  slug: "duplicate-detection",
  title: "Duplicate Detection",
  category: "algorithms",
  description: "Duplicate detection determines whether a collection contains any repeated elements. The simplest approach uses a hash set to track seen elements, achieving O(n) time. Alternative approaches include sorting first (O(n log n)) or brute-force comparison (O(n^2)).",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  mentalModel: "Imagine checking attendance at a door. Each person who enters gives you their name. You keep a list of everyone who has already arrived. If someone gives you a name you've seen before, you've found a duplicate. The list of names is your hash set.",
  commonMistakes: [
    "Using a nested loop O(n^2) approach when a hash set gives O(n) — only acceptable for teaching or tiny datasets",
    "Forgetting that the hash set approach trades space for time — it uses O(n) extra memory",
    "Sorting the array to find duplicates but modifying the original array without realizing it",
    "Not considering what counts as a duplicate — are 1 and 1.0 the same? Is 'A' the same as 'a'?",
    "Returning true/false when the problem asks for which elements are duplicated or how many times",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Using Set — O(n) time, O(n) space
function hasDuplicates(arr) {
  const seen = new Set();
  for (const val of arr) {
    if (seen.has(val)) return true;
    seen.add(val);
  }
  return false;
}

// Find all duplicates
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  for (const val of arr) {
    if (seen.has(val)) duplicates.add(val);
    seen.add(val);
  }
  return [...duplicates];
}

console.log(hasDuplicates([1, 2, 3, 4]));      // false
console.log(hasDuplicates([1, 2, 3, 2]));      // true
console.log(findDuplicates([1, 2, 3, 2, 4, 3])); // [2, 3]`,
    },
    {
      language: "typescript",
      code: `// Using Set — O(n) time, O(n) space
function hasDuplicates<T>(arr: T[]): boolean {
  const seen = new Set<T>();
  for (const val of arr) {
    if (seen.has(val)) return true;
    seen.add(val);
  }
  return false;
}

// Find all duplicates
function findDuplicates<T>(arr: T[]): T[] {
  const seen = new Set<T>();
  const duplicates = new Set<T>();
  for (const val of arr) {
    if (seen.has(val)) duplicates.add(val);
    seen.add(val);
  }
  return [...duplicates];
}

console.log(hasDuplicates([1, 2, 3, 4]));      // false
console.log(hasDuplicates([1, 2, 3, 2]));      // true`,
    },
    {
      language: "python",
      code: `# Using set — O(n) time, O(n) space
def has_duplicates(arr):
    seen = set()
    for val in arr:
        if val in seen:
            return True
        seen.add(val)
    return False

# Find all duplicates
def find_duplicates(arr):
    seen = set()
    duplicates = set()
    for val in arr:
        if val in seen:
            duplicates.add(val)
        seen.add(val)
    return list(duplicates)

print(has_duplicates([1, 2, 3, 4]))      # False
print(has_duplicates([1, 2, 3, 2]))      # True
print(find_duplicates([1, 2, 3, 2, 4, 3])) # [2, 3]`,
    },
    {
      language: "java",
      code: `// Using HashSet — O(n) time, O(n) space
public static boolean hasDuplicates(int[] arr) {
    Set<Integer> seen = new HashSet<>();
    for (int val : arr) {
        if (!seen.add(val)) return true; // add returns false if exists
    }
    return false;
}

// Find all duplicates
public static List<Integer> findDuplicates(int[] arr) {
    Set<Integer> seen = new HashSet<>();
    Set<Integer> duplicates = new HashSet<>();
    for (int val : arr) {
        if (!seen.add(val)) duplicates.add(val);
    }
    return new ArrayList<>(duplicates);
}

// Usage
System.out.println(hasDuplicates(new int[]{1, 2, 3, 4})); // false
System.out.println(hasDuplicates(new int[]{1, 2, 3, 2})); // true`,
    },
    {
      language: "go",
      code: `func hasDuplicates(arr []int) bool {
	seen := make(map[int]bool)
	for _, val := range arr {
		if seen[val] {
			return true
		}
		seen[val] = true
	}
	return false
}

// Find all duplicates
func findDuplicates(arr []int) []int {
	seen := make(map[int]bool)
	dupSet := make(map[int]bool)
	for _, val := range arr {
		if seen[val] {
			dupSet[val] = true
		}
		seen[val] = true
	}
	dups := make([]int, 0, len(dupSet))
	for val := range dupSet {
		dups = append(dups, val)
	}
	return dups
}

// Usage
fmt.Println(hasDuplicates([]int{1, 2, 3, 4})) // false
fmt.Println(hasDuplicates([]int{1, 2, 3, 2})) // true`,
    },
    {
      language: "rust",
      code: `use std::collections::HashSet;

fn has_duplicates(arr: &[i32]) -> bool {
    let mut seen = HashSet::new();
    for &val in arr {
        if !seen.insert(val) {
            return true; // insert returns false if already present
        }
    }
    false
}

// Find all duplicates
fn find_duplicates(arr: &[i32]) -> Vec<i32> {
    let mut seen = HashSet::new();
    let mut duplicates = HashSet::new();
    for &val in arr {
        if !seen.insert(val) {
            duplicates.insert(val);
        }
    }
    duplicates.into_iter().collect()
}

// Usage
println!("{}", has_duplicates(&[1, 2, 3, 4])); // false
println!("{}", has_duplicates(&[1, 2, 3, 2])); // true`,
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <stdbool.h>

// Simple approach using a visited array (assumes values in range [0, max_val])
bool has_duplicates(int arr[], int len, int max_val) {
    bool seen[max_val + 1];
    for (int i = 0; i <= max_val; i++) seen[i] = false;

    for (int i = 0; i < len; i++) {
        if (seen[arr[i]]) return true;
        seen[arr[i]] = true;
    }
    return false;
}

// General approach using nested loops — O(n^2) but works for any value range
bool has_duplicates_general(int arr[], int len) {
    for (int i = 0; i < len; i++) {
        for (int j = i + 1; j < len; j++) {
            if (arr[i] == arr[j]) return true;
        }
    }
    return false;
}

// Usage
int data[] = {1, 2, 3, 2};
printf("%d\\n", has_duplicates(data, 4, 4));     // 1 (true)
printf("%d\\n", has_duplicates_general(data, 4)); // 1 (true)`,
    },
    {
      language: "csharp",
      code: `// Using HashSet — O(n) time, O(n) space
static bool HasDuplicates<T>(T[] arr) {
    var seen = new HashSet<T>();
    foreach (var val in arr) {
        if (!seen.Add(val)) return true;
    }
    return false;
}

// Find all duplicates
static List<T> FindDuplicates<T>(T[] arr) {
    var seen = new HashSet<T>();
    var duplicates = new HashSet<T>();
    foreach (var val in arr) {
        if (!seen.Add(val)) duplicates.Add(val);
    }
    return duplicates.ToList();
}

// Usage
Console.WriteLine(HasDuplicates(new[] {1, 2, 3, 4})); // False
Console.WriteLine(HasDuplicates(new[] {1, 2, 3, 2})); // True`,
    },
    {
      language: "ruby",
      code: `def has_duplicates(arr)
  seen = Set.new
  arr.each do |val|
    return true if seen.include?(val)
    seen.add(val)
  end
  false
end

def find_duplicates(arr)
  seen = Set.new
  duplicates = Set.new
  arr.each do |val|
    duplicates.add(val) if seen.include?(val)
    seen.add(val)
  end
  duplicates.to_a
end

puts has_duplicates([1, 2, 3, 4])      # false
puts has_duplicates([1, 2, 3, 2])      # true
puts find_duplicates([1, 2, 3, 2, 4, 3]).inspect  # [2, 3]`,
    },
    {
      language: "php",
      code: `<?php
function hasDuplicates($arr) {
    $seen = [];
    foreach ($arr as $val) {
        if (isset($seen[$val])) return true;
        $seen[$val] = true;
    }
    return false;
}

function findDuplicates($arr) {
    $seen = [];
    $duplicates = [];
    foreach ($arr as $val) {
        if (isset($seen[$val]) && !in_array($val, $duplicates)) {
            $duplicates[] = $val;
        }
        $seen[$val] = true;
    }
    return $duplicates;
}

var_dump(hasDuplicates([1, 2, 3, 4]));  // bool(false)
var_dump(hasDuplicates([1, 2, 3, 2]));  // bool(true)
print_r(findDuplicates([1, 2, 3, 2, 4, 3]));  // [2, 3]`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>
#include <unordered_set>

bool hasDuplicates(const std::vector<int>& arr) {
    std::unordered_set<int> seen;
    for (int val : arr) {
        if (!seen.insert(val).second) return true;
    }
    return false;
}

std::vector<int> findDuplicates(const std::vector<int>& arr) {
    std::unordered_set<int> seen;
    std::unordered_set<int> dupes;
    for (int val : arr) {
        if (!seen.insert(val).second) dupes.insert(val);
    }
    return std::vector<int>(dupes.begin(), dupes.end());
}

// Usage
std::cout << std::boolalpha << hasDuplicates({1, 2, 3, 4}) << std::endl;  // false
std::cout << std::boolalpha << hasDuplicates({1, 2, 3, 2}) << std::endl;  // true`,
    },
    {
      language: "kotlin",
      code: `fun hasDuplicates(arr: IntArray): Boolean {
    val seen = mutableSetOf<Int>()
    for (val_ in arr) {
        if (!seen.add(val_)) return true
    }
    return false
}

fun findDuplicates(arr: IntArray): List<Int> {
    val seen = mutableSetOf<Int>()
    val duplicates = mutableSetOf<Int>()
    for (val_ in arr) {
        if (!seen.add(val_)) duplicates.add(val_)
    }
    return duplicates.toList()
}

// Usage
println(hasDuplicates(intArrayOf(1, 2, 3, 4)))  // false
println(hasDuplicates(intArrayOf(1, 2, 3, 2)))  // true
println(findDuplicates(intArrayOf(1, 2, 3, 2, 4, 3)))  // [2, 3]`,
    },
    {
      language: "swift",
      code: `func hasDuplicates(_ arr: [Int]) -> Bool {
    var seen = Set<Int>()
    for val in arr {
        if !seen.insert(val).inserted { return true }
    }
    return false
}

func findDuplicates(_ arr: [Int]) -> [Int] {
    var seen = Set<Int>()
    var duplicates = Set<Int>()
    for val in arr {
        if !seen.insert(val).inserted { duplicates.insert(val) }
    }
    return Array(duplicates)
}

// Usage
print(hasDuplicates([1, 2, 3, 4]))  // false
print(hasDuplicates([1, 2, 3, 2]))  // true
print(findDuplicates([1, 2, 3, 2, 4, 3]))  // [2, 3]`,
    },
    {
      language: "solidity",
      code: `// Check for duplicates in a uint array (O(n^2) — no hash sets in Solidity)
function hasDuplicates(uint[] memory arr) public pure returns (bool) {
    for (uint i = 0; i < arr.length; i++) {
        for (uint j = i + 1; j < arr.length; j++) {
            if (arr[i] == arr[j]) return true;
        }
    }
    return false;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
has_duplicates() {
    local arr=("$@")
    local -A seen
    for val in "\${arr[@]}"; do
        if [[ -n "\${seen[$val]}" ]]; then
            echo "true"
            return
        fi
        seen[$val]=1
    done
    echo "false"
}

has_duplicates 1 2 3 4  # false
has_duplicates 1 2 3 2  # true`,
    },
  ],
  relatedAlgorithms: ["frequency-counting", "max-min-scan"],
};
