export const stringData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Strings",
  description: "Sequences of characters.",
  tips: [
    "Understand the time complexity of your language's string operations (some are O(n)).",
    "Hashing (Rabin-Karp) is powerful for substring search problems.",
  ],
  subcategories: [
    {
      name: "Basic ",
      problems: [
        {
          id: 1,
          name: "Reverse String",
          description:
            "Write a function that reverses a string given as an array of characters `char[]`. You must modify the input array in-place with O(1) extra memory.",
          exampleTestCase: {
            input: 's = ["h", "e", "l", "l", "o"]',
            output: '["o", "l", "l", "e", "h"]',
          },
          hints: [
            "Think about swapping characters. If you have a string of length `n`, which character should the first character be swapped with?",
            "Consider using two pointers, one starting from the beginning of the array and one from the end.",
            "How do you move the pointers after each swap? When should the process stop?",
          ],
          tags: ["Arrays", "Strings"],
          topicHints: ["Two Pointers", "In-place Modification", "Reversal"],
          questionLink: {
            questionName: "Reverse String",
            url: "https://leetcode.com/problems/reverse-string/",
          },
          similarQuestions: [
            {
              questionName: "Reverse Vowels of a String",
              url: "https://leetcode.com/problems/reverse-vowels-of-a-string/",
            },
          ],
          followUp: [
            'How would you reverse the words in a sentence (e.g., "hello world" becomes "world hello") while still reversing in-place?',
            "What are the implications if the character array contains multi-byte characters? Does the current approach still work correctly?",
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          id: 2,
          name: "Valid Palindrome",
          description:
            "Given a string `s`, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases.",
          exampleTestCase: {
            input: 's = "A man, a plan, a canal: Panama"',
            output: "true",
          },
          hints: [
            "The core idea is to compare characters from both ends of the string, moving inwards. However, you first need to handle non-alphanumeric characters and case differences.",
            "Use two pointers, `left` starting at the beginning and `right` at the end.",
            "Inside your loop, advance the `left` pointer if it's not on an alphanumeric character. Do the same for the `right` pointer.",
            "Once both pointers are on alphanumeric characters, compare them (after converting to the same case). If they don't match, it's not a palindrome.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: [
            "Two Pointers",
            "Palindrome Detection",
            "String Parsing",
          ],
          questionLink: {
            questionName: "Valid Palindrome",
            url: "https://leetcode.com/problems/valid-palindrome/",
          },
          similarQuestions: [
            {
              questionName: "Valid Palindrome II",
              url: "https://leetcode.com/problems/valid-palindrome-ii/",
            },
          ],
          followUp: [
            "Can you solve this problem without using extra space for a cleaned-up string?",
            "How would the logic change if you were given a linked list of characters instead of a string? What would be the time and space complexity?",
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          id: 4,
          name: "Longest Common Prefix",
          description:
            "Write a function to find the longest common prefix string amongst an array of strings.",
          exampleTestCase: {
            input: 'strs = ["flower","flow","flight"]',
            output: '"fl"',
          },
          hints: [
            "The common prefix cannot be longer than the shortest string in the array.",
            'One approach is "vertical scanning". Compare the first character of all strings, then the second, and so on. Stop when characters don\'t match.',
            "Alternatively, assume the first string is the prefix and then iterate through the rest, shortening the prefix as needed.",
          ],
          tags: ["Strings", "Divide and Conquer", "Trees"],
          topicHints: ["String Comparison", "Trie", "Iteration"],
          questionLink: {
            questionName: "Longest Common Prefix",
            url: "https://leetcode.com/problems/longest-common-prefix/",
          },
          similarQuestions: [
            {
              questionName: "Implement Trie (Prefix Tree)",
              url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
            },
          ],
          followUp: [
            "Describe an alternative approach using a Trie. What would be the time and space complexity of that solution?",
            "How would you solve this using a divide and conquer approach? Analyze its complexity.",
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          id: 18,
          name: "Find the Index of the First Occurrence in a String",
          description:
            "Given two strings, `needle` and `haystack`, return the index of the first occurrence of `needle` in `haystack`.",
          exampleTestCase: {
            input: 'haystack = "sadbutsad", needle = "sad"',
            output: "0",
          },
          hints: [
            "The straightforward approach is to iterate through the `haystack`.",
            "At each character `i` in `haystack`, check if the substring starting at `i` with length `len(needle)` is equal to `needle`.",
            "Be careful with loop bounds. You only need to check starting positions up to `len(haystack) - len(needle)`.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: ["String Matching", "Two Pointers", "Brute Force"],
          questionLink: {
            questionName: "Find the Index of the First Occurrence in a String",
            url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Shortest Palindrome",
              url: "https://leetcode.com/problems/shortest-palindrome/",
            },
          ],
          followUp: [
            "Explain the high-level idea of the KMP algorithm and how it avoids redundant comparisons.",
            "Explain the core idea of the Rabin-Karp algorithm as another efficient alternative.",
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          id: 31,
          name: "String Compression",
          description: "Implement an in-place run-length encoding algorithm.",
          exampleTestCase: {
            input: 'chars = ["a","a","b","b","c","c","c"]',
            output:
              '6, and the first 6 characters of `chars` are ["a","2","b","2","c","3"]',
          },
          hints: [
            "Since modification must be in-place, use separate pointers for reading and writing.",
            "Use a `read` pointer to scan the array and a `write` pointer to place the compressed version.",
            "Use another pointer or a loop to count consecutive identical characters.",
            "After a group ends, write the character, and if the count is > 1, write the digits of the count.",
          ],
          tags: ["Strings", "Arrays"],
          topicHints: [
            "Two Pointers",
            "In-place Modification",
            "String Compression",
            "Run-Length Encoding",
          ],
          questionLink: {
            questionName: "String Compression",
            url: "https://leetcode.com/problems/string-compression/",
          },
          similarQuestions: [
            {
              questionName: "Encode and Decode Strings",
              url: "https://leetcode.com/problems/encode-and-decode-strings/",
            },
          ],
          followUp: [
            "Why is it guaranteed that the `write` pointer never overtakes the `read` pointer?",
            "How would you handle counts greater than 9?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Palindromes",
      problems: [
        {
          id: 3,
          name: "Longest Palindromic Substring",
          description:
            "Given a string `s`, return the longest palindromic substring in `s`.",
          exampleTestCase: {
            input: 's = "babad"',
            output: '"bab"',
          },
          hints: [
            "A palindrome is symmetric around its center. The center can be a single character or between two characters.",
            "Iterate through each character of the string and treat it as a potential center. For each center, expand outwards as long as the characters match.",
            'Remember to handle both odd (e.g., "racecar") and even (e.g., "aabbaa") length cases for each potential center. Keep track of the longest palindrome found.',
          ],
          tags: ["Strings", "Dynamic Programming"],
          topicHints: [
            "Expand Around Center",
            "Dynamic Programming",
            "Manacher's Algorithm",
            "Palindrome Detection",
            "String Matching",
          ],
          questionLink: {
            questionName: "Longest Palindromic Substring",
            url: "https://leetcode.com/problems/longest-palindromic-substring/",
          },
          similarQuestions: [
            {
              questionName: "Palindromic Substrings",
              url: "https://leetcode.com/problems/palindromic-substrings/",
            },
          ],
          followUp: [
            "Explain the dynamic programming approach. What does `dp[i][j]` represent, and what is the recurrence relation?",
            "Describe the key ideas behind Manacher's algorithm, which solves this in O(n) time.",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          id: 26,
          name: "Manacher's Algorithm",
          description: "Find all palindromes in a string in linear time.",
          exampleTestCase: {
            input: 's = "abaa"',
            output:
              'All palindromic substrings: ["a", "b", "a", "a", "aba", "aa"]',
          },
          hints: [
            'The algorithm\'s main challenge is handling odd/even-length palindromes. This is solved by transforming the string: `s = "abaa"` -> `T = #a#b#a#a#`.',
            "Compute an array `P` where `P[i]` is the radius of the palindrome centered at `T[i]`.",
            'Maintain a "palindrome box" `[C, R]` (center and right boundary) with the rightmost reach.',
            'If current position `i` is within this box, use symmetry to initialize `P[i]` based on its "mirror" position, `P[2*C - i]`.',
          ],
          tags: ["Strings", "Advanced Algorithms", "Dynamic Programming"],
          topicHints: [
            "Manacher's Algorithm",
            "Palindrome Detection",
            "Linear Time",
          ],
          questionLink: {
            questionName: "Palindromic Substrings",
            url: "https://leetcode.com/problems/palindromic-substrings/",
          },
          similarQuestions: [
            {
              questionName: "Longest Palindromic Substring",
              url: "https://leetcode.com/problems/longest-palindromic-substring/",
            },
          ],
          followUp: [
            "Explain why the pre-processing of the input string is crucial.",
            "How do you get the original substring length from the radius `P[i]`?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          id: 30,
          name: "Longest Palindromic Substring (All Methods)",
          description:
            "A meta-problem to solve the same task using multiple approaches to compare their trade-offs.",
          exampleTestCase: {
            input: 's = "babad"',
            output: '"bab" or "aba"',
          },
          hints: [
            "DP: `dp[i][j]` is true if `s[i...j]` is a palindrome. Depends on `dp[i+1][j-1]`.",
            "Expand Around Center: Iterate through all `2n-1` possible centers and expand outwards.",
            "Manacher's: Transform the string to handle even/odd cases uniformly and use a `P` array to achieve linear time.",
          ],
          tags: ["Strings", "Dynamic Programming", "Advanced Algorithms"],
          topicHints: [
            "Dynamic Programming",
            "Expand Around Center",
            "Manacher's Algorithm",
            "Palindrome Detection",
          ],
          questionLink: {
            questionName: "Longest Palindromic Substring",
            url: "https://leetcode.com/problems/longest-palindromic-substring/",
          },
          similarQuestions: [
            {
              questionName: "Palindromic Substrings",
              url: "https://leetcode.com/problems/palindromic-substrings/",
            },
          ],
          followUp: [
            "Compare the time and space complexity of the three main approaches. When would you choose one over the other?",
            "For the DP approach, in what order must you fill the `dp` table?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Anagrams & Hashing",
      problems: [
        {
          id: 5,
          name: "Valid Anagram",
          description:
            "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
          exampleTestCase: {
            input: 's = "anagram", t = "nagaram"',
            output: "true",
          },
          hints: [
            "Anagrams must have the exact same characters with the exact same frequencies.",
            "First, check if the lengths are equal. If not, they can't be anagrams.",
            "A hash map (or an array of size 26) can store the frequency of characters in the first string.",
            "Iterate through the second string, decrementing the counts. If you find a character with a zero or non-existent count, it's not an anagram.",
          ],
          tags: ["Strings", "Sorting"],
          topicHints: ["Hash Map", "Frequency Count", "Sorting", "Counter"],
          questionLink: {
            questionName: "Valid Anagram",
            url: "https://leetcode.com/problems/valid-anagram/",
          },
          similarQuestions: [
            {
              questionName: "Group Anagrams",
              url: "https://leetcode.com/problems/group-anagrams/",
            },
          ],
          followUp: [
            "What if the inputs contain Unicode characters? How would you adapt your solution?",
            "Could you solve this with O(1) extra space? What would be the trade-offs? (Hint: sorting).",
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          id: 6,
          name: "Group Anagrams",
          description:
            "Given an array of strings `strs`, group the anagrams together.",
          exampleTestCase: {
            input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
            output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
          },
          hints: [
            "You need a way to identify which strings are anagrams. Anagrams, when sorted, produce the same string. This can be a key.",
            "Use a hash map where the key represents a group and the value is a list of strings in that group.",
            'Iterate through each string, create a "canonical representation" (like a sorted version) for it, and use this as the key.',
            "Add the original string to the list associated with its key. Finally, collect the values from the map.",
          ],
          tags: ["Arrays", "Strings", "Sorting"],
          topicHints: ["Hash Map", "Hashing", "Sorting", "Frequency Count"],
          questionLink: {
            questionName: "Group Anagrams",
            url: "https://leetcode.com/problems/group-anagrams/",
          },
          similarQuestions: [
            {
              questionName: "Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
            },
          ],
          followUp: [
            "Can you think of a keying strategy that avoids sorting and might be faster? (Hint: character counts).",
            "How would your approach handle very large numbers of very long strings? Would memory become a concern?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Sliding Window",
      problems: [
        {
          id: 7,
          name: "Longest Substring Without Repeating Characters",
          description:
            "Given a string `s`, find the length of the longest substring without repeating characters.",
          exampleTestCase: {
            input: 's = "abcabcbb"',
            output: "3",
          },
          hints: [
            'This problem can be solved efficiently using a "sliding window".',
            "Use two pointers, `left` and `right`, to define the window. Use a data structure like a hash set to track characters in the window.",
            "Expand the window with the `right` pointer.",
            "When the character at `right` is already in the set, shrink the window from the `left` until the duplicate is removed. Update the max length at each step.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: [
            "Sliding Window",
            "Hash Set",
            "Two Pointers",
            "Variable-size Sliding Window",
          ],
          questionLink: {
            questionName: "Longest Substring Without Repeating Characters",
            url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Window Substring",
              url: "https://leetcode.com/problems/minimum-window-substring/",
            },
          ],
          followUp: [
            "Can you optimize the sliding window by storing the last seen index of each character? How would that help you move the `left` pointer more efficiently?",
            "What if the input was a stream of characters of unknown length? How would you adapt your algorithm?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          id: 8,
          name: "Minimum Window Substring",
          description:
            "Given two strings `s` and `t`, return the minimum window in `s` which will contain all the characters in `t`.",
          exampleTestCase: {
            input: 's = "ADOBECODEBANC", t = "ABC"',
            output: '"BANC"',
          },
          hints: [
            "This is a classic sliding window problem. First, create a frequency map of the characters in `t`.",
            "Expand the window by moving the `right` pointer. As you do, update a frequency map for the current window. Keep a count of how many required characters you have satisfied.",
            "Once the window contains all characters from `t`, you have a valid window. Now, try to shrink it from the `left` to find the smallest possible valid window.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: [
            "Sliding Window",
            "Hash Map",
            "Frequency Count",
            "Two Pointers",
            "Variable-size Sliding Window",
          ],
          questionLink: {
            questionName: "Minimum Window Substring",
            url: "https://leetcode.com/problems/minimum-window-substring/",
          },
          similarQuestions: [
            {
              questionName: "Permutation in String",
              url: "https://leetcode.com/problems/permutation-in-string/",
            },
          ],
          followUp: [
            "Explain the roles of the `have` vs. `need` counters in the standard solution. Why is this efficient?",
            "What if `t` could contain duplicate characters? Does the frequency map approach handle this correctly? Why?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          id: 9,
          name: "Longest Repeating Character Replacement",
          description:
            "Given a string `s` and an integer `k`, find the length of the longest substring containing the same letter you can get by changing at most `k` other characters.",
          exampleTestCase: {
            input: 's = "AABABBA", k = 1',
            output: "4",
          },
          hints: [
            "This problem asks for the longest substring that satisfies a property, hinting at a sliding window.",
            "The property is: `window_length - count_of_most_frequent_character <= k`.",
            "Expand your window with a `right` pointer. Keep track of character frequencies within the window.",
            "If the condition is violated, shrink the window from the `left`.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: ["Sliding Window", "Frequency Count", "Two Pointers"],
          questionLink: {
            questionName: "Longest Repeating Character Replacement",
            url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
          },
          similarQuestions: [
            {
              questionName: "Max Consecutive Ones III",
              url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
            },
          ],
          followUp: [
            "The key to the O(n) solution is realizing you don't need to shrink the window size, just slide it. Explain why.",
            "How would the problem change if you could replace a character with *any* character, not just uppercase English letters?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          id: 10,
          name: "Maximum Number of Vowels in a Substring of Given Length",
          description:
            "Given a string `s` and an integer `k`, return the maximum number of vowel letters in any substring of `s` with length `k`.",
          exampleTestCase: {
            input: 's = "abciiidef", k = 3',
            output: "3",
          },
          hints: [
            "The substring length `k` is fixed, a perfect use case for a fixed-size sliding window.",
            "Calculate the number of vowels in the first window of size `k`.",
            "Slide the window one position to the right. Instead of recounting, update the count efficiently.",
            "To update, check the character leaving and the character entering the window. Adjust the vowel count accordingly.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: [
            "Sliding Window",
            "Fixed-size Sliding Window",
            "Prefix Sums",
          ],
          questionLink: {
            questionName:
              "Maximum Number of Vowels in a Substring of Given Length",
            url: "https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Average Subarray I",
              url: "https://leetcode.com/problems/maximum-average-subarray-i/",
            },
          ],
          followUp: [
            "How would you solve this if `k` was not fixed, and you had to find the substring with the highest *density* of vowels?",
            'What if there were different "weights" for vowels and you wanted to find the substring of length `k` with the maximum total weight?',
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          id: 11,
          name: "Permutation in String",
          description:
            "Given two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`.",
          exampleTestCase: {
            input: 's1 = "ab", s2 = "eidbaooo"',
            output: "true",
          },
          hints: [
            "We are looking for a substring in `s2` of length `len(s1)` that has the same character counts as `s1`.",
            "This is a fixed-size sliding window problem. The window size is `len(s1)`.",
            "Create a frequency map for `s1` and for the first window in `s2`.",
            "Compare the maps. If they don't match, slide the window one step, efficiently updating the window's frequency map, and compare again.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: [
            "Sliding Window",
            "Frequency Count",
            "Two Pointers",
            "Hash Map",
            "Fixed-size Sliding Window",
          ],
          questionLink: {
            questionName: "Permutation in String",
            url: "https://leetcode.com/problems/permutation-in-string/",
          },
          similarQuestions: [
            {
              questionName: "Find All Anagrams in a String",
              url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
            },
          ],
          followUp: [
            "Compare the sliding window approach to one that sorts `s1` and then checks every sorted substring of `s2`. What are the performance trade-offs?",
            'How does this problem relate to "Minimum Window Substring"?',
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          id: 12,
          name: "Find All Anagrams in a String",
          description:
            "Given two strings `s` and `p`, return an array of all the start indices of `p`'s anagrams in `s`.",
          exampleTestCase: {
            input: 's = "cbaebabacd", p = "abc"',
            output: "[0, 6]",
          },
          hints: [
            'This is almost identical to "Permutation in String", using a fixed-size sliding window.',
            "Create frequency maps for `p` and the initial window in `s`.",
            "The only difference is you don't stop after the first match.",
            "Every time the window's frequency map matches `p`'s, add the window's start index to your result. Continue sliding to the end of `s`.",
          ],
          tags: ["Strings", "Searching"],
          topicHints: [
            "Sliding Window",
            "Frequency Count",
            "Hash Map",
            "Fixed-size Sliding Window",
          ],
          questionLink: {
            questionName: "Find All Anagrams in a String",
            url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Permutation in String",
              url: "https://leetcode.com/problems/permutation-in-string/",
            },
          ],
          followUp: [
            "Instead of comparing full frequency maps at each step, can you maintain a `matches` counter to check for anagrams in O(1) time?",
            "If `p` is much longer than the alphabet size, could that be exploited for optimization?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "String Parsing & Conversions",
      problems: [
        {
          id: 13,
          name: "Roman to Integer",
          description: "Convert a Roman numeral to an integer.",
          exampleTestCase: {
            input: 's = "MCMXCIV"',
            output: "1994",
          },
          hints: [
            "Create a mapping from Roman numeral characters to their integer values.",
            "The value of a numeral depends on the character that follows it.",
            "Iterate through the string. If `value(current) < value(next)`, subtract the current value.",
            "Otherwise, add the current value. Handle the last character separately.",
          ],
          tags: ["Strings", "Math"],
          topicHints: ["String Parsing", "Hash Map", "Iteration"],
          questionLink: {
            questionName: "Roman to Integer",
            url: "https://leetcode.com/problems/roman-to-integer/",
          },
          similarQuestions: [
            {
              questionName: "Integer to Roman",
              url: "https://leetcode.com/problems/integer-to-roman/",
            },
          ],
          followUp: [
            "Explain why checking the next character's value correctly handles all subtractive cases (IV, IX, etc.).",
            'What are some invalid Roman numerals that your algorithm should ideally reject? (e.g., "IIII", "VX"). How would you add validation?',
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          id: 14,
          name: "Integer to Roman",
          description: "Convert an integer to a Roman numeral.",
          exampleTestCase: {
            input: "num = 1994",
            output: '"MCMXCIV"',
          },
          hints: [
            "A greedy approach works best.",
            'Create a list of values and their corresponding Roman symbols (including subtractive ones like "CM" for 900), sorted from largest to smallest.',
            "Iterate while your number is greater than zero. In each step, subtract the largest possible value from your list, and append its symbol to the result.",
          ],
          tags: ["Strings", "Math", "Greedy"],
          topicHints: ["Greedy", "Iteration", "String Generation"],
          questionLink: {
            questionName: "Integer to Roman",
            url: "https://leetcode.com/problems/integer-to-roman/",
          },
          similarQuestions: [
            {
              questionName: "Roman to Integer",
              url: "https://leetcode.com/problems/roman-to-integer/",
            },
          ],
          followUp: [
            "Why does this greedy strategy work for Roman numerals?",
            "Could you solve this without the special subtractive symbols in your map, using only the base symbols (I, V, X, L, C, D, M) and some extra logic?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          id: 15,
          name: "String to Integer (atoi)",
          description:
            "Implement the `myAtoi(string s)` function, which converts a string to a 32-bit signed integer, handling many edge cases.",
          exampleTestCase: {
            input: 's = "   -42"',
            output: "-42",
          },
          hints: [
            "This problem is about carefully handling edge cases in a specific order.",
            "First, discard leading whitespace. Next, check for an optional sign.",
            "Then, read consecutive digits and build the number, stopping at the first non-digit.",
            "The most critical part is handling overflow. Before adding the next digit, check if `current_number` is already too large to be multiplied by 10.",
          ],
          tags: ["Strings", "Math"],
          topicHints: ["String Parsing", "Edge Cases", "State Machine"],
          questionLink: {
            questionName: "String to Integer (atoi)",
            url: "https://leetcode.com/problems/string-to-integer-atoi/",
          },
          similarQuestions: [
            {
              questionName: "Valid Number",
              url: "https://leetcode.com/problems/valid-number/",
            },
          ],
          followUp: [
            "How would you handle overflow and underflow detection *before* the final number exceeds the integer limits?",
            "Could this problem be modeled as a finite state machine? What would the states be?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          id: 16,
          name: "Simplify Path",
          description:
            "Given an absolute Unix-style path, convert it to the simplified canonical path.",
          exampleTestCase: {
            input: 'path = "/home//foo/"',
            output: '"/home/foo"',
          },
          hints: [
            "A stack is perfect for handling the hierarchical nature of file paths.",
            "First, split the input path string by the '/' delimiter.",
            "Iterate through the components. If you see '..', pop from the stack. If you see '.' or an empty string, do nothing.",
            "For any other component, push it onto the stack. Finally, join the components in the stack.",
          ],
          tags: ["Strings", "Stacks & Queues"],
          topicHints: ["Stack", "String Splitting", "String Parsing"],
          questionLink: {
            questionName: "Simplify Path",
            url: "https://leetcode.com/problems/simplify-path/",
          },
          similarQuestions: [
            {
              questionName: "Valid Parentheses",
              url: "https://leetcode.com/problems/valid-parentheses/",
            },
          ],
          followUp: [
            "Why is a stack a particularly well-suited data structure for this problem?",
            'How would you handle a relative path (e.g., "../a/b/../c") instead of an absolute one?',
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          id: 17,
          name: "Valid Number",
          description:
            "Given a string `s`, return whether it is a valid number according to a specific, meticulous set of rules.",
          exampleTestCase: {
            input: 's = "0.8" -> true; s = "95a" -> false',
            output: "",
          },
          hints: [
            "This problem is a direct test of meticulous, state-based parsing. A finite automaton is a clean way to model this.",
            "Think about the different states: start, integer sign, integer part, decimal point, fraction part, exponent symbol, exponent sign, exponent part, end.",
            "For each state, define valid transitions to other states based on the input character (digit, '.', 'e', sign). Any invalid transition means the string is not a valid number.",
          ],
          tags: ["Strings", "Math"],
          topicHints: [
            "State Machine",
            "Finite Automata",
            "String Parsing",
            "Edge Cases",
          ],
          questionLink: {
            questionName: "Valid Number",
            url: "https://leetcode.com/problems/valid-number/",
          },
          similarQuestions: [
            {
              questionName: "String to Integer (atoi)",
              url: "https://leetcode.com/problems/string-to-integer-atoi/",
            },
          ],
          followUp: [
            "Draw a simple state transition diagram for parsing a valid number.",
            "Why is this problem significantly harder than `atoi`? What specific rules make it complex?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Core Matching Algorithms",
      problems: [
        {
          id: 19,
          name: "KMP Algorithm (Knuth-Morris-Pratt)",
          description:
            "A conceptual problem to understand the KMP algorithm by constructing its Longest Proper Prefix (LPS) array.",
          exampleTestCase: {
            input: 'Input Pattern: "AAACAAAA"',
            output: "Output LPS Array: [0, 1, 2, 0, 1, 2, 3, 3]",
          },
          hints: [
            "The LPS array `lps[i]` stores the length of the longest proper prefix of `pattern[0...i]` that is also a suffix of `pattern[0...i]`.",
            "This array can be computed in O(n) time using two pointers on the pattern itself.",
            "Let `length` be the length of the previous longest prefix suffix. If `pattern[i] == pattern[length]`, you extend the match.",
            "If they don't match, you backtrack using the LPS array itself: `length = lps[length-1]`.",
          ],
          tags: ["Strings", "Advanced Algorithms"],
          topicHints: [
            "KMP Algorithm",
            "String Matching",
            "LPS Array",
            "Prefix Function",
            "Dynamic Programming",
          ],
          questionLink: {
            questionName: "Find the Index of the First Occurrence in a String",
            url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Shortest Palindrome",
              url: "https://leetcode.com/problems/shortest-palindrome/",
            },
          ],
          followUp: [
            'Walk through the construction of the LPS array for the pattern `"AABAACAABAA"`.',
            "After computing the LPS array, how is it used during the search phase to achieve linear time?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          id: 20,
          name: "Rabin-Karp Algorithm",
          description:
            "A conceptual problem to understand the Rabin-Karp algorithm's core idea of using a rolling hash.",
          exampleTestCase: {
            input: 'Task: Find "cat" in "bobcat".',
            output:
              'Process: Hash "bob". Slide window right, efficiently updating the hash at each step. When hashes match, verify characters.',
          },
          hints: [
            "The goal is to avoid O(N*M) character comparison by using hashing for O(1) comparison (with a catch).",
            "A polynomial rolling hash is a good choice.",
            'The "rolling" part is key. To get the hash of the next window, subtract the term for the leaving character and add the term for the entering one.',
            "Since hash collisions can occur, when hashes match, you must do a final character-by-character check.",
          ],
          tags: ["Strings", "Advanced Algorithms"],
          topicHints: [
            "Rabin-Karp",
            "String Matching",
            "Rolling Hash",
            "Hashing",
          ],
          questionLink: {
            questionName: "Longest Duplicate Substring",
            url: "https://leetcode.com/problems/longest-duplicate-substring/",
          },
          similarQuestions: [
            {
              questionName: "Repeated DNA Sequences",
              url: "https://leetcode.com/problems/repeated-dna-sequences/",
            },
          ],
          followUp: [
            "What is a hash collision, and how does the Rabin-Karp algorithm handle it?",
            "Why is the choice of the prime modulus and base important for a good hash function?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          id: 25,
          name: "Z Algorithm",
          description:
            "For a string S, compute its Z-array, where Z[i] is the length of the longest substring starting from S[i] that is also a prefix of S.",
          exampleTestCase: {
            input: 's = "abacaba"',
            output: "[7, 0, 1, 0, 3, 0, 1]",
          },
          hints: [
            "A naive O(n²) calculation is too slow. To achieve O(n), we must reuse information.",
            'Maintain a "Z-box" `[L, R]` which is the interval with the rightmost endpoint `R` found so far.',
            "If current index `i` is inside the Z-box, you can use previously computed Z-values to initialize `Z[i]`.",
            "`Z[i]` can be initialized as `min(R-i+1, Z[i-L])`. You then only need to perform explicit comparisons if the match extends beyond `R`.",
          ],
          tags: ["Strings", "Advanced Algorithms"],
          topicHints: ["Z Algorithm", "String Matching", "Linear Time"],
          questionLink: {
            questionName: "Z-function",
            url: "https://codeforces.com/edu/course/2/lesson/3/1/practice/contest/272261/problem/A",
          },
          similarQuestions: [],
          followUp: [
            "Explain how the Z-algorithm can be used for pattern matching. (Hint: `P + '$' + T`).",
            "Compare the Z-algorithm and KMP. What are their similarities and differences?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          id: 27,
          name: "Aho-Corasick Algorithm",
          description:
            "Find all occurrences of multiple patterns in a text efficiently.",
          exampleTestCase: {
            input: 'text = "ushers", patterns = ["he", "she", "his", "hers"]',
            output: 'Matches for "he", "she", and "hers" found.',
          },
          hints: [
            "This algorithm combines a Trie with KMP concepts. First, build a Trie of all patterns.",
            'Add "failure links" to the Trie nodes. A failure link for node `u` points to the longest proper suffix of the string for `u` that is also a prefix in the Trie.',
            "Compute failure links in a breadth-first manner.",
            "To search, traverse the text and Trie. If you can't follow a character, follow a failure link (like KMP's LPS array).",
          ],
          tags: ["Strings", "Advanced Algorithms", "Trees", "Graph Theory"],
          topicHints: [
            "Aho-Corasick",
            "Trie",
            "Finite Automata",
            "Multiple Pattern Matching",
            "KMP",
          ],
          questionLink: {
            questionName: "Aho-Corasick",
            url: "https://codeforces.com/edu/course/2/lesson/6/1/practice/contest/283911/problem/A",
          },
          similarQuestions: [
            {
              questionName: "Word Search II",
              url: "https://leetcode.com/problems/word-search-ii/",
            },
          ],
          followUp: [
            'What is the purpose of the "failure links"?',
            "What happens if one pattern is a substring of another? How does the algorithm report both matches?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Boyer-Moore String Matching",
          description:
            "An efficient string-searching algorithm that uses precomputed tables to shift the pattern significantly when a mismatch occurs. It scans the pattern from right to left.",
          exampleTestCase: {
            input: 'text = "FINDINAHAYSTACKIN", patterns = "HAYSTACK"',
            output: "Match found at index 6.",
          },
          hints: [
            "The algorithm relies on two main heuristics: the **Bad Character Heuristic** and the **Good Suffix Heuristic**.",
            "The **Bad Character Heuristic** pre-processes the pattern to determine the maximum possible shift based on the mismatched character in the text.",
            "The **Good Suffix Heuristic** is used when a suffix of the pattern matches a part of the text, but a mismatch occurs before it. It shifts the pattern to align a different occurrence of the good suffix (or a prefix of the pattern that matches a suffix of the good suffix) with the text.",
            "The algorithm chooses the maximum shift from both heuristics to ensure no potential matches are skipped.",
          ],
          tags: ["Strings", "Advanced Algorithms", "Pattern Matching"],
          topicHints: [
            "Boyer-Moore",
            "String Searching",
            "Bad Character Rule",
            "Good Suffix Rule",
          ],
          questionLink: {
            questionName:
              "Find the Index of the First Occurrence in a String (often used to implement similar algorithms)",
            url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Shortest Palindrome",
              url: "https://leetcode.com/problems/shortest-palindrome/",
            },
            {
              questionName: "Repeated String Match",
              url: "https://leetcode.com/problems/repeated-string-match/",
            },
          ],
          followUp: [
            "How does the Boyer-Moore algorithm achieve a sub-linear average time complexity?",
            "What are the best and worst-case time complexities of the algorithm?",
            "How do the pre-processing steps for the two heuristics contribute to the algorithm's overall efficiency?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          id: 29,
          name: "String Matching with Wildcards",
          description:
            "Implement wildcard pattern matching where `?` matches any single character and `*` matches any sequence of characters.",
          exampleTestCase: {
            input: 's = "adceb", p = "*a*b"',
            output: "true",
          },
          hints: [
            "This is a classic dynamic programming problem. Let `dp[i][j]` be true if the first `i` chars of `s` match the first `j` chars of `p`.",
            "Base case: `dp[0][0] = true`. Handle leading `*`s in the pattern.",
            "Recurrence: If `p[j-1]` is `?` or matches `s[i-1]`, `dp[i][j] = dp[i-1][j-1]`. If `p[j-1]` is `*`, `dp[i][j] = dp[i][j-1]` (empty sequence) `|| dp[i-1][j]` (match one more char).",
          ],
          tags: ["Strings", "Dynamic Programming", "Recursion"],
          topicHints: [
            "Dynamic Programming",
            "2D DP",
            "Memoization",
            "Recursion",
            "Regular Expression Matching",
          ],
          questionLink: {
            questionName: "Wildcard Matching",
            url: "https://leetcode.com/problems/wildcard-matching/",
          },
          similarQuestions: [
            {
              questionName: "Regular Expression Matching",
              url: "https://leetcode.com/problems/regular-expression-matching/",
            },
          ],
          followUp: [
            "Explain the DP state and recurrence relation, especially the two cases for handling `*`.",
            "Can this be solved with a greedy two-pointer approach? What makes it tricky?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          id: 32,
          name: "Automata-based string matching",
          description:
            "A conceptual problem to understand how a finite automaton can be used for pattern matching.",
          exampleTestCase: {
            input: 'Task: Build an automaton for the pattern `"abab"`.',
            output:
              "Process: States 0-4. State `q` means you've matched the first `q` characters. Transitions are based on the next character.",
          },
          hints: [
            "The core is building a 2D `transition` table: `transition[state][char]` -> `next_state`.",
            "To build this for a pattern `P`, for each state `q` and char `c`, the next state is the length of the longest prefix of `P` that is a suffix of `P[0...q-1] + c`.",
            "The KMP LPS array can be used to build this transition table efficiently.",
            "Once the table is built, searching is a simple traversal.",
          ],
          tags: ["Strings", "Advanced Algorithms"],
          topicHints: [
            "Finite Automata",
            "State Machine",
            "String Matching",
            "KMP",
          ],
          questionLink: {
            questionName: "Finite Automata Algorithm for Pattern Searching",
            url: "https://www.geeksforgeeks.org/finite-automata-algorithm-for-pattern-searching/",
          },
          similarQuestions: [
            {
              questionName: "Valid Number",
              url: "https://leetcode.com/problems/valid-number/",
            },
          ],
          followUp: [
            "How does the state transition function relate to the LPS array in KMP?",
            "What are the time and space complexities for the pre-computation and search phases?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Suffix-based Structures",
      problems: [
        {
          id: 21,
          name: "Construct Suffix Array",
          description:
            "Construct a suffix array for a given string, which is an array of the starting indices of all its sorted suffixes.",
          exampleTestCase: {
            input: 's = "banana"',
            output: "[5, 3, 1, 0, 4, 2]",
          },
          hints: [
            "The naive O(n² log n) solution (generate all suffixes, then sort) is too slow.",
            "A standard efficient approach is a form of radix sort. You sort suffixes based on their first `2^k` characters at step `k`.",
            "In each step, you can reuse the sorting information from the previous step to sort based on pairs of blocks. This leads to an O(n log² n) or O(n log n) solution.",
          ],
          tags: ["Strings", "Advanced Algorithms", "Sorting"],
          topicHints: [
            "Suffix Array",
            "Lexicographic Sorting",
            "String Algorithms",
            "Radix Sort",
          ],
          questionLink: {
            questionName: "Suffix Array",
            url: "https://codeforces.com/edu/course/2/lesson/2/1/practice/contest/269101/problem/A",
          },
          similarQuestions: [
            {
              questionName: "Longest Duplicate Substring",
              url: "https://leetcode.com/problems/longest-duplicate-substring/",
            },
          ],
          followUp: [
            "Once you have a suffix array, how can you find the longest repeated substring in O(n) time? (Hint: LCP array).",
            "How can a suffix array be used to find if a pattern `P` exists in the text `T`? What is the complexity?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          id: 22,
          name: "Construct LCP Array",
          description:
            "Given a string and its suffix array, construct the Longest Common Prefix (LCP) array.",
          exampleTestCase: {
            input: 's = "banana", Suffix Array [5, 3, 1, 0, 4, 2]',
            output: "LCP Array: [1, 3, 0, 0, 2, 0]",
          },
          hints: [
            "The LCP array stores `lcp[i] = LCP(suffix[i], suffix[i-1])`. Naive comparison is slow.",
            "Kasai's Algorithm provides a linear-time solution. It relies on the observation that if suffix `T[i]` has an LCP of `h`, then suffix `T[i+1]` has an LCP of at least `h-1`.",
            "You need an auxiliary `rank` array that maps a suffix's start index to its rank in the suffix array.",
            "Iterate through the original string from `i = 0 to n-1` and use the `rank` array and the `h-1` property to compute LCP values efficiently.",
          ],
          tags: ["Strings", "Advanced Algorithms", "Arrays"],
          topicHints: [
            "LCP Array",
            "Suffix Array",
            "Kasai's Algorithm",
            "String Algorithms",
          ],
          questionLink: {
            questionName: "Suffix Array and LCP",
            url: "https://codeforces.com/edu/course/2/lesson/2/2/practice/contest/269101/problem/A",
          },
          similarQuestions: [
            {
              questionName: "Longest Duplicate Substring",
              url: "https://leetcode.com/problems/longest-duplicate-substring/",
            },
          ],
          followUp: [
            "Explain Kasai's Algorithm and the intuition behind the `h >= h-1` property.",
            "How does the combination of a Suffix Array and LCP array help find the number of distinct substrings in a string?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          id: 24,
          name: "Construct Suffix Tree",
          description:
            "Build a suffix tree for a given string, which is a compressed trie of all its suffixes.",
          exampleTestCase: {
            input: 's = "banana$"',
            output: "A compressed trie where edges can be strings.",
          },
          hints: [
            "A Suffix Tree is a *compressed* Trie of all suffixes, meaning nodes with single children are merged.",
            "Ukkonen's Algorithm builds the tree online in O(n) time.",
            "Ukkonen's processes the string character by character, extending the implicit suffix tree at each phase.",
            'It uses "suffix links" to jump between nodes, avoiding re-traversal from the root. This is a highly advanced topic.',
          ],
          tags: ["Strings", "Advanced Algorithms", "Trees", "Design"],
          topicHints: [
            "Suffix Tree",
            "Ukkonen's Algorithm",
            "Compressed Trie",
            "String Algorithms",
          ],
          questionLink: {
            questionName: "Ukkonen's Algorithm for Suffix Tree Construction",
            url: "https://www.geeksforgeeks.org/ukkonens-algorithm-for-online-suffix-tree-construction/",
          },
          similarQuestions: [],
          followUp: [
            "Explain the difference between a Suffix Trie and a Suffix Tree.",
            'What are "suffix links" in Ukkonen\'s algorithm and what purpose do they serve?',
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Other Advanced Techniques",
      problems: [
        {
          id: 23,
          name: "Construct Prefix Tree (Trie)",
          description:
            "Design and implement a Trie data structure supporting `insert`, `search`, and `startsWith`.",
          exampleTestCase: {
            input:
              'insert("apple"), search("apple") -> true, startsWith("app") -> true',
            output: "",
          },
          hints: [
            "A Trie is a tree-like data structure where each node represents a character.",
            "Each node should contain pointers to its children (e.g., in an array or hash map) and a boolean flag to mark if a word ends there.",
            "`insert`: Traverse the Trie from the root, creating new nodes as necessary. Mark the final node as an end-of-word.",
            "`search`: Traverse the Trie. If a path doesn't exist or the final node isn't an end-of-word, return false.",
          ],
          tags: ["Design", "Trees", "Strings", "Implementation"],
          topicHints: ["Trie", "Tree Data Structure", "Hash Map", "Recursion"],
          questionLink: {
            questionName: "Implement Trie (Prefix Tree)",
            url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
          },
          similarQuestions: [
            {
              questionName: "Word Search II",
              url: "https://leetcode.com/problems/word-search-ii/",
            },
          ],
          followUp: [
            "How would you modify the Trie to support deletion of a word?",
            "How can a Trie be used to implement an autocomplete system that suggests the top k frequent words?",
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          id: 28,
          name: "Rolling Hash (Rabin-Karp Extended)",
          description:
            "Use rolling hash combined with other techniques for complex string problems.",
          exampleTestCase: {
            input:
              'Task: Find the length of the longest duplicate substring in `s = "banana"`.',
            output:
              "Process: Binary search on the answer (length `L`). For a given `L`, use a rolling hash to check if any substring of length `L` appears more than once.",
          },
          hints: [
            "The problem asks for the *longest* duplicate substring, which suggests binary searching on the answer.",
            "The `check(L)` function needs to determine if a duplicate substring of length `L` exists.",
            "A rolling hash is perfect for `check(L)`. Slide a window of length `L`, calculate the hash of each substring, and use a hash set to detect duplicates.",
          ],
          tags: ["Strings", "Advanced Algorithms", "Searching"],
          topicHints: [
            "Rolling Hash",
            "Binary Search on Answer",
            "Hashing",
            "Sliding Window",
          ],
          questionLink: {
            questionName: "Longest Duplicate Substring",
            url: "https://leetcode.com/problems/longest-duplicate-substring/",
          },
          similarQuestions: [
            {
              questionName: "Repeated DNA Sequences",
              url: "https://leetcode.com/problems/repeated-dna-sequences/",
            },
          ],
          followUp: [
            "Why is binary search combined with rolling hash an effective strategy for this problem?",
            "How do you handle hash collisions in your `check(L)` function to guarantee correctness?",
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
