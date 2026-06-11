import { Algorithm } from "../types";

export const palindromeCheck: Algorithm = {
  slug: "palindrome-check",
  title: "Palindrome Check",
  category: "algorithms",
  description: "A palindrome check determines whether a string or number reads the same forwards and backwards. The classic approach uses two pointers converging from both ends, comparing characters at each step. This is a fundamental string algorithm that teaches pointer-based techniques.",
  difficulty: "beginner",
  timeComplexity: "O(n)",
  spaceComplexity: "O(1)",
  mentalModel: "Picture two people standing at opposite ends of a word, each reading one letter at a time toward the center. If every pair of letters they read matches, the word is a palindrome. If any pair differs, they can stop immediately.",
  commonMistakes: [
    "Forgetting to normalize the input — ignoring case, spaces, and punctuation when the problem requires it",
    "Creating a reversed copy of the string instead of using the more efficient two-pointer approach",
    "Not handling empty strings and single-character strings as valid palindromes",
    "Using == for string comparison in languages where it compares references, not values (Java, C#)",
    "Off-by-one errors when the string length is odd — the middle character doesn't need a pair",
  ],
  examples: [
    {
      language: "javascript",
      code: `function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));   // false
console.log(isPalindrome("a"));       // true`,
    },
    {
      language: "typescript",
      code: `function isPalindrome(str: string): boolean {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello"));   // false`,
    },
    {
      language: "python",
      code: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

# Alternative: slice reversal (less efficient but concise)
def is_palindrome_simple(s):
    return s == s[::-1]

print(is_palindrome("racecar"))  # True
print(is_palindrome("hello"))    # False`,
    },
    {
      language: "java",
      code: `public static boolean isPalindrome(String str) {
    int left = 0;
    int right = str.length() - 1;

    while (left < right) {
        if (str.charAt(left) != str.charAt(right)) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

// Usage
System.out.println(isPalindrome("racecar")); // true
System.out.println(isPalindrome("hello"));   // false`,
    },
    {
      language: "go",
      code: `func isPalindrome(s string) bool {
	runes := []rune(s)
	left, right := 0, len(runes)-1

	for left < right {
		if runes[left] != runes[right] {
			return false
		}
		left++
		right--
	}
	return true
}

// Usage
fmt.Println(isPalindrome("racecar")) // true
fmt.Println(isPalindrome("hello"))   // false`,
    },
    {
      language: "rust",
      code: `fn is_palindrome(s: &str) -> bool {
    let chars: Vec<char> = s.chars().collect();
    let mut left = 0;
    let mut right = chars.len().saturating_sub(1);

    while left < right {
        if chars[left] != chars[right] {
            return false;
        }
        left += 1;
        right -= 1;
    }
    true
}

// Usage
println!("{}", is_palindrome("racecar")); // true
println!("{}", is_palindrome("hello"));   // false`,
    },
    {
      language: "c",
      code: `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

bool is_palindrome(const char *str) {
    int left = 0;
    int right = strlen(str) - 1;

    while (left < right) {
        if (str[left] != str[right]) return false;
        left++;
        right--;
    }
    return true;
}

// Usage
printf("%d\\n", is_palindrome("racecar")); // 1 (true)
printf("%d\\n", is_palindrome("hello"));   // 0 (false)`,
    },
    {
      language: "csharp",
      code: `static bool IsPalindrome(string str) {
    int left = 0;
    int right = str.Length - 1;

    while (left < right) {
        if (str[left] != str[right]) return false;
        left++;
        right--;
    }
    return true;
}

// Usage
Console.WriteLine(IsPalindrome("racecar")); // True
Console.WriteLine(IsPalindrome("hello"));   // False`,
    },
    {
      language: "ruby",
      code: `def is_palindrome(s)
  left, right = 0, s.length - 1
  while left < right
    return false if s[left] != s[right]
    left += 1
    right -= 1
  end
  true
end

puts is_palindrome("racecar")  # true
puts is_palindrome("hello")    # false`,
    },
    {
      language: "php",
      code: `<?php
function isPalindrome($str) {
    $left = 0;
    $right = strlen($str) - 1;
    while ($left < $right) {
        if ($str[$left] !== $str[$right]) return false;
        $left++;
        $right--;
    }
    return true;
}

var_dump(isPalindrome("racecar"));  // bool(true)
var_dump(isPalindrome("hello"));    // bool(false)`,
    },
    {
      language: "cpp",
      code: `#include <iostream>
#include <string>

bool isPalindrome(const std::string& str) {
    int left = 0;
    int right = str.length() - 1;
    while (left < right) {
        if (str[left] != str[right]) return false;
        left++;
        right--;
    }
    return true;
}

// Usage
std::cout << std::boolalpha << isPalindrome("racecar") << std::endl;  // true
std::cout << std::boolalpha << isPalindrome("hello") << std::endl;    // false`,
    },
    {
      language: "kotlin",
      code: `fun isPalindrome(s: String): Boolean {
    var left = 0
    var right = s.length - 1
    while (left < right) {
        if (s[left] != s[right]) return false
        left++
        right--
    }
    return true
}

// Usage
println(isPalindrome("racecar"))  // true
println(isPalindrome("hello"))    // false`,
    },
    {
      language: "swift",
      code: `func isPalindrome(_ s: String) -> Bool {
    let chars = Array(s)
    var left = 0
    var right = chars.count - 1
    while left < right {
        if chars[left] != chars[right] { return false }
        left += 1
        right -= 1
    }
    return true
}

// Usage
print(isPalindrome("racecar"))  // true
print(isPalindrome("hello"))    // false`,
    },
    {
      language: "solidity",
      code: `// Palindrome check for bytes (Solidity has no native string comparison)
function isPalindrome(bytes memory s) public pure returns (bool) {
    uint left = 0;
    uint right = s.length - 1;
    while (left < right) {
        if (s[left] != s[right]) return false;
        left++;
        right--;
    }
    return true;
}`,
    },
    {
      language: "bash",
      code: `#!/bin/bash
is_palindrome() {
    local s="$1"
    local left=0
    local right=$((\${#s} - 1))
    while [ "$left" -lt "$right" ]; do
        if [ "\${s:$left:1}" != "\${s:$right:1}" ]; then
            echo "false"
            return
        fi
        ((left++))
        ((right--))
    done
    echo "true"
}

is_palindrome "racecar"  # true
is_palindrome "hello"    # false`,
    },
  ],
  relatedAlgorithms: ["reverse-string"],
};
