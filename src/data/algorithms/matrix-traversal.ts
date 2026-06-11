import { Algorithm } from "../types";

export const matrixTraversal: Algorithm = {
  slug: "matrix-traversal",
  title: "Matrix Traversal",
  category: "algorithms",
  description: "Matrix traversal visits every element in a 2D array (matrix) using nested loops. The outer loop iterates over rows and the inner loop iterates over columns. Variations include row-major order (left to right, top to bottom), column-major order, spiral traversal, and diagonal traversal. This pattern is essential for image processing, game boards, and grid-based problems.",
  difficulty: "beginner",
  timeComplexity: "O(rows * cols)",
  spaceComplexity: "O(1) for simple traversal / O(rows * cols) if collecting results",
  mentalModel: "Picture reading a book page by page. The outer loop (rows) moves you down line by line. The inner loop (columns) moves you across each line, word by word. You read left to right across one line, then move to the next line and repeat. That's row-major traversal.",
  commonMistakes: [
    "Confusing row and column indices — matrix[row][col], not matrix[col][row]. Mixing them up reads the wrong cells",
    "Off-by-one errors with matrix dimensions — rows = matrix.length, cols = matrix[0].length in most languages",
    "Not checking for an empty matrix or jagged arrays (rows of different lengths)",
    "Using matrix.length for both dimensions instead of distinguishing rows from columns",
    "Forgetting that spiral and diagonal traversals need careful boundary management (top, bottom, left, right pointers)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// Row-major traversal (most common)
function traverseRowMajor(matrix) {
  const result = [];
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      result.push(matrix[row][col]);
    }
  }
  return result;
}

// Spiral traversal
function spiralOrder(matrix) {
  const result = [];
  if (!matrix.length) return result;

  let top = 0, bottom = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) result.push(matrix[top][col]);
    top++;
    for (let row = top; row <= bottom; row++) result.push(matrix[row][right]);
    right--;
    if (top <= bottom) {
      for (let col = right; col >= left; col--) result.push(matrix[bottom][col]);
      bottom--;
    }
    if (left <= right) {
      for (let row = bottom; row >= top; row--) result.push(matrix[row][left]);
      left++;
    }
  }
  return result;
}

