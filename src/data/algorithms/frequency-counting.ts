import { Algorithm } from "../types";

export const frequencyCounting: Algorithm = {
  slug: "frequency-counting",
  title: "Frequency Counting",
  category: "algorithms",
  description: "Frequency counting builds a map of how many times each element appears in a collection. It uses a hash map (dictionary) to accumulate counts in a single pass. This pattern is the foundation for many higher-level algorithms like finding the most common element, checking anagrams, and building histograms.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(n)",
  mentalModel: "Picture a tally sheet at a voting station. Each time a vote comes in, you find the candidate's name on the sheet and add a mark. By the end, every candidate's total is right there. The tally sheet is your hash map.",
  commonMistakes: [
    "Using an array when the keys aren't contiguous integers — a hash map is more general and often more efficient",
    "Forgetting to handle the first occurrence — initialize the count to 1 or use get-with-default patterns",
    "Not considering the language's default behavior for missing keys (some return 0, others throw an error)",
    "Confusing frequency counting with duplicate detection — frequency counting counts ALL elements, not just repeated ones",
    "Inefficiently counting by sorting first — sorting is O(n log n) while hash map counting is O(n)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Using Map or plain object
function countFrequency(arr) {
  const freq = new Map();
  for (const val of arr) {
    freq.set(val, (freq.get(val) || 0) + 1);
  }
  return freq;
}

// Find the most frequent element
function mostFrequent(arr) {
  const freq = countFrequency(arr);
  let maxCount = 0;
  let maxVal = null;
  for (const [val, count] of freq) {
    if (count > maxCount) {
      maxCount = count;
      maxVal = val;
    }
  }
  return maxVal;
}

const data = [1, 3, 2, 1, 4, 1, 3, 2];
console.log([...countFrequency(data)]); // [[1,3],[3,2],[2,2],[4,1]]
console.log(mostFrequent(data));        // 1`,
    },
    {
      language: "typescript",
      code: `function countFrequency<T>(arr: T[]): Map<T, number> {
  const freq = new Map<T, number>();
  for (const val of arr) {
    freq.set(val, (freq.get(val) || 0) + 1);
  }
  return freq;
}

function mostFrequent<T>(arr: T[]): T | undefined {
  const freq = countFrequency(arr);
  let maxCount = 0;
  let maxVal: T | undefined;
  for (const [val, count] of freq) {
    if (count > maxCount) {
      maxCount = count;
      maxVal = val;
    }
  }
  return maxVal;
}

const data = [1, 3, 2, 1, 4, 1, 3, 2];
console.log(mostFrequent(data)); // 1`,
    },
    {
      language: "python",
      code: `# Using dict
def count_frequency(arr):
    freq = {}
    for val in arr:
        freq[val] = freq.get(val, 0) + 1
    return freq

# Using collections.Counter (Pythonic)
from collections import Counter

def count_frequency_counter(arr):
    return Counter(arr)

# Find the most frequent element
def most_frequent(arr):
    return Counter(arr).most_common(1)[0][0]

data = [1, 3, 2, 1, 4, 1, 3, 2]
print(count_frequency(data))    # {1: 3, 3: 2, 2: 2, 4: 1}
print(most_frequent(data))      # 1`,
    },
    {
      language: "java",
      code: `// Using HashMap
public static Map<Integer, Integer> countFrequency(int[] arr) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int val : arr) {
        freq.merge(val, 1, Integer::sum);
    }
    return freq;
}

// Find the most frequent element
public static int mostFrequent(int[] arr) {
    Map<Integer, Integer> freq = countFrequency(arr);
    return freq.entrySet().stream()
        .max(Map.Entry.comparingByValue())
        .get()
        .getKey();
}

// Usage
int[] data = {1, 3, 2, 1, 4, 1, 3, 2};
System.out.println(countFrequency(data)); // {1=3, 2=2, 3=2, 4=1}
System.out.println(mostFrequent(data));   // 1`,
    },
    {
      language: "go",
      code: `func countFrequency(arr []int) map[int]int {
	freq := make(map[int]int)
	for _, val := range arr {
		freq[val]++
	}
	return freq
}

// Find the most frequent element
func mostFrequent(arr []int) int {
	freq := countFrequency(arr)
	maxCount := 0
	maxVal := 0
	for val, count := range freq {
		if count > maxCount {
			maxCount = count
			maxVal = val
		}
	}
	return maxVal
}

// Usage
data := []int{1, 3, 2, 1, 4, 1, 3, 2}
fmt.Println(countFrequency(data))  // map[1:3 2:2 3:2 4:1]
fmt.Println(mostFrequent(data))    // 1`,
    },
    {
      language: "rust",
      code: `use std::collections::HashMap;

fn count_frequency(arr: &[i32]) -> HashMap<i32, usize> {
    let mut freq = HashMap::new();
    for &val in arr {
        *freq.entry(val).or_insert(0) += 1;
    }
    freq
}

// Find the most frequent element
fn most_frequent(arr: &[i32]) -> Option<i32> {
    let freq = count_frequency(arr);
    freq.iter()
        .max_by_key(|(_, &count)| count)
        .map(|(&val, _)| val)
}

// Usage
let data = vec![1, 3, 2, 1, 4, 1, 3, 2];
println!("{:?}", count_frequency(&data));
println!("{:?}", most_frequent(&data)); // Some(1)`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Count frequency using a fixed-range array (assumes values 0..max_val)
void count_frequency(int arr[], int len, int max_val, int freq[]) {
    for (int i = 0; i <= max_val; i++) freq[i] = 0;
    for (int i = 0; i < len; i++) {
        freq[arr[i]]++;
    }
}

// Find the most frequent element
int most_frequent(int arr[], int len, int max_val) {
    int freq[max_val + 1];
    count_frequency(arr, len, max_val, freq);
    int max_count = 0, max_val_out = 0;
    for (int i = 0; i <= max_val; i++) {
        if (freq[i] > max_count) {
            max_count = freq[i];
            max_val_out = i;
        }
    }
    return max_val_out;
}

// Usage
int data[] = {1, 3, 2, 1, 4, 1, 3, 2};
int freq[5];
count_frequency(data, 8, 4, freq);
for (int i = 0; i <= 4; i++) printf("%d: %d\\n", i, freq[i]);
printf("Most frequent: %d\\n", most_frequent(data, 8, 4)); // 1`,
    },
    {
      language: "csharp",
      code: `// Using Dictionary
static Dictionary<T, int> CountFrequency<T>(T[] arr) where T : notnull {
    var freq = new Dictionary<T, int>();
    foreach (var val in arr) {
        freq[val] = freq.GetValueOrDefault(val, 0) + 1;
    }
    return freq;
}

// Find the most frequent element
static T MostFrequent<T>(T[] arr) where T : notnull {
    return CountFrequency(arr)
        .OrderByDescending(kvp => kvp.Value)
        .First()
        .Key;
}

// Usage
int[] data = {1, 3, 2, 1, 4, 1, 3, 2};
foreach (var kvp in CountFrequency(data))
    Console.WriteLine($"{kvp.Key}: {kvp.Value}");
Console.WriteLine(MostFrequent(data)); // 1`,
    },
    {
      language: "ruby",
      code: `def count_frequency(arr)
  freq = Hash.new(0)
  arr.each { |val| freq[val] += 1 }
  freq
end

def most_frequent(arr)
  count_frequency(arr).max_by { |_, count| count }[0]
end

data = [1, 3, 2, 1, 4, 1, 3, 2]
puts count_frequency(data).inspect  # {1=>3, 3=>2, 2=>2, 4=>1}
puts most_frequent(data)            # 1`,
    },
    {
      language: "php",
      code: `<?php
function countFrequency($arr) {
    $freq = [];
    foreach ($arr as $val) {
        $freq[$val] = ($freq[$val] ?? 0) + 1;
    }
    return $freq;
}

function mostFrequent($arr) {
    $freq = countFrequency($arr);
    arsort($freq);
    return array_key_first($freq);
}

$data = [1, 3, 2, 1, 4, 1, 3, 2];
print_r(countFrequency($data));  // [1=>3, 3=>2, 2=>2, 4=>1]
echo mostFrequent($data) . "\\n"; // 1`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>
#include <unordered_map>

std::unordered_map<int, int> countFrequency(const std::vector<int>& arr) {
    std::unordered_map<int, int> freq;
    for (int val : arr) {
        freq[val]++;
    }
    return freq;
}

int mostFrequent(const std::vector<int>& arr) {
    auto freq = countFrequency(arr);
    int maxCount = 0, maxVal = 0;
    for (const auto& [val, count] : freq) {
        if (count > maxCount) {
            maxCount = count;
            maxVal = val;
        }
    }
    return maxVal;
}

// Usage
std::vector<int> data = {1, 3, 2, 1, 4, 1, 3, 2};
std::cout << mostFrequent(data) << std::endl;  // 1`,
    },
    {
      language: "kotlin",
      code: `fun countFrequency(arr: IntArray): Map<Int, Int> {
    val freq = mutableMapOf<Int, Int>()
    for (val_ in arr) {
        freq[val_] = (freq[val_] ?: 0) + 1
    }
    return freq
}

fun mostFrequent(arr: IntArray): Int {
    return countFrequency(arr).maxByOrNull { it.value }!!.key
}

// Usage
val data = intArrayOf(1, 3, 2, 1, 4, 1, 3, 2)
println(countFrequency(data))   // {1=3, 3=2, 2=2, 4=1}
println(mostFrequent(data))     // 1`,
    },
    {
      language: "swift",
      code: `func countFrequency(_ arr: [Int]) -> [Int: Int] {
    var freq: [Int: Int] = [:]
    for val in arr {
        freq[val, default: 0] += 1
    }
    return freq
}

func mostFrequent(_ arr: [Int]) -> Int? {
    countFrequency(arr).max(by: { $0.value < $1.value })?.key
}

// Usage
let data = [1, 3, 2, 1, 4, 1, 3, 2]
print(countFrequency(data))  // [1: 3, 2: 2, 3: 2, 4: 1]
print(mostFrequent(data)!)   // 1`,
    },
    {
      language: "solidity",
      code: `// Count frequency using nested loops (no hash maps in Solidity)
// Returns count of a specific value in the array
function countValue(uint[] memory arr, uint target) public pure returns (uint) {
    uint count = 0;
    for (uint i = 0; i < arr.length; i++) {
        if (arr[i] == target) count++;
    }
    return count;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
count_frequency() {
    local arr=("$@")
    local -A freq
    for val in "\${arr[@]}"; do
        freq[$val]=$(( \${freq[$val]:-0} + 1 ))
    done
    for key in "\${!freq[@]}"; do
        echo "$key: \${freq[$key]}"
    done
}

data=(1 3 2 1 4 1 3 2)
count_frequency "\${data[@]}"
# Output (order may vary): 1: 3, 2: 2, 3: 2, 4: 1`,
    },
  ],
  relatedAlgorithms: ["duplicate-detection", "max-min-scan"],
};
