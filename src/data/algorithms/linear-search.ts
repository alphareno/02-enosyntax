import { Algorithm } from "../types";

export const linearSearch: Algorithm = {
  slug: "linear-search",
  title: "Linear Search",
  category: "algorithms",
  description: "Linear search scans each element in a collection one by one from the beginning until it finds the target or reaches the end. It works on any collection — sorted or unsorted — and is the simplest search algorithm.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  mentalModel: "Imagine flipping through every page of a book one at a time to find a specific word. You start at page one and keep going until you find it or finish the book. No shortcuts — just page by page.",
  commonMistakes: [
    "Returning the value instead of the index — most implementations should return the position, not the element itself",
    "Forgetting to handle the case where the element is not found (return -1, null, or raise an error)",
    "Assuming the collection is sorted when it isn't — linear search works on unsorted data, but you can't short-circuit",
    "Off-by-one errors in the loop boundary (using <= instead of < with array length)",
    "Not considering empty collections as an edge case",
  ],
  examples: [
    {
      language: "javascript",
      code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // found at index i
    }
  }
  return -1; // not found
}

const data = [4, 2, 7, 1, 9, 3];
console.log(linearSearch(data, 7));  // 2
console.log(linearSearch(data, 5));  // -1`,
    },
    {
      language: "typescript",
      code: `function linearSearch<T>(arr: T[], target: T): number {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

const data = [4, 2, 7, 1, 9, 3];
console.log(linearSearch(data, 7));       // 2
console.log(linearSearch(["a", "b"], "c")); // -1`,
    },
    {
      language: "python",
      code: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i  # found at index i
    return -1  # not found

data = [4, 2, 7, 1, 9, 3]
print(linear_search(data, 7))   # 2
print(linear_search(data, 5))   # -1`,
    },
    {
      language: "java",
      code: `public static int linearSearch(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

// Usage
int[] data = {4, 2, 7, 1, 9, 3};
System.out.println(linearSearch(data, 7)); // 2
System.out.println(linearSearch(data, 5)); // -1`,
    },
    {
      language: "go",
      code: `func linearSearch(arr []int, target int) int {
	for i, val := range arr {
		if val == target {
			return i
		}
	}
	return -1
}

// Usage
data := []int{4, 2, 7, 1, 9, 3}
fmt.Println(linearSearch(data, 7)) // 2
fmt.Println(linearSearch(data, 5)) // -1`,
    },
    {
      language: "rust",
      code: `fn linear_search(arr: &[i32], target: i32) -> Option<usize> {
    for (i, &val) in arr.iter().enumerate() {
        if val == target {
            return Some(i);
        }
    }
    None
}

// Usage
let data = vec![4, 2, 7, 1, 9, 3];
println!("{:?}", linear_search(&data, 7)); // Some(2)
println!("{:?}", linear_search(&data, 5)); // None`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

int linear_search(int arr[], int len, int target) {
    for (int i = 0; i < len; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

// Usage
int data[] = {4, 2, 7, 1, 9, 3};
int len = sizeof(data) / sizeof(data[0]);
printf("%d\\n", linear_search(data, len, 7)); // 2
printf("%d\\n", linear_search(data, len, 5)); // -1`,
    },
    {
      language: "csharp",
      code: `static int LinearSearch<T>(T[] arr, T target) where T : IEquatable<T> {
    for (int i = 0; i < arr.Length; i++) {
        if (arr[i].Equals(target)) {
            return i;
        }
    }
    return -1;
}

// Usage
int[] data = {4, 2, 7, 1, 9, 3};
Console.WriteLine(LinearSearch(data, 7)); // 2
Console.WriteLine(LinearSearch(data, 5)); // -1`,
    },
    {
      language: "ruby",
      code: `def linear_search(arr, target)
  arr.each_with_index do |val, i|
    return i if val == target
  end
  -1
end

data = [4, 2, 7, 1, 9, 3]
puts linear_search(data, 7)  # 2
puts linear_search(data, 5)  # -1`,
    },
    {
      language: "php",
      code: `<?php
function linearSearch($arr, $target) {
    for ($i = 0; $i < count($arr); $i++) {
        if ($arr[$i] === $target) {
            return $i;
        }
    }
    return -1;
}

$data = [4, 2, 7, 1, 9, 3];
echo linearSearch($data, 7) . "\\n";  // 2
echo linearSearch($data, 5) . "\\n";  // -1`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>

int linearSearch(const std::vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

// Usage
std::vector<int> data = {4, 2, 7, 1, 9, 3};
std::cout << linearSearch(data, 7) << std::endl;  // 2
std::cout << linearSearch(data, 5) << std::endl;  // -1`,
    },
    {
      language: "kotlin",
      code: `fun linearSearch(arr: IntArray, target: Int): Int {
    for (i in arr.indices) {
        if (arr[i] == target) return i
    }
    return -1
}

// Usage
val data = intArrayOf(4, 2, 7, 1, 9, 3)
println(linearSearch(data, 7))  // 2
println(linearSearch(data, 5))  // -1`,
    },
    {
      language: "swift",
      code: `func linearSearch(_ arr: [Int], _ target: Int) -> Int {
    for i in 0..<arr.count {
        if arr[i] == target {
            return i
        }
    }
    return -1
}

// Usage
let data = [4, 2, 7, 1, 9, 3]
print(linearSearch(data, 7))  // 2
print(linearSearch(data, 5))  // -1`,
    },
    {
      language: "solidity",
      code: `// Linear search in a fixed-size array
function linearSearch(uint[] memory arr, uint target) public pure returns (int) {
    for (uint i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return int(i);
        }
    }
    return -1;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
linear_search() {
    local target=$1
    shift
    local arr=("$@")
    for i in "\${!arr[@]}"; do
        if [ "\${arr[$i]}" -eq "$target" ]; then
            echo "$i"
            return
        fi
    done
    echo "-1"
}

data=(4 2 7 1 9 3)
linear_search 7 "\${data[@]}"  # 2
linear_search 5 "\${data[@]}"  # -1`,
    },
  ],
  relatedAlgorithms: ["binary-search"],
};