const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(traverseRowMajor(matrix)); // [1,2,3,4,5,6,7,8,9]
console.log(spiralOrder(matrix));      // [1,2,3,6,9,8,7,4,5]`,
    },
    {
      language: "typescript",
      code: `function traverseRowMajor(matrix: number[][]): number[] {
  const result: number[] = [];
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      result.push(matrix[row][col]);
    }
  }
  return result;
}

function spiralOrder(matrix: number[][]): number[] {
  const result: number[] = [];
  if (matrix.length === 0) return result;

  let top = 0, bottom = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) result.push(matrix[top][col]);
    top++;
    for (let row = top; row <= bottom; row++) result.push(matrix[row][right]);
    right--;
    if (top <= bottom) {
      for (let col = right; col >= left; col--) result.push(matrix[bottom][col]);
      bottom--;
    }
    if (left <= right) {
      for (let row = bottom; row >= top; row--) result.push(matrix[row][left]);
      left++;
    }
  }
  return result;
}

const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(spiralOrder(matrix)); // [1,2,3,6,9,8,7,4,5]`,
    },
    {
      language: "python",
      code: `# Row-major traversal
def traverse_row_major(matrix):
    result = []
    for row in range(len(matrix)):
        for col in range(len(matrix[row])):
            result.append(matrix[row][col])
    return result

# Spiral traversal
def spiral_order(matrix):
    result = []
    if not matrix:
        return result

    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1
        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1
    return result

matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(traverse_row_major(matrix))  # [1,2,3,4,5,6,7,8,9]
print(spiral_order(matrix))        # [1,2,3,6,9,8,7,4,5]`,
    },
    {
      language: "java",
      code: `// Row-major traversal
public static List<Integer> traverseRowMajor(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    for (int row = 0; row < matrix.length; row++) {
        for (int col = 0; col < matrix[row].length; col++) {
            result.add(matrix[row][col]);
        }
    }
    return result;
}

// Spiral traversal
public static List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    if (matrix.length == 0) return result;

    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++) result.add(matrix[top][col]);
        top++;
        for (int row = top; row <= bottom; row++) result.add(matrix[row][right]);
        right--;
        if (top <= bottom) {
            for (int col = right; col >= left; col--) result.add(matrix[bottom][col]);
            bottom--;
        }
        if (left <= right) {
            for (int row = bottom; row >= top; row--) result.add(matrix[row][left]);
            left++;
        }
    }
    return result;
}

// Usage
int[][] matrix = {{1,2,3},{4,5,6},{7,8,9}};
System.out.println(spiralOrder(matrix)); // [1,2,3,6,9,8,7,4,5]`,
    },
    {
      language: "go",
      code: `func traverseRowMajor(matrix [][]int) []int {
	result := []int{}
	for row := 0; row < len(matrix); row++ {
		for col := 0; col < len(matrix[row]); col++ {
			result = append(result, matrix[row][col])
		}
	}
	return result
}

func spiralOrder(matrix [][]int) []int {
	result := []int{}
	if len(matrix) == 0 {
		return result
	}

	top, bottom := 0, len(matrix)-1
	left, right := 0, len(matrix[0])-1

	for top <= bottom && left <= right {
		for col := left; col <= right; col++ {
			result = append(result, matrix[top][col])
		}
		top++
		for row := top; row <= bottom; row++ {
			result = append(result, matrix[row][right])
		}
		right--
		if top <= bottom {
			for col := right; col >= left; col-- {
				result = append(result, matrix[bottom][col])
			}
			bottom--
		}
		if left <= right {
			for row := bottom; row >= top; row-- {
				result = append(result, matrix[row][left])
			}
			left++
		}
	}
	return result
}

// Usage
matrix := [][]int{{1,2,3},{4,5,6},{7,8,9}}
fmt.Println(spiralOrder(matrix)) // [1 2 3 6 9 8 7 4 5]`,
    },
    {
      language: "rust",
      code: `fn traverse_row_major(matrix: &[Vec<i32>]) -> Vec<i32> {
    let mut result = Vec::new();
    for row in matrix {
        for &val in row {
            result.push(val);
        }
    }
    result
}

fn spiral_order(matrix: &[Vec<i32>]) -> Vec<i32> {
    let mut result = Vec::new();
    if matrix.is_empty() { return result; }

    let (mut top, mut bottom) = (0isize, matrix.len() as isize - 1);
    let (mut left, mut right) = (0isize, matrix[0].len() as isize - 1);

    while top <= bottom && left <= right {
        for col in left..=right { result.push(matrix[top as usize][col as usize]); }
        top += 1;
        for row in top..=bottom { result.push(matrix[row as usize][right as usize]); }
        right -= 1;
        if top <= bottom {
            for col in (left..=right).rev() { result.push(matrix[bottom as usize][col as usize]); }
            bottom -= 1;
        }
        if left <= right {
            for row in (top..=bottom).rev() { result.push(matrix[row as usize][left as usize]); }
            left += 1;
        }
    }
    result
}

// Usage
let matrix = vec![vec![1,2,3], vec![4,5,6], vec![7,8,9]];
println!("{:?}", spiral_order(&matrix)); // [1,2,3,6,9,8,7,4,5]`,
    },
    {
      language: "c",
      code: `#include <stdio.h>

// Row-major traversal
void traverse_row_major(int matrix[][3], int rows, int cols) {
    for (int row = 0; row < rows; row++) {
        for (int col = 0; col < cols; col++) {
            printf("%d ", matrix[row][col]);
        }
    }
    printf("\\n");
}

// Spiral traversal (for square matrix)
void spiral_order(int matrix[][3], int n) {
    int top = 0, bottom = n - 1;
    int left = 0, right = n - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++)
            printf("%d ", matrix[top][col]);
        top++;
        for (int row = top; row <= bottom; row++)
            printf("%d ", matrix[row][right]);
        right--;
        if (top <= bottom) {
            for (int col = right; col >= left; col--)
                printf("%d ", matrix[bottom][col]);
            bottom--;
        }
        if (left <= right) {
            for (int row = bottom; row >= top; row--)
                printf("%d ", matrix[row][left]);
            left++;
        }
    }
    printf("\\n");
}

// Usage
int matrix[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
traverse_row_major(matrix, 3, 3); // 1 2 3 4 5 6 7 8 9
spiral_order(matrix, 3);          // 1 2 3 6 9 8 7 4 5`,
    },
    {
      language: "csharp",
      code: `// Row-major traversal
static List<int> TraverseRowMajor(int[][] matrix) {
    var result = new List<int>();
    for (int row = 0; row < matrix.Length; row++) {
        for (int col = 0; col < matrix[row].Length; col++) {
            result.Add(matrix[row][col]);
        }
    }
    return result;
}

// Spiral traversal
static List<int> SpiralOrder(int[][] matrix) {
    var result = new List<int>();
    if (matrix.Length == 0) return result;

    int top = 0, bottom = matrix.Length - 1;
    int left = 0, right = matrix[0].Length - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++) result.Add(matrix[top][col]);
        top++;
        for (int row = top; row <= bottom; row++) result.Add(matrix[row][right]);
        right--;
        if (top <= bottom) {
            for (int col = right; col >= left; col--) result.Add(matrix[bottom][col]);
            bottom--;
        }
        if (left <= right) {
            for (int row = bottom; row >= top; row--) result.Add(matrix[row][left]);
            left++;
        }
    }
    return result;
}

// Usage
int[][] matrix = {new[]{1,2,3}, new[]{4,5,6}, new[]{7,8,9}};
Console.WriteLine(string.Join(", ", SpiralOrder(matrix))); // 1, 2, 3, 6, 9, 8, 7, 4, 5`,
    },
    {
      language: "ruby",
      code: `def traverse_row_major(matrix)
  result = []
  matrix.each { |row| row.each { |val| result << val } }
  result
end

def spiral_order(matrix)
  result = []
  return result if matrix.empty?
  top, bottom = 0, matrix.length - 1
  left, right = 0, matrix[0].length - 1

  while top <= bottom && left <= right
    (left..right).each { |col| result << matrix[top][col] }
    top += 1
    (top..bottom).each { |row| result << matrix[row][right] }
    right -= 1
    if top <= bottom
      right.downto(left) { |col| result << matrix[bottom][col] }
      bottom -= 1
    end
    if left <= right
      bottom.downto(top) { |row| result << matrix[row][left] }
      left += 1
    end
  end
  result
end

matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
puts traverse_row_major(matrix).inspect  # [1, 2, 3, 4, 5, 6, 7, 8, 9]
puts spiral_order(matrix).inspect        # [1, 2, 3, 6, 9, 8, 7, 4, 5]`,
    },
    {
      language: "php",
      code: `<?php
function traverseRowMajor($matrix) {
    $result = [];
    foreach ($matrix as $row) {
        foreach ($row as $val) {
            $result[] = $val;
        }
    }
    return $result;
}

function spiralOrder($matrix) {
    $result = [];
    if (empty($matrix)) return $result;
    $top = 0; $bottom = count($matrix) - 1;
    $left = 0; $right = count($matrix[0]) - 1;

    while ($top <= $bottom && $left <= $right) {
        for ($col = $left; $col <= $right; $col++) $result[] = $matrix[$top][$col];
        $top++;
        for ($row = $top; $row <= $bottom; $row++) $result[] = $matrix[$row][$right];
        $right--;
        if ($top <= $bottom) {
            for ($col = $right; $col >= $left; $col--) $result[] = $matrix[$bottom][$col];
            $bottom--;
        }
        if ($left <= $right) {
            for ($row = $bottom; $row >= $top; $row--) $result[] = $matrix[$row][$left];
            $left++;
        }
    }
    return $result;
}

$matrix = [[1,2,3],[4,5,6],[7,8,9]];
print_r(spiralOrder($matrix));  // [1, 2, 3, 6, 9, 8, 7, 4, 5]`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <vector>

std::vector<int> traverseRowMajor(const std::vector<std::vector<int>>& matrix) {
    std::vector<int> result;
    for (const auto& row : matrix) {
        for (int val : row) {
            result.push_back(val);
        }
    }
    return result;
}

std::vector<int> spiralOrder(const std::vector<std::vector<int>>& matrix) {
    std::vector<int> result;
    if (matrix.empty()) return result;
    int top = 0, bottom = matrix.size() - 1;
    int left = 0, right = matrix[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int col = left; col <= right; col++) result.push_back(matrix[top][col]);
        top++;
        for (int row = top; row <= bottom; row++) result.push_back(matrix[row][right]);
        right--;
        if (top <= bottom) {
            for (int col = right; col >= left; col--) result.push_back(matrix[bottom][col]);
            bottom--;
        }
        if (left <= right) {
            for (int row = bottom; row >= top; row--) result.push_back(matrix[row][left]);
            left++;
        }
    }
    return result;
}

