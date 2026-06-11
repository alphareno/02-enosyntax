import { Algorithm } from "../types";

export const reverseString: Algorithm = {
  slug: "reverse-string",
  title: "Reverse String",
  category: "algorithms",
  description: "Reversing a string creates a new string (or modifies in place) where the characters appear in the opposite order. The classic approach uses two pointers swapping characters from both ends toward the center. This is a fundamental string manipulation technique that teaches in-place algorithms and pointer mechanics.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1) in-place / O(n) if creating a new string",
  mentalModel: "Imagine two people holding opposite ends of a rope. They walk toward each other, and every time they meet, they swap what they're holding. When they meet in the middle, the rope is reversed. Each person is a pointer.",
  commonMistakes: [
    "Strings are immutable in many languages (Java, Python, JavaScript, C#) — you can't swap characters in place, so you need a char array or list",
    "Forgetting that Unicode characters can span multiple bytes — reversing bytes can corrupt multi-byte characters",
    "Creating a reversed copy when the problem asks for in-place modification",
    "Off-by-one errors in the loop condition (left < right vs left <= right) — when they're equal, no swap needed",
    "Not considering empty strings and single-character strings as edge cases (already reversed)",
  ],
  examples: [
    {
      language: "javascript",
      code: `// In-place using array (strings are immutable in JS)
function reverseString(str) {
  const chars = str.split('');
  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join('');
}

// Simple built-in approach
function reverseStringSimple(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("hello"));       // "olleh"
console.log(reverseString("racecar"));     // "racecar"
console.log(reverseStringSimple("hello")); // "olleh"`,
    },
    {
      language: "typescript",
      code: `function reverseString(str: string): string {
  const chars = str.split('');
  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join('');
}

// In-place for char array (common in algorithm challenges)
function reverseCharArray(chars: string[]): void {
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
}

console.log(reverseString("hello")); // "olleh"`,
    },
    {
      language: "python",
      code: `# Two-pointer approach
def reverse_string(s):
    chars = list(s)
    left, right = 0, len(chars) - 1
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return ''.join(chars)

# Pythonic approaches
def reverse_string_slice(s):
    return s[::-1]

def reverse_string_builtins(s):
    return ''.join(reversed(s))

print(reverse_string("hello"))        # "olleh"
print(reverse_string_slice("hello"))  # "olleh"
print(reverse_string("racecar"))      # "racecar"`,
    },
    {
      language: "java",
      code: `// In-place with char array
public static void reverseString(char[] chars) {
    int left = 0;
    int right = chars.length - 1;
    while (left < right) {
        char temp = chars[left];
        chars[left] = chars[right];
        chars[right] = temp;
        left++;
        right--;
    }
}

// String version
public static String reverseString(String str) {
    char[] chars = str.toCharArray();
    reverseString(chars);
    return new String(chars);
}

// Usage
System.out.println(reverseString("hello")); // "olleh"
char[] arr = {'h','e','l','l','o'};
reverseString(arr);
System.out.println(new String(arr)); // "olleh"`,
    },
    {
      language: "go",
      code: `// In-place with byte slice
func reverseString(s string) string {
	runes := []rune(s)
	left, right := 0, len(runes)-1

	for left < right {
		runes[left], runes[right] = runes[right], runes[left]
		left++
		right--
	}
	return string(runes)
}

// Usage
fmt.Println(reverseString("hello"))   // "olleh"
fmt.Println(reverseString("racecar")) // "racecar"`,
    },
    {
      language: "rust",
      code: `// In-place with Vec<char>
fn reverse_string(s: &str) -> String {
    let mut chars: Vec<char> = s.chars().collect();
    let mut left = 0;
    let mut right = chars.len().saturating_sub(1);

    while left < right {
        chars.swap(left, right);
        left += 1;
        right -= 1;
    }
    chars.into_iter().collect()
}

// Rust has a built-in method
fn reverse_string_builtin(s: &str) -> String {
    s.chars().rev().collect()
}

// Usage
println!("{}", reverse_string("hello"));        // "olleh"
println!("{}", reverse_string_builtin("hello")); // "olleh"`,
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <string.h>

// In-place with char array
void reverse_string(char *str) {
    int left = 0;
    int right = strlen(str) - 1;

    while (left < right) {
        char temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
}

// Usage
char s1[] = "hello";
reverse_string(s1);
printf("%s\\n", s1); // "olleh"

char s2[] = "racecar";
reverse_string(s2);
printf("%s\\n", s2); // "racecar"`,
    },
    {
      language: "csharp",
      code: `// In-place with char array
static void ReverseString(char[] chars) {
    int left = 0;
    int right = chars.Length - 1;
    while (left < right) {
        (chars[left], chars[right]) = (chars[right], chars[left]);
        left++;
        right--;
    }
}

// String version
static string ReverseString(string str) {
    var chars = str.ToCharArray();
    ReverseString(chars);
    return new string(chars);
}

// Usage
Console.WriteLine(ReverseString("hello")); // "olleh"

// Built-in
char[] arr = {'h','e','l','l','o'};
Array.Reverse(arr);
Console.WriteLine(new string(arr)); // "olleh"`,
    },
    {
      language: "ruby",
      code: `def reverse_string(s)
  chars = s.chars
  left, right = 0, chars.length - 1
  while left < right
    chars[left], chars[right] = chars[right], chars[left]
    left += 1
    right -= 1
  end
  chars.join
end

# Built-in
def reverse_string_builtin(s)
  s.reverse
end

puts reverse_string("hello")        # "olleh"
puts reverse_string("racecar")      # "racecar"
puts reverse_string_builtin("hello") # "olleh"`,
    },
    {
      language: "php",
      code: `<?php
function reverseString($str) {
    $chars = str_split($str);
    $left = 0;
    $right = count($chars) - 1;
    while ($left < $right) {
        [$chars[$left], $chars[$right]] = [$chars[$right], $chars[$left]];
        $left++;
        $right--;
    }
    return implode('', $chars);
}

echo reverseString("hello") . "\\n";    // "olleh"
echo reverseString("racecar") . "\\n";  // "racecar"
// Built-in: strrev("hello")`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <string>
#include <algorithm>

std::string reverseString(std::string str) {
    int left = 0;
    int right = str.length() - 1;
    while (left < right) {
        std::swap(str[left], str[right]);
        left++;
        right--;
    }
    return str;
}

// Usage
std::cout << reverseString("hello") << std::endl;    // "olleh"
std::cout << reverseString("racecar") << std::endl;  // "racecar"
// Built-in: std::reverse(str.begin(), str.end())`,
    },
    {
      language: "kotlin",
      code: `fun reverseString(s: String): String {
    val chars = s.toCharArray()
    var left = 0
    var right = chars.size - 1
    while (left < right) {
        val temp = chars[left]
        chars[left] = chars[right]
        chars[right] = temp
        left++
        right--
    }
    return String(chars)
}

// Usage
println(reverseString("hello"))    // "olleh"
println(reverseString("racecar"))  // "racecar"
// Built-in: s.reversed()`,
    },
    {
      language: "swift",
      code: `func reverseString(_ s: String) -> String {
    var chars = Array(s)
    var left = 0
    var right = chars.count - 1
    while left < right {
        chars.swapAt(left, right)
        left += 1
        right -= 1
    }
    return String(chars)
}

// Usage
print(reverseString("hello"))    // "olleh"
print(reverseString("racecar"))  // "racecar"
// Built-in: String(s.reversed())`,
    },
    {
      language: "solidity",
      code: `// Reverse a bytes array in-place
function reverseBytes(bytes memory s) public pure returns (bytes memory) {
    uint left = 0;
    uint right = s.length - 1;
    while (left < right) {
        (s[left], s[right]) = (s[right], s[left]);
        left++;
        right--;
    }
    return s;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
reverse_string() {
    local s="$1"
    local reversed=""
    for ((i = \${#s} - 1; i >= 0; i--)); do
        reversed+="\${s:$i:1}"
    done
    echo "$reversed"
}

# Two-pointer approach
reverse_string_two_ptr() {
    local s="$1"
    local -a chars
    for ((i = 0; i < \${#s}; i++)); do chars+=("\${s:$i:1}"); done
    local left=0
    local right=$(( \${#chars[@]} - 1 ))
    while [ "$left" -lt "$right" ]; do
        local temp="\${chars[$left]}"
        chars[$left]="\${chars[$right]}"
        chars[$right]="$temp"
        ((left++))
        ((right--))
    done
    local result=""
    for c in "\${chars[@]}"; do result+="\$c"; done
    echo "\$result"
}

reverse_string "hello"         # "olleh"
reverse_string_two_ptr "racecar" # "racecar"`,
    },
  ],
  relatedAlgorithms: ["palindrome-check"],
};
