import { Algorithm } from "../types";

export const twoSum: Algorithm = {
  slug: "two-sum",
  title: "Two Sum",
  category: "algorithms",
  description: "The two sum problem finds two numbers in an array that add up to a given target. The optimal approach uses a hash map to store previously seen values, achieving O(n) time by doing a single pass. For each element, it checks whether the complement (target - current) has already been seen.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  mentalModel: "You're at a store with a budget and a list of item prices. For each item, you calculate how much money you have left after buying it. You check your notebook to see if any previous item costs exactly that remaining amount. If yes, you've found your pair. The notebook is your hash map.",
  commonMistakes: [
    "Using a brute-force nested loop O(n^2) when a hash map gives O(n)",
    "Returning the values instead of the indices — most two-sum variants ask for indices",
    "Using the same element twice (e.g., arr[0] + arr[0] = target) when the problem forbids it",
    "Not handling the case where no solution exists — return an empty result or throw an error",
    "Forgetting that the hash map should store indices as values, not just presence",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Returns indices of two numbers that add up to target
function twoSum(arr, target) {
  const seen = new Map(); // value -> index

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(arr[i], i);
  }
  return []; // no solution
}

console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));        // [1, 2]
console.log(twoSum([1, 2, 3], 10));       // []`,
    },
    {
      language: "typescript",
      code: `function twoSum(arr: number[], target: number): number[] {
  const seen = new Map<number, number>();

  for (let i = 0; i < arr.length; i++) {
    const complement = target - arr[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }
    seen.set(arr[i], i);
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9));  // [0, 1]
console.log(twoSum([3, 2, 4], 6));        // [1, 2]`,
    },
    {
      language: "python",
      code: `def two_sum(arr, target):
    seen = {}  # value -> index

    for i, val in enumerate(arr):
        complement = target - val
        if complement in seen:
            return [seen[complement], i]
        seen[val] = i
    return []  # no solution

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]
print(two_sum([3, 2, 4], 6))        # [1, 2]
print(two_sum([1, 2, 3], 10))       # []`,
    },
    {
      language: "java",
      code: `public static int[] twoSum(int[] arr, int target) {
    Map<Integer, Integer> seen = new HashMap<>();

    for (int i = 0; i < arr.length; i++) {
        int complement = target - arr[i];
        if (seen.containsKey(complement)) {
            return new int[]{seen.get(complement), i};
        }
        seen.put(arr[i], i);
    }
    return new int[]{}; // no solution
}

// Usage
System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9))); // [0, 1]
System.out.println(Arrays.toString(twoSum(new int[]{3, 2, 4}, 6)));       // [1, 2]`,
    },
    {
      language: "go",
      code: `func twoSum(arr []int, target int) []int {
	seen := make(map[int]int) // value -> index

	for i, val := range arr {
		complement := target - val
		if j, ok := seen[complement]; ok {
			return []int{j, i}
		}
		seen[val] = i
	}
	return nil // no solution
}

// Usage
fmt.Println(twoSum([]int{2, 7, 11, 15}, 9)) // [0 1]
fmt.Println(twoSum([]int{3, 2, 4}, 6))       // [1 2]`,
    },
    {
      language: "rust",
      code: `use std::collections::HashMap;

fn two_sum(arr: &[i32], target: i32) -> Option<(usize, usize)> {
    let mut seen = HashMap::new();

    for (i, &val) in arr.iter().enumerate() {
        let complement = target - val;
        if let Some(&j) = seen.get(&complement) {
            return Some((j, i));
        }
        seen.insert(val, i);
    }
    None
}

// Usage
println!("{:?}", two_sum(&[2, 7, 11, 15], 9)); // Some((0, 1))
println!("{:?}", two_sum(&[3, 2, 4], 6));       // Some((1, 2))
println!("{:?}", two_sum(&[1, 2, 3], 10));      // None`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Brute force O(n^2) — no built-in hash map in C
void two_sum(int arr[], int len, int target, int result[2]) {
    result[0] = -1;
    result[1] = -1;
    for (int i = 0; i < len; i++) {
        for (int j = i + 1; j < len; j++) {
            if (arr[i] + arr[j] == target) {
                result[0] = i;
                result[1] = j;
                return;
            }
        }
    }
}

// Usage
int data[] = {2, 7, 11, 15};
int result[2];
two_sum(data, 4, 9, result);
printf("[%d, %d]\\n", result[0], result[1]); // [0, 1]`,
    },
    {
      language: "csharp",
      code: `static int[] TwoSum(int[] arr, int target) {
    var seen = new Dictionary<int, int>();

    for (int i = 0; i < arr.Length; i++) {
        int complement = target - arr[i];
        if (seen.ContainsKey(complement)) {
            return new[] { seen[complement], i };
        }
        seen[arr[i]] = i;
    }
    return Array.Empty<int>();
}

// Usage
Console.WriteLine(string.Join(", ", TwoSum(new[] {2, 7, 11, 15}, 9))); // 0, 1
Console.WriteLine(string.Join(", ", TwoSum(new[] {3, 2, 4}, 6)));       // 1, 2`,
    },
    {
      language: "ruby",
      code: `def two_sum(arr, target)
  seen = {}
  arr.each_with_index do |val, i|
    complement = target - val
    return [seen[complement], i] if seen.key?(complement)
    seen[val] = i
  end
  []
end

puts two_sum([2, 7, 11, 15], 9).inspect  # [0, 1]
puts two_sum([3, 2, 4], 6).inspect        # [1, 2]
puts two_sum([1, 2, 3], 10).inspect       # []`,
    },
    {
      language: "php",
      code: `<?php
function twoSum($arr, $target) {
    $seen = [];
    for ($i = 0; $i < count($arr); $i++) {
        $complement = $target - $arr[$i];
        if (isset($seen[$complement])) {
            return [$seen[$complement], $i];
        }
        $seen[$arr[$i]] = $i;
    }
    return [];
}

print_r(twoSum([2, 7, 11, 15], 9));  // [0, 1]
print_r(twoSum([3, 2, 4], 6));        // [1, 2]`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>
#include <unordered_map>

std::vector<int> twoSum(const std::vector<int>& arr, int target) {
    std::unordered_map<int, int> seen;
    for (int i = 0; i < arr.size(); i++) {
        int complement = target - arr[i];
        if (seen.count(complement)) {
            return {seen[complement], i};
        }
        seen[arr[i]] = i;
    }
    return {};
}

// Usage
auto r1 = twoSum({2, 7, 11, 15}, 9);
std::cout << "[" << r1[0] << ", " << r1[1] << "]" << std::endl;  // [0, 1]`,
    },
    {
      language: "kotlin",
      code: `fun twoSum(arr: IntArray, target: Int): IntArray {
    val seen = mutableMapOf<Int, Int>()
    for (i in arr.indices) {
        val complement = target - arr[i]
        if (complement in seen) return intArrayOf(seen[complement]!!, i)
        seen[arr[i]] = i
    }
    return intArrayOf()
}

// Usage
println(twoSum(intArrayOf(2, 7, 11, 15), 9).contentToString())  // [0, 1]
println(twoSum(intArrayOf(3, 2, 4), 6).contentToString())        // [1, 2]`,
    },
    {
      language: "swift",
      code: `func twoSum(_ arr: [Int], _ target: Int) -> [Int] {
    var seen: [Int: Int] = [:]
    for (i, val) in arr.enumerated() {
        let complement = target - val
        if let j = seen[complement] {
            return [j, i]
        }
        seen[val] = i
    }
    return []
}

// Usage
print(twoSum([2, 7, 11, 15], 9))  // [0, 1]
print(twoSum([3, 2, 4], 6))        // [1, 2]`,
    },
    {
      language: "solidity",
      code: `// Two Sum using brute force (no hash maps in Solidity)
function twoSum(uint[] memory arr, uint target) public pure returns (uint, uint) {
    for (uint i = 0; i < arr.length; i++) {
        for (uint j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                return (i, j);
            }
        }
    }
    revert("No solution");
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
two_sum() {
    local target=$1
    shift
    local arr=("$@")
    local -A seen
    for i in "\${!arr[@]}"; do
        local complement=$((target - arr[i]))
        if [[ -n "\${seen[\$complement]}" ]]; then
            echo "[\${seen[\$complement]}, \$i]"
            return
        fi
        seen[\${arr[\$i]}]=\$i
    done
    echo "[]"
}

two_sum 9 2 7 11 15  # [0, 1]
two_sum 6 3 2 4      # [1, 2]`,
    },
  ],
  relatedAlgorithms: ["prefix-sum", "linear-search"],
};
