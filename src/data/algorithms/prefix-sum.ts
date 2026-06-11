import { Algorithm } from "../types";

export const prefixSum: Algorithm = {
  slug: "prefix-sum",
  title: "Prefix Sum",
  category: "algorithms",
  description: "Prefix sum (also called cumulative sum) precomputes an array where each element at index i stores the sum of all elements from the start up to i. This allows answering range sum queries in O(1) time after an O(n) preprocessing step. It is a powerful technique for optimizing repeated sum queries.",
  difficulty: "beginner",
  timeComplexity: "O(n) preprocessing, O(1) per query",
  spaceComplexity: "O(n)",
  mentalModel: "Think of a running total on a cash register. Each time a sale is made, you add it to the current total. If you want to know how much was earned between sale #3 and sale #7, you subtract the total at sale #2 from the total at sale #7. The running totals are your prefix sums.",
  commonMistakes: [
    "Off-by-one errors in range queries — sum from index i to j is prefix[j+1] - prefix[i], not prefix[j] - prefix[i]",
    "Not handling the empty prefix (index 0) — prefix[0] should be 0 to simplify boundary conditions",
    "Mutating the original array when building the prefix sum instead of creating a new array",
    "Using prefix sums for mutable arrays without rebuilding — if the array changes, the prefix sum is stale",
    "Forgetting that prefix sums work for any associative operation (addition, XOR, multiplication), not just addition",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Build prefix sum array
function buildPrefixSum(arr) {
  const prefix = [0];
  for (let i = 0; i < arr.length; i++) {
    prefix.push(prefix[i] + arr[i]);
  }
  return prefix;
}

// Range sum query: sum of arr[left..right] inclusive
function rangeSum(prefix, left, right) {
  return prefix[right + 1] - prefix[left];
}

const data = [3, 1, 4, 1, 5, 9, 2, 6];
const prefix = buildPrefixSum(data);

console.log(rangeSum(prefix, 0, 2)); // 8  (3+1+4)
console.log(rangeSum(prefix, 3, 5)); // 15 (1+5+9)
console.log(rangeSum(prefix, 0, 7)); // 31 (entire array)`,
    },
    {
      language: "typescript",
      code: `function buildPrefixSum(arr: number[]): number[] {
  const prefix: number[] = [0];
  for (let i = 0; i < arr.length; i++) {
    prefix.push(prefix[i] + arr[i]);
  }
  return prefix;
}

function rangeSum(prefix: number[], left: number, right: number): number {
  return prefix[right + 1] - prefix[left];
}

const data = [3, 1, 4, 1, 5, 9, 2, 6];
const prefix = buildPrefixSum(data);

console.log(rangeSum(prefix, 0, 2)); // 8
console.log(rangeSum(prefix, 3, 5)); // 15`,
    },
    {
      language: "python",
      code: `from itertools import accumulate

# Manual build
def build_prefix_sum(arr):
    prefix = [0]
    for val in arr:
        prefix.append(prefix[-1] + val)
    return prefix

# Using itertools
def build_prefix_sum_itertools(arr):
    return [0] + list(accumulate(arr))

# Range sum query
def range_sum(prefix, left, right):
    return prefix[right + 1] - prefix[left]

data = [3, 1, 4, 1, 5, 9, 2, 6]
prefix = build_prefix_sum(data)

print(range_sum(prefix, 0, 2)) # 8
print(range_sum(prefix, 3, 5)) # 15`,
    },
    {
      language: "java",
      code: `// Build prefix sum array
public static int[] buildPrefixSum(int[] arr) {
    int[] prefix = new int[arr.length + 1];
    for (int i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    return prefix;
}

// Range sum query
public static int rangeSum(int[] prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
}

// Usage
int[] data = {3, 1, 4, 1, 5, 9, 2, 6};
int[] prefix = buildPrefixSum(data);
System.out.println(rangeSum(prefix, 0, 2)); // 8
System.out.println(rangeSum(prefix, 3, 5)); // 15`,
    },
    {
      language: "go",
      code: `func buildPrefixSum(arr []int) []int {
	prefix := make([]int, len(arr)+1)
	for i := 0; i < len(arr); i++ {
		prefix[i+1] = prefix[i] + arr[i]
	}
	return prefix
}

func rangeSum(prefix []int, left, right int) int {
	return prefix[right+1] - prefix[left]
}

// Usage
data := []int{3, 1, 4, 1, 5, 9, 2, 6}
prefix := buildPrefixSum(data)
fmt.Println(rangeSum(prefix, 0, 2)) // 8
fmt.Println(rangeSum(prefix, 3, 5)) // 15`,
    },
    {
      language: "rust",
      code: `fn build_prefix_sum(arr: &[i32]) -> Vec<i32> {
    let mut prefix = vec![0];
    for &val in arr {
        prefix.push(*prefix.last().unwrap() + val);
    }
    prefix
}

fn range_sum(prefix: &[i32], left: usize, right: usize) -> i32 {
    prefix[right + 1] - prefix[left]
}

// Usage
let data = vec![3, 1, 4, 1, 5, 9, 2, 6];
let prefix = build_prefix_sum(&data);
println!("{}", range_sum(&prefix, 0, 2)); // 8
println!("{}", range_sum(&prefix, 3, 5)); // 15`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Build prefix sum array (caller must allocate prefix with len+1 elements)
void build_prefix_sum(int arr[], int len, int prefix[]) {
    prefix[0] = 0;
    for (int i = 0; i < len; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
}

// Range sum query
int range_sum(int prefix[], int left, int right) {
    return prefix[right + 1] - prefix[left];
}

// Usage
int data[] = {3, 1, 4, 1, 5, 9, 2, 6};
int len = sizeof(data) / sizeof(data[0]);
int prefix[len + 1];
build_prefix_sum(data, len, prefix);
printf("%d\\n", range_sum(prefix, 0, 2)); // 8
printf("%d\\n", range_sum(prefix, 3, 5)); // 15`,
    },
    {
      language: "csharp",
      code: `static int[] BuildPrefixSum(int[] arr) {
    var prefix = new int[arr.Length + 1];
    for (int i = 0; i < arr.Length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    return prefix;
}

static int RangeSum(int[] prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
}

// Usage
int[] data = {3, 1, 4, 1, 5, 9, 2, 6};
var prefix = BuildPrefixSum(data);
Console.WriteLine(RangeSum(prefix, 0, 2)); // 8
Console.WriteLine(RangeSum(prefix, 3, 5)); // 15`,
    },
    {
      language: "ruby",
      code: `def build_prefix_sum(arr)
  prefix = [0]
  arr.each { |val| prefix << prefix[-1] + val }
  prefix
end

def range_sum(prefix, left, right)
  prefix[right + 1] - prefix[left]
end

data = [3, 1, 4, 1, 5, 9, 2, 6]
prefix = build_prefix_sum(data)
puts range_sum(prefix, 0, 2)  # 8
puts range_sum(prefix, 3, 5)  # 15`,
    },
    {
      language: "php",
      code: `<?php
function buildPrefixSum($arr) {
    $prefix = [0];
    for ($i = 0; $i < count($arr); $i++) {
        $prefix[] = $prefix[$i] + $arr[$i];
    }
    return $prefix;
}

function rangeSum($prefix, $left, $right) {
    return $prefix[$right + 1] - $prefix[$left];
}

$data = [3, 1, 4, 1, 5, 9, 2, 6];
$prefix = buildPrefixSum($data);
echo rangeSum($prefix, 0, 2) . "\\n";  // 8
echo rangeSum($prefix, 3, 5) . "\\n";  // 15`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>

std::vector<int> buildPrefixSum(const std::vector<int>& arr) {
    std::vector<int> prefix = {0};
    for (int val : arr) {
        prefix.push_back(prefix.back() + val);
    }
    return prefix;
}

int rangeSum(const std::vector<int>& prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];
}

// Usage
std::vector<int> data = {3, 1, 4, 1, 5, 9, 2, 6};
auto prefix = buildPrefixSum(data);
std::cout << rangeSum(prefix, 0, 2) << std::endl;  // 8
std::cout << rangeSum(prefix, 3, 5) << std::endl;  // 15`,
    },
    {
      language: "kotlin",
      code: `fun buildPrefixSum(arr: IntArray): IntArray {
    val prefix = IntArray(arr.size + 1)
    for (i in arr.indices) {
        prefix[i + 1] = prefix[i] + arr[i]
    }
    return prefix
}

fun rangeSum(prefix: IntArray, left: Int, right: Int): Int {
    return prefix[right + 1] - prefix[left]
}

// Usage
val data = intArrayOf(3, 1, 4, 1, 5, 9, 2, 6)
val prefix = buildPrefixSum(data)
println(rangeSum(prefix, 0, 2))  // 8
println(rangeSum(prefix, 3, 5))  // 15`,
    },
    {
      language: "swift",
      code: `func buildPrefixSum(_ arr: [Int]) -> [Int] {
    var prefix = [0]
    for val in arr {
        prefix.append(prefix.last! + val)
    }
    return prefix
}

func rangeSum(_ prefix: [Int], _ left: Int, _ right: Int) -> Int {
    prefix[right + 1] - prefix[left]
}

// Usage
let data = [3, 1, 4, 1, 5, 9, 2, 6]
let prefix = buildPrefixSum(data)
print(rangeSum(prefix, 0, 2))  // 8
print(rangeSum(prefix, 3, 5))  // 15`,
    },
    {
      language: "solidity",
      code: `// Build prefix sum and query range sums (uint only, no negative values)
function buildPrefixSum(uint[] memory arr) public pure returns (uint[] memory) {
    uint[] memory prefix = new uint[](arr.length + 1);
    prefix[0] = 0;
    for (uint i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    return prefix;
}

function rangeSum(uint[] memory prefix, uint left, uint right) public pure returns (uint) {
    return prefix[right + 1] - prefix[left];
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
build_prefix_sum() {
    local arr=("$@")
    local prefix=(0)
    for val in "\${arr[@]}"; do
        prefix+=( $(( prefix[\${#prefix[@]}-1] + val )) )
    done
    echo "\${prefix[@]}"
}

range_sum() {
    local -a prefix=($1)
    local left=$2
    local right=$3
    echo $(( prefix[right + 1] - prefix[left] ))
}

data=(3 1 4 1 5 9 2 6)
prefix=$(build_prefix_sum "\${data[@]}")
range_sum "$prefix" 0 2  # 8
range_sum "$prefix" 3 5  # 15`,
    },
  ],
  relatedAlgorithms: ["two-sum"],
};