// Usage
std::vector<std::vector<int>> matrix = {{1,2,3},{4,5,6},{7,8,9}};
auto r = spiralOrder(matrix);
for (int v : r) std::cout << v << " ";  // 1 2 3 6 9 8 7 4 5`,
    },
    {
      language: "kotlin",
      code: `fun traverseRowMajor(matrix: Array<IntArray>): List<Int> {
    val result = mutableListOf<Int>()
    for (row in matrix) {
        for (val_ in row) result.add(val_)
    }
    return result
}

fun spiralOrder(matrix: Array<IntArray>): List<Int> {
    val result = mutableListOf<Int>()
    if (matrix.isEmpty()) return result
    var top = 0; var bottom = matrix.size - 1
    var left = 0; var right = matrix[0].size - 1

    while (top <= bottom && left <= right) {
        for (col in left..right) result.add(matrix[top][col])
        top++
        for (row in top..bottom) result.add(matrix[row][right])
        right--
        if (top <= bottom) {
            for (col in right downTo left) result.add(matrix[bottom][col])
            bottom--
        }
        if (left <= right) {
            for (row in bottom downTo top) result.add(matrix[row][left])
            left++
        }
    }
    return result
}

// Usage
val matrix = arrayOf(intArrayOf(1,2,3), intArrayOf(4,5,6), intArrayOf(7,8,9))
println(spiralOrder(matrix))  // [1, 2, 3, 6, 9, 8, 7, 4, 5]`,
    },
    {
      language: "swift",
      code: `func traverseRowMajor(_ matrix: [[Int]]) -> [Int] {
    var result: [Int] = []
    for row in matrix {
        for val in row { result.append(val) }
    }
    return result
}

func spiralOrder(_ matrix: [[Int]]) -> [Int] {
    var result: [Int] = []
    guard !matrix.isEmpty else { return result }
    var top = 0, bottom = matrix.count - 1
    var left = 0, right = matrix[0].count - 1

    while top <= bottom && left <= right {
        for col in left...right { result.append(matrix[top][col]) }
        top += 1
        for row in top...bottom { result.append(matrix[row][right]) }
        right -= 1
        if top <= bottom {
            for col in stride(from: right, through: left, by: -1) { result.append(matrix[bottom][col]) }
            bottom -= 1
        }
        if left <= right {
            for row in stride(from: bottom, through: top, by: -1) { result.append(matrix[row][left]) }
            left += 1
        }
    }
    return result
}

// Usage
let matrix = [[1,2,3],[4,5,6],[7,8,9]]
print(spiralOrder(matrix))  // [1, 2, 3, 6, 9, 8, 7, 4, 5]`,
    },
    {
      language: "solidity",
      code: `// Row-major traversal of a 2D matrix stored as a flat array
// Solidity has no native 2D arrays with dynamic sizes, so we use a flat representation
function traverseFlat(uint[] memory flat, uint rows, uint cols) public pure returns (uint[] memory) {
    require(flat.length == rows * cols, "Invalid dimensions");
    uint[] memory result = new uint[](flat.length);
    for (uint i = 0; i < flat.length; i++) {
        result[i] = flat[i];
    }
    return result;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
# Bash doesn't natively support 2D arrays, but we can simulate them
traverse_row_major() {
    local rows=$1
    local cols=$2
    shift 2
    local arr=("$@")
    for ((row = 0; row < rows; row++)); do
        for ((col = 0; col < cols; col++)); do
            local idx=$((row * cols + col))
            echo -n "\${arr[$idx]} "
        done
    done
    echo
}

# Flat representation of [[1,2,3],[4,5,6],[7,8,9]]
traverse_row_major 3 3 1 2 3 4 5 6 7 8 9  # 1 2 3 4 5 6 7 8 9`,
    },
  ],
  relatedAlgorithms: ["prefix-sum"],
};
