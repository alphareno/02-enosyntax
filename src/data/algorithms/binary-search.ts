import { Algorithm } from "../types";

export const binarySearch: Algorithm = {
  slug: "binary-search",
  title: "Binary Search",
  category: "algorithms",
  description: "Binary search finds a target value in a sorted collection by repeatedly dividing the search interval in half. It compares the target to the middle element and eliminates half of the remaining elements each step, making it far more efficient than linear search for sorted data.",
  difficulty: "beginner",
  timeComplexity: "O(log n)",
  spaceComplexity: "O(1)",
  mentalModel: "Think of guessing a number between 1 and 100. You always guess the middle — if told 'higher,' you eliminate the entire lower half; if 'lower,' the upper half. Each guess cuts the possibilities in half, so you find the answer in at most 7 guesses.",
  commonMistakes: [
    "Forgetting to sort the collection first — binary search only works on sorted data",
    "Integer overflow when computing mid — use left + (right - left) / 2 instead of (left + right) / 2",
    "Off-by-one errors in the loop condition (< vs <=) and boundary updates (mid +/- 1 vs mid)",
    "Using an exclusive end (length) when the algorithm expects an inclusive end (length - 1), or vice versa",
    "Not handling the case where the target is not in the array",
  ],
  examples: [
    {
      language: "javascript",
      code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1; // not found
}

const sorted = [1, 3, 5, 7, 9, 11, 13];
console.log(binarySearch(sorted, 7));  // 3
console.log(binarySearch(sorted, 6));  // -1`,
    },
    {
      language: "typescript",
      code: `function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

const sorted = [1, 3, 5, 7, 9, 11, 13];
console.log(binarySearch(sorted, 7));  // 3
console.log(binarySearch(sorted, 6));  // -1`,
    },
    {
      language: "python",
      code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = left + (right - left) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

sorted_data = [1, 3, 5, 7, 9, 11, 13]
print(binary_search(sorted_data, 7))  # 3
print(binary_search(sorted_data, 6))  # -1`,
    },
    {
      language: "java",
      code: `public static int binarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Usage
int[] sorted = {1, 3, 5, 7, 9, 11, 13};
System.out.println(binarySearch(sorted, 7)); // 3
System.out.println(binarySearch(sorted, 6)); // -1`,
    },
    {
      language: "go",
      code: `func binarySearch(arr []int, target int) int {
	left, right := 0, len(arr)-1

	for left <= right {
		mid := left + (right-left)/2
		if arr[mid] == target {
			return mid
		} else if arr[mid] < target {
			left = mid + 1
		} else {
			right = mid - 1
		}
	}
	return -1
}

// Usage
sorted := []int{1, 3, 5, 7, 9, 11, 13}
fmt.Println(binarySearch(sorted, 7)) // 3
fmt.Println(binarySearch(sorted, 6)) // -1`,
    },
    {
      language: "rust",
      code: `fn binary_search(arr: &[i32], target: i32) -> Option<usize> {
    let mut left = 0;
    let mut right = arr.len();

    while left < right {
        let mid = left + (right - left) / 2;
        match arr[mid].cmp(&target) {
            std::cmp::Ordering::Equal => return Some(mid),
            std::cmp::Ordering::Less => left = mid + 1,
            std::cmp::Ordering::Greater => right = mid,
        }
    }
    None
}

// Usage
let sorted = vec![1, 3, 5, 7, 9, 11, 13];
println!("{:?}", binary_search(&sorted, 7)); // Some(3)
println!("{:?}", binary_search(&sorted, 6)); // None`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

int binary_search(int arr[], int len, int target) {
    int left = 0;
    int right = len - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Usage
int sorted[] = {1, 3, 5, 7, 9, 11, 13};
int len = sizeof(sorted) / sizeof(sorted[0]);
printf("%d\\n", binary_search(sorted, len, 7)); // 3
printf("%d\\n", binary_search(sorted, len, 6)); // -1`,
    },
    {
      language: "csharp",
      code: `static int BinarySearch(int[] arr, int target) {
    int left = 0;
    int right = arr.Length - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Usage
int[] sorted = {1, 3, 5, 7, 9, 11, 13};
Console.WriteLine(BinarySearch(sorted, 7)); // 3
Console.WriteLine(BinarySearch(sorted, 6)); // -1`,
    },
    {
      language: "ruby",
      code: `def binary_search(arr, target)
  left, right = 0, arr.length - 1

  while left <= right
    mid = left + (right - left) / 2
    return mid if arr[mid] == target
    if arr[mid] < target
      left = mid + 1
    else
      right = mid - 1
    end
  end
  -1
end

sorted = [1, 3, 5, 7, 9, 11, 13]
puts binary_search(sorted, 7)  # 3
puts binary_search(sorted, 6)  # -1`,
    },
    {
      language: "php",
      code: `<?php
function binarySearch($arr, $target) {
    $left = 0;
    $right = count($arr) - 1;

    while ($left <= $right) {
        $mid = $left + intdiv($right - $left, 2);
        if ($arr[$mid] === $target) return $mid;
        if ($arr[$mid] < $target) $left = $mid + 1;
        else $right = $mid - 1;
    }
    return -1;
}

$sorted = [1, 3, 5, 7, 9, 11, 13];
echo binarySearch($sorted, 7) . "\\n";  // 3
echo binarySearch($sorted, 6) . "\\n";  // -1`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>

int binarySearch(const std::vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Usage
std::vector<int> sorted = {1, 3, 5, 7, 9, 11, 13};
std::cout << binarySearch(sorted, 7) << std::endl;  // 3
std::cout << binarySearch(sorted, 6) << std::endl;  // -1`,
    },
    {
      language: "kotlin",
      code: `fun binarySearch(arr: IntArray, target: Int): Int {
    var left = 0
    var right = arr.size - 1

    while (left <= right) {
        val mid = left + (right - left) / 2
        when {
            arr[mid] == target -> return mid
            arr[mid] < target -> left = mid + 1
            else -> right = mid - 1
        }
    }
    return -1
}

// Usage
val sorted = intArrayOf(1, 3, 5, 7, 9, 11, 13)
println(binarySearch(sorted, 7))  // 3
println(binarySearch(sorted, 6))  // -1`,
    },
    {
      language: "swift",
      code: `func binarySearch(_ arr: [Int], _ target: Int) -> Int {
    var left = 0
    var right = arr.count - 1

    while left <= right {
        let mid = left + (right - left) / 2
        if arr[mid] == target { return mid }
        if arr[mid] < target { left = mid + 1 }
        else { right = mid - 1 }
    }
    return -1
}

// Usage
let sorted = [1, 3, 5, 7, 9, 11, 13]
print(binarySearch(sorted, 7))  // 3
print(binarySearch(sorted, 6))  // -1`,
    },
    {
      language: "solidity",
      code: `// Binary search requires sorted data — works on fixed-size arrays
function binarySearch(uint[] memory arr, uint target) public pure returns (int) {
    uint left = 0;
    uint right = arr.length - 1;

    while (left <= right) {
        uint mid = left + (right - left) / 2;
        if (arr[mid] == target) return int(mid);
        if (arr[mid] < target) left = mid + 1;
        else {
            if (right == 0) break;  // underflow protection for uint
            right = mid - 1;
        }
    }
    return -1;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
binary_search() {
    local target=$1
    shift
    local arr=("$@")
    local left=0
    local right=$(( \${#arr[@]} - 1 ))

    while [ "$left" -le "$right" ]; do
        local mid=$(( left + (right - left) / 2 ))
        if [ "\${arr[$mid]}" -eq "$target" ]; then
            echo "$mid"
            return
        elif [ "\${arr[$mid]}" -lt "$target" ]; then
            left=$(( mid + 1 ))
        else
            right=$(( mid - 1 ))
        fi
    done
    echo "-1"
}

sorted=(1 3 5 7 9 11 13)
binary_search 7 "\${sorted[@]}"  # 3
binary_search 6 "\${sorted[@]}"  # -1`,
    },
  ],
  relatedAlgorithms: ["linear-search"],
};
