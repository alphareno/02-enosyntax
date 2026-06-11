import { Algorithm } from "../types";

export const bubbleSort: Algorithm = {
  slug: "bubble-sort",
  title: "Bubble Sort",
  category: "algorithms",
  description: "Bubble sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The largest unsorted element 'bubbles up' to its correct position after each pass. It is simple to understand but inefficient for large datasets.",
  difficulty: "beginner",
  timeComplexity: "O(n^2)",
  spaceComplexity: "O(1)",
  mentalModel: "Imagine shaking a jar of mixed-size marbles. The biggest ones naturally float to the top while smaller ones sink. Each pass through the array is like one shake — the next biggest marble settles into place.",
  commonMistakes: [
    "Not optimizing with an early-exit flag — if no swaps occur in a pass, the array is already sorted and you can stop",
    "Confusing the outer loop bound (passes) with the inner loop bound (comparisons) — inner loop shrinks by one each pass",
    "Swapping incorrectly — using simultaneous swap (destructuring or temp variable) to avoid overwriting values",
    "Thinking bubble sort is efficient — it's O(n^2) and should only be used for teaching or very small datasets",
    "Forgetting that after each pass, the last i elements are already sorted and don't need re-checking",
  ],
  examples: [
    {
      language: "javascript",
      code: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
  return arr;
}

console.log(bubbleSort([5, 3, 8, 1, 2])); // [1, 2, 3, 5, 8]`,
    },
    {
      language: "typescript",
      code: `function bubbleSort(arr: number[]): number[] {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

console.log(bubbleSort([5, 3, 8, 1, 2])); // [1, 2, 3, 5, 8]`,
    },
    {
      language: "python",
      code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break  # already sorted
    return arr

print(bubble_sort([5, 3, 8, 1, 2]))  # [1, 2, 3, 5, 8]`,
    },
    {
      language: "java",
      code: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

// Usage
int[] data = {5, 3, 8, 1, 2};
bubbleSort(data);
System.out.println(Arrays.toString(data)); // [1, 2, 3, 5, 8]`,
    },
    {
      language: "go",
      code: `func bubbleSort(arr []int) []int {
	n := len(arr)
	for i := 0; i < n-1; i++ {
		swapped := false
		for j := 0; j < n-1-i; j++ {
			if arr[j] > arr[j+1] {
				arr[j], arr[j+1] = arr[j+1], arr[j]
				swapped = true
			}
		}
		if !swapped {
			break
		}
	}
	return arr
}

// Usage
fmt.Println(bubbleSort([]int{5, 3, 8, 1, 2})) // [1 2 3 5 8]`,
    },
    {
      language: "rust",
      code: `fn bubble_sort(arr: &mut Vec<i32>) {
    let n = arr.len();
    for i in 0..n - 1 {
        let mut swapped = false;
        for j in 0..n - 1 - i {
            if arr[j] > arr[j + 1] {
                arr.swap(j, j + 1);
                swapped = true;
            }
        }
        if !swapped {
            break;
        }
    }
}

// Usage
let mut data = vec![5, 3, 8, 1, 2];
bubble_sort(&mut data);
println!("{:?}", data); // [1, 2, 3, 5, 8]`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

void bubble_sort(int arr[], int len) {
    for (int i = 0; i < len - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < len - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

// Usage
int data[] = {5, 3, 8, 1, 2};
int len = sizeof(data) / sizeof(data[0]);
bubble_sort(data, len);
for (int i = 0; i < len; i++) printf("%d ", data[i]); // 1 2 3 5 8`,
    },
    {
      language: "csharp",
      code: `static void BubbleSort(int[] arr) {
    int n = arr.Length;
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                (arr[j], arr[j + 1]) = (arr[j + 1], arr[j]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

// Usage
int[] data = {5, 3, 8, 1, 2};
BubbleSort(data);
Console.WriteLine(string.Join(", ", data)); // 1, 2, 3, 5, 8`,
    },
    {
      language: "ruby",
      code: `def bubble_sort(arr)
  n = arr.length
  (n - 1).times do |i|
    swapped = false
    (0...(n - 1 - i)).each do |j|
      if arr[j] > arr[j + 1]
        arr[j], arr[j + 1] = arr[j + 1], arr[j]
        swapped = true
      end
    end
    break unless swapped
  end
  arr
end

puts bubble_sort([5, 3, 8, 1, 2]).inspect  # [1, 2, 3, 5, 8]`,
    },
    {
      language: "php",
      code: `<?php
function bubbleSort(&$arr) {
    $n = count($arr);
    for ($i = 0; $i < $n - 1; $i++) {
        $swapped = false;
        for ($j = 0; $j < $n - 1 - $i; $j++) {
            if ($arr[$j] > $arr[$j + 1]) {
                [$arr[$j], $arr[$j + 1]] = [$arr[$j + 1], $arr[$j]];
                $swapped = true;
            }
        }
        if (!$swapped) break;
    }
}

$data = [5, 3, 8, 1, 2];
bubbleSort($data);
echo implode(", ", $data) . "\\n";  // 1, 2, 3, 5, 8`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>

void bubbleSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

// Usage
std::vector<int> data = {5, 3, 8, 1, 2};
bubbleSort(data);
for (int v : data) std::cout << v << " ";  // 1 2 3 5 8`,
    },
    {
      language: "kotlin",
      code: `fun bubbleSort(arr: IntArray) {
    val n = arr.size
    for (i in 0 until n - 1) {
        var swapped = false
        for (j in 0 until n - 1 - i) {
            if (arr[j] > arr[j + 1]) {
                val temp = arr[j]
                arr[j] = arr[j + 1]
                arr[j + 1] = temp
                swapped = true
            }
        }
        if (!swapped) break
    }
}

// Usage
val data = intArrayOf(5, 3, 8, 1, 2)
bubbleSort(data)
println(data.joinToString(", "))  // 1, 2, 3, 5, 8`,
    },
    {
      language: "swift",
      code: `func bubbleSort(_ arr: inout [Int]) {
    let n = arr.count
    for i in 0..<(n - 1) {
        var swapped = false
        for j in 0..<(n - 1 - i) {
            if arr[j] > arr[j + 1] {
                arr.swapAt(j, j + 1)
                swapped = true
            }
        }
        if !swapped { break }
    }
}

// Usage
var data = [5, 3, 8, 1, 2]
bubbleSort(&data)
print(data)  // [1, 2, 3, 5, 8]`,
    },
    {
      language: "solidity",
      code: `// Bubble sort on a memory array (educational — O(n^2) is impractical on-chain)
function bubbleSort(uint[] memory arr) public pure returns (uint[] memory) {
    uint n = arr.length;
    for (uint i = 0; i < n - 1; i++) {
        for (uint j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                (arr[j], arr[j + 1]) = (arr[j + 1], arr[j]);
            }
        }
    }
    return arr;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
bubble_sort() {
    local arr=("$@")
    local n=\${#arr[@]}
    for ((i = 0; i < n - 1; i++)); do
        local swapped=false
        for ((j = 0; j < n - 1 - i; j++)); do
            if [ "\${arr[$j]}" -gt "\${arr[$((j + 1))]}" ]; then
                local temp="\${arr[$j]}"
                arr[$j]="\${arr[$((j + 1))]}"
                arr[$((j + 1))]="$temp"
                swapped=true
            fi
        done
        $swapped || break
    done
    echo "\${arr[@]}"
}

bubble_sort 5 3 8 1 2  # 1 2 3 5 8`,
    },
  ],
  relatedAlgorithms: ["prefix-sum"],
};
