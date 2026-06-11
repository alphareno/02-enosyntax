import { Algorithm } from "../types";

export const maxMinScan: Algorithm = {
  slug: "max-min-scan",
  title: "Max/Min Scan",
  category: "algorithms",
  description: "Max/min scan iterates through a collection to find the largest or smallest element. It maintains a running maximum (or minimum) and updates it whenever a larger (or smaller) element is found. This is a foundational linear-time algorithm that requires exactly one pass through the data.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  mentalModel: "Imagine holding a trophy and walking past a line of people. You compare each person's height to the trophy holder. If someone is taller, they take the trophy. By the end of the line, the tallest person holds the trophy.",
  commonMistakes: [
    "Initializing the max/min to 0 instead of the first element (or negative/positive infinity) — fails when all values are negative or positive",
    "Not handling empty collections — there is no max/min of an empty set",
    "Returning the index when the value was expected, or vice versa",
    "Forgetting that finding both max AND min in one pass can be done more efficiently by processing elements in pairs",
    "Using a sorted collection just to find min/max — that's O(n log n) when a simple O(n) scan suffices",
  ],
  examples: [
    {
      language: "javascript",
      code: `function findMax(arr) {
  if (arr.length === 0) throw new Error("Empty array");
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

function findMin(arr) {
  if (arr.length === 0) throw new Error("Empty array");
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
  }
  return min;
}

const data = [3, 7, 2, 9, 1, 5];
console.log(findMax(data)); // 9
console.log(findMin(data)); // 1`,
    },
    {
      language: "typescript",
      code: `function findMax(arr: number[]): number {
  if (arr.length === 0) throw new Error("Empty array");
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

function findMin(arr: number[]): number {
  if (arr.length === 0) throw new Error("Empty array");
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
  }
  return min;
}

const data = [3, 7, 2, 9, 1, 5];
console.log(findMax(data)); // 9
console.log(findMin(data)); // 1`,
    },
    {
      language: "python",
      code: `def find_max(arr):
    if not arr:
        raise ValueError("Empty list")
    max_val = arr[0]
    for val in arr[1:]:
        if val > max_val:
            max_val = val
    return max_val

def find_min(arr):
    if not arr:
        raise ValueError("Empty list")
    min_val = arr[0]
    for val in arr[1:]:
        if val < min_val:
            min_val = val
    return min_val

# Python built-ins
data = [3, 7, 2, 9, 1, 5]
print(max(data))  # 9
print(min(data))  # 1
print(find_max(data))  # 9
print(find_min(data))  # 1`,
    },
    {
      language: "java",
      code: `public static int findMax(int[] arr) {
    if (arr.length == 0) throw new IllegalArgumentException("Empty array");
    int max = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

public static int findMin(int[] arr) {
    if (arr.length == 0) throw new IllegalArgumentException("Empty array");
    int min = arr[0];
    for (int i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

// Usage
int[] data = {3, 7, 2, 9, 1, 5};
System.out.println(findMax(data)); // 9
System.out.println(findMin(data)); // 1`,
    },
    {
      language: "go",
      code: `func findMax(arr []int) (int, error) {
	if len(arr) == 0 {
		return 0, fmt.Errorf("empty slice")
	}
	max := arr[0]
	for _, val := range arr[1:] {
		if val > max {
			max = val
		}
	}
	return max, nil
}

func findMin(arr []int) (int, error) {
	if len(arr) == 0 {
		return 0, fmt.Errorf("empty slice")
	}
	min := arr[0]
	for _, val := range arr[1:] {
		if val < min {
			min = val
		}
	}
	return min, nil
}

// Usage
data := []int{3, 7, 2, 9, 1, 5}
fmt.Println(findMax(data)) // 9
fmt.Println(findMin(data)) // 1`,
    },
    {
      language: "rust",
      code: `fn find_max(arr: &[i32]) -> Option<i32> {
    if arr.is_empty() { return None; }
    let mut max = arr[0];
    for &val in &arr[1..] {
        if val > max { max = val; }
    }
    Some(max)
}

fn find_min(arr: &[i32]) -> Option<i32> {
    if arr.is_empty() { return None; }
    let mut min = arr[0];
    for &val in &arr[1..] {
        if val < min { min = val; }
    }
    Some(min)
}

// Using iterators
fn find_max_iter(arr: &[i32]) -> Option<i32> {
    arr.iter().copied().max()
}

// Usage
let data = vec![3, 7, 2, 9, 1, 5];
println!("{:?}", find_max(&data));     // Some(9)
println!("{:?}", find_min(&data));     // Some(1)
println!("{:?}", find_max_iter(&data)); // Some(9)`,
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <limits.h>

int find_max(int arr[], int len) {
    if (len <= 0) return INT_MIN;
    int max = arr[0];
    for (int i = 1; i < len; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

int find_min(int arr[], int len) {
    if (len <= 0) return INT_MAX;
    int min = arr[0];
    for (int i = 1; i < len; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

// Usage
int data[] = {3, 7, 2, 9, 1, 5};
int len = sizeof(data) / sizeof(data[0]);
printf("%d\\n", find_max(data, len)); // 9
printf("%d\\n", find_min(data, len)); // 1`,
    },
    {
      language: "csharp",
      code: `static int FindMax(int[] arr) {
    if (arr.Length == 0) throw new ArgumentException("Empty array");
    int max = arr[0];
    for (int i = 1; i < arr.Length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

static int FindMin(int[] arr) {
    if (arr.Length == 0) throw new ArgumentException("Empty array");
    int min = arr[0];
    for (int i = 1; i < arr.Length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

// Usage
int[] data = {3, 7, 2, 9, 1, 5};
Console.WriteLine(FindMax(data)); // 9
Console.WriteLine(FindMin(data)); // 1`,
    },
    {
      language: "ruby",
      code: `def find_max(arr)
  raise ArgumentError, "Empty array" if arr.empty?
  max = arr[0]
  arr[1..].each { |val| max = val if val > max }
  max
end

def find_min(arr)
  raise ArgumentError, "Empty array" if arr.empty?
  min = arr[0]
  arr[1..].each { |val| min = val if val < min }
  min
end

data = [3, 7, 2, 9, 1, 5]
puts find_max(data)  # 9
puts find_min(data)  # 1`,
    },
    {
      language: "php",
      code: `<?php
function findMax($arr) {
    if (empty($arr)) throw new InvalidArgumentException("Empty array");
    $max = $arr[0];
    for ($i = 1; $i < count($arr); $i++) {
        if ($arr[$i] > $max) $max = $arr[$i];
    }
    return $max;
}

function findMin($arr) {
    if (empty($arr)) throw new InvalidArgumentException("Empty array");
    $min = $arr[0];
    for ($i = 1; $i < count($arr); $i++) {
        if ($arr[$i] < $min) $min = $arr[$i];
    }
    return $min;
}

$data = [3, 7, 2, 9, 1, 5];
echo findMax($data) . "\\n";  // 9
echo findMin($data) . "\\n";  // 1`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>
#include <stdexcept>

int findMax(const std::vector<int>& arr) {
    if (arr.empty()) throw std::invalid_argument("Empty array");
    int max = arr[0];
    for (size_t i = 1; i < arr.size(); i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

int findMin(const std::vector<int>& arr) {
    if (arr.empty()) throw std::invalid_argument("Empty array");
    int min = arr[0];
    for (size_t i = 1; i < arr.size(); i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

// Usage
std::vector<int> data = {3, 7, 2, 9, 1, 5};
std::cout << findMax(data) << std::endl;  // 9
std::cout << findMin(data) << std::endl;  // 1`,
    },
    {
      language: "kotlin",
      code: `fun findMax(arr: IntArray): Int {
    require(arr.isNotEmpty()) { "Empty array" }
    var max = arr[0]
    for (i in 1 until arr.size) {
        if (arr[i] > max) max = arr[i]
    }
    return max
}

fun findMin(arr: IntArray): Int {
    require(arr.isNotEmpty()) { "Empty array" }
    var min = arr[0]
    for (i in 1 until arr.size) {
        if (arr[i] < min) min = arr[i]
    }
    return min
}

// Usage
val data = intArrayOf(3, 7, 2, 9, 1, 5)
println(findMax(data))  // 9
println(findMin(data))  // 1`,
    },
    {
      language: "swift",
      code: `func findMax(_ arr: [Int]) -> Int {
    guard !arr.isEmpty else { fatalError("Empty array") }
    var max = arr[0]
    for i in 1..<arr.count {
        if arr[i] > max { max = arr[i] }
    }
    return max
}

func findMin(_ arr: [Int]) -> Int {
    guard !arr.isEmpty else { fatalError("Empty array") }
    var min = arr[0]
    for i in 1..<arr.count {
        if arr[i] < min { min = arr[i] }
    }
    return min
}

// Usage
let data = [3, 7, 2, 9, 1, 5]
print(findMax(data))  // 9
print(findMin(data))  // 1`,
    },
    {
      language: "solidity",
      code: `// Find max in a uint array
function findMax(uint[] memory arr) public pure returns (uint) {
    require(arr.length > 0, "Empty array");
    uint max = arr[0];
    for (uint i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

// Find min in a uint array
function findMin(uint[] memory arr) public pure returns (uint) {
    require(arr.length > 0, "Empty array");
    uint min = arr[0];
    for (uint i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
find_max() {
    local arr=("$@")
    local max=\${arr[0]}
    for val in "\${arr[@]:1}"; do
        [ "$val" -gt "$max" ] && max=$val
    done
    echo "$max"
}

find_min() {
    local arr=("$@")
    local min=\${arr[0]}
    for val in "\${arr[@]:1}"; do
        [ "$val" -lt "$min" ] && min=$val
    done
    echo "$min"
}

data=(3 7 2 9 1 5)
find_max "\${data[@]}"  # 9
find_min "\${data[@]}"  # 1`,
    },
  ],
  relatedAlgorithms: ["duplicate-detection", "frequency-counting"],
};
