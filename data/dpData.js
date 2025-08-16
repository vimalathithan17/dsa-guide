export const dpData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Dynamic Programming",
  description: "Breaking down problems into overlapping subproblems.",
  tips: [
    "Identify the optimal substructure and overlapping subproblems.",
    "Start with a top-down (memoization) approach, then try to convert it to bottom-up (tabulation).",
    "The state of your DP is the most important part to define correctly.",
  ],
  problems: [],
  subcategories: [
    {
      name: "DP on Sequences",
      problems: [
        {
          name: "Fibonacci Number",
          description:
            "Given an integer n, return the n-th Fibonacci number. The Fibonacci sequence is defined as: F₀ = 0, F₁ = 1, and Fₙ = Fₙ₋₁ + Fₙ₋₂ for n > 1.",
          exampleTestCase: {
            input: "n = 4",
            output: "3 (Since F₂=1, F₃=2, F₄=3)",
          },
          hints: [
            "The problem defines a clear recurrence relation. Can you translate this directly into a recursive function?",
            "A direct recursive approach will be too slow due to re-computing the same values (e.g., `fib(3)` is calculated multiple times). How can you store the results of subproblems to avoid this? This is called memoization.",
            "Instead of top-down recursion, can you build the solution from the bottom up? Start with `fib(0)` and `fib(1)` and compute up to `fib(n)`. This is the tabulation (or DP) approach.",
          ],
          followUp: [
            "How would you solve this using only constant space (O(1))?",
            "What if n was very large, such that the result would not fit in a 64-bit integer? How would you handle it?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Memoization",
            "Recursion",
            "Tabulation",
            "Fibonacci",
            "Recurrence Relations",
          ],
          tags: ["Dynamic Programming", "Recursion", "Math"],
          questionLink: {
            questionName: "Fibonacci Number",
            url: "https://leetcode.com/problems/fibonacci-number/",
          },
          similarQuestions: [
            {
              questionName: "Climbing Stairs",
              url: "https://leetcode.com/problems/climbing-stairs/",
            },
            {
              questionName: "N-th Tribonacci Number",
              url: "https://leetcode.com/problems/n-th-tribonacci-number/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Climbing Stairs",
          description:
            "You are climbing a staircase that takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
          exampleTestCase: {
            input: "n = 3",
            output: "3 (Ways: 1+1+1, 1+2, 2+1)",
          },
          hints: [
            "To reach step `n`, where could you have come from? You could only have been at step `n-1` or step `n-2`.",
            "The number of ways to reach step `n` is the sum of the number of ways to reach step `n-1` and the number of ways to reach step `n-2`.",
            "This recurrence relation is identical to the Fibonacci sequence. You can solve it using the same DP techniques.",
          ],
          followUp: [
            "What if you could climb 1, 2, or k steps at a time? How does the recurrence change?",
            "If some steps were broken and couldn't be stepped on, how would you modify your solution?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Fibonacci",
            "Memoization",
            "Tabulation",
            "Recurrence Relations",
          ],
          tags: ["Dynamic Programming", "Math"],
          questionLink: {
            questionName: "Climbing Stairs",
            url: "https://leetcode.com/problems/climbing-stairs/",
          },
          similarQuestions: [
            {
              questionName: "Min Cost Climbing Stairs",
              url: "https://leetcode.com/problems/min-cost-climbing-stairs/",
            },
            {
              questionName: "Fibonacci Number",
              url: "https://leetcode.com/problems/fibonacci-number/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Min Cost Climbing Stairs",
          description:
            "You are given an integer array `cost` where `cost[i]` is the cost of the i-th step on a staircase. Once you pay the cost, you can either climb one or two steps. You can start from either step 0 or step 1. Return the minimum cost to reach the top of the floor.",
          exampleTestCase: {
            input: "cost = [10, 15, 20]",
            output:
              "15 (Start at index 1, pay 15, and climb two steps to the top).",
          },
          hints: [
            "Let `dp[i]` be the minimum cost to reach step `i`.",
            "To reach step `i`, you must have come from either step `i-1` or `i-2`.",
            "The cost to reach step `i` is `cost[i]` plus the minimum cost of reaching the step you came from. So, `dp[i] = cost[i] + min(dp[i-1], dp[i-2])`.",
            'The final answer is the minimum of the costs to reach the last two steps, as you can take one or two steps from them to get to the "top".',
          ],
          followUp: [
            "Can you solve this by modifying the input array in-place to achieve O(1) extra space?",
            "What if the cost of climbing one step versus two steps was different (e.g., cost1[i] for one step, cost2[i] for two steps)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Array",
            "In-place Modification",
            "Tabulation",
          ],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Min Cost Climbing Stairs",
            url: "https://leetcode.com/problems/min-cost-climbing-stairs/",
          },
          similarQuestions: [
            {
              questionName: "Climbing Stairs",
              url: "https://leetcode.com/problems/climbing-stairs/",
            },
            {
              questionName: "House Robber",
              url: "https://leetcode.com/problems/house-robber/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Maximum Subarray",
          description:
            "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
          exampleTestCase: {
            input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
            output:
              "6 (The subarray `[4, -1, 2, 1]` has the largest sum of 6).",
          },
          hints: [
            "Iterate through the array, keeping track of the maximum sum found so far.",
            "For each element, you have two choices: either start a new subarray with the current element, or extend the previous subarray by adding the current element to it.",
            "Let `current_max` be the maximum sum of a subarray ending at the current position. `current_max` is either the current number itself, or the current number plus the `current_max` of the previous position.",
            "The global `max_so_far` is the maximum of all `current_max` values seen during the iteration. This is the core idea of Kadane's Algorithm.",
          ],
          followUp: [
            "Solve this problem using a Divide and Conquer approach.",
            "How would you modify the algorithm to return the start and end indices of the maximum subarray?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Kadane's Algorithm",
            "Array",
            "Divide and Conquer",
            "Prefix Sums",
          ],
          tags: ["Dynamic Programming", "Arrays", "Divide and Conquer"],
          questionLink: {
            questionName: "Maximum Subarray",
            url: "https://leetcode.com/problems/maximum-subarray/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
            {
              questionName: "Maximum Sum Circular Subarray",
              url: "https://leetcode.com/problems/maximum-sum-circular-subarray/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "House Robber",
          description:
            "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money, but you cannot rob two adjacent houses. Given an array of integers `nums` representing the amount of money in each house, return the maximum amount you can rob.",
          exampleTestCase: {
            input: "nums = [2, 7, 9, 3, 1]",
            output:
              "12 (Rob house 1 (2), house 3 (9), and house 5 (1). Total = 12).",
          },
          hints: [
            "For each house, you have a choice: to rob it or not to rob it.",
            "If you rob house `i`, you cannot rob house `i-1`. The total money would be `nums[i]` plus the max you could have robbed up to house `i-2`.",
            "If you don't rob house `i`, the total money is simply the max you could have robbed up to house `i-1`.",
            "Let `dp[i]` be the maximum money robbed up to house `i`. The recurrence is `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`.",
          ],
          followUp: [
            "What if the houses were arranged in a circle, meaning the first and last houses are now considered adjacent?",
            "What if robbing a house `i` gives you `nums[i]` but also alerts the neighbors `i-1` and `i+1`, and also `i-2` and `i+2`? How would the state transition change?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Array",
            "Recurrence Relations",
            "Tabulation",
          ],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "House Robber",
            url: "https://leetcode.com/problems/house-robber/",
          },
          similarQuestions: [
            {
              questionName: "House Robber II",
              url: "https://leetcode.com/problems/house-robber-ii/",
            },
            {
              questionName: "Delete and Earn",
              url: "https://leetcode.com/problems/delete-and-earn/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Longest Increasing Subsequence",
          description:
            "Given an integer array `nums`, return the length of the longest strictly increasing subsequence.",
          exampleTestCase: {
            input: "nums = [10, 9, 2, 5, 3, 7, 101, 18]",
            output: "4 (The LIS is `[2, 3, 7, 101]`)",
          },
          hints: [
            "(O(n²) approach) Let `dp[i]` be the length of the longest increasing subsequence that *ends* with the element `nums[i]`.",
            "To compute `dp[i]`, you need to look at all previous elements `nums[j]` where `j < i`. If `nums[j] < nums[i]`, then you can potentially extend the subsequence ending at `j`.",
            "The recurrence is `dp[i] = 1 + max(dp[j])` for all `j < i` where `nums[j] < nums[i]`. The final answer is the maximum value in the `dp` array.",
            "(O(n log n) approach) Think about building the subsequence itself. Maintain an array (let's call it `tails`) that stores the smallest tail of all increasing subsequences with length `i+1` at `tails[i]`. When processing a new number, use binary search on `tails` to find where it fits.",
          ],
          followUp: [
            "Can you achieve a time complexity of O(n log n)?",
            "How would you modify the O(n log n) approach to reconstruct the actual longest increasing subsequence, not just its length?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Binary Search",
            "Patience Sorting",
            "Longest Increasing Subsequence",
            "Array",
          ],
          tags: ["Dynamic Programming", "Arrays", "Searching"],
          questionLink: {
            questionName: "Longest Increasing Subsequence",
            url: "https://leetcode.com/problems/longest-increasing-subsequence/",
          },
          similarQuestions: [
            {
              questionName: "Number of Longest Increasing Subsequence",
              url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/",
            },
            {
              questionName: "Russian Doll Envelopes",
              url: "https://leetcode.com/problems/russian-doll-envelopes/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Longest Palindromic Substring",
          description:
            "Given a string s, return the longest substring of s that is a palindrome.",
          exampleTestCase: {
            input: 's = "babad"',
            output: '"bab" (`"aba"` is also a valid answer).',
          },
          hints: [
            "A substring is a palindrome if its start and end characters are the same, AND the substring between them is also a palindrome.",
            "(DP Approach) Let `dp[i][j]` be a boolean indicating if the substring from index `i` to `j` is a palindrome.",
            "The recurrence is `dp[i][j] = (s[i] == s[j]) and dp[i+1][j-1]`. The base cases are single characters (`dp[i][i] = true`) and two-character strings (`dp[i][i+1] = (s[i] == s[i+1])`).",
            "(Expand Around Center) A palindrome is symmetric around its center. There are `2n-1` possible centers (n single characters and n-1 spaces between characters). Iterate through each center and expand outwards to find the longest palindrome. This approach is often simpler to implement and uses O(1) space.",
          ],
          followUp: [
            "Can you solve this without using O(n²) space for the DP table?",
            "How does this problem relate to Manacher's algorithm, and what benefits does it offer?",
          ],
          topicHints: [
            "Dynamic Programming",
            "String",
            "Expand Around Center",
            "Manacher's Algorithm",
            "Palindrome Detection",
          ],
          tags: ["Dynamic Programming", "Strings"],
          questionLink: {
            questionName: "Longest Palindromic Substring",
            url: "https://leetcode.com/problems/longest-palindromic-substring/",
          },
          similarQuestions: [
            {
              questionName: "Longest Palindromic Subsequence",
              url: "https://leetcode.com/problems/longest-palindromic-subsequence/",
            },
            {
              questionName: "Palindromic Substrings",
              url: "https://leetcode.com/problems/palindromic-substrings/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Longest Common Subsequence",
          description:
            "Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.",
          exampleTestCase: {
            input: 'text1 = "abcde", text2 = "ace"',
            output: '3 (The longest common subsequence is "ace")',
          },
          hints: [
            "Let `dp[i][j]` be the length of the LCS for the prefixes `text1[0...i-1]` and `text2[0...j-1]`.",
            "Consider the characters `text1[i-1]` and `text2[j-1]`. What are the two main cases?",
            "Case 1: The characters match (`text1[i-1] == text2[j-1]`). The LCS length is 1 plus the LCS of the strings without these characters, i.e., `1 + dp[i-1][j-1]`.",
            "Case 2: The characters do not match. The LCS is the maximum of the LCS of (`text1` without its last char, `text2`) and (`text1`, `text2` without its last char), i.e., `max(dp[i-1][j], dp[i][j-1])`.",
          ],
          followUp: [
            "How would you reconstruct the actual longest common subsequence string itself?",
            "Can you optimize the space complexity from O(m*n) to O(min(m,n))?",
          ],
          topicHints: [
            "Dynamic Programming",
            "2D DP",
            "String",
            "Tabulation",
            "Memoization",
          ],
          tags: ["Dynamic Programming", "Strings"],
          questionLink: {
            questionName: "Longest Common Subsequence",
            url: "https://leetcode.com/problems/longest-common-subsequence/",
          },
          similarQuestions: [
            {
              questionName: "Edit Distance",
              url: "https://leetcode.com/problems/edit-distance/",
            },
            {
              questionName: "Shortest Common Supersequence",
              url: "https://leetcode.com/problems/shortest-common-supersequence/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Distinct Subsequences",
          description:
            "Given two strings s and t, return the number of distinct subsequences of s which equals t.",
          exampleTestCase: {
            input: 's = "rabbbit", t = "rabbit"',
            output: "3",
          },
          hints: [
            "Let `dp[i][j]` be the number of distinct subsequences of `s[0...i-1]` that form `t[0...j-1]`.",
            "Consider the characters `s[i-1]` and `t[j-1]`.",
            "If `s[i-1] != t[j-1]`, then `s[i-1]` cannot be used to form the subsequence `t[0...j-1]`. So, `dp[i][j] = dp[i-1][j]`.",
            "If `s[i-1] == t[j-1]`, then `s[i-1]` can either be used to match `t[j-1]` (contributing `dp[i-1][j-1]` ways) or not be used (contributing `dp[i-1][j]` ways). So, `dp[i][j] = dp[i-1][j-1] + dp[i-1][j]`.",
          ],
          followUp: [
            "How can you optimize the space complexity from O(m*n) to O(n), where n is the length of string t?",
            "What would happen if the numbers become too large? What data type should you use?",
          ],
          topicHints: ["Dynamic Programming", "2D DP", "String", "Tabulation"],
          tags: ["Dynamic Programming", "Strings"],
          questionLink: {
            questionName: "Distinct Subsequences",
            url: "https://leetcode.com/problems/distinct-subsequences/",
          },
          similarQuestions: [
            {
              questionName: "Longest Common Subsequence",
              url: "https://leetcode.com/problems/longest-common-subsequence/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Regular Expression Matching",
          description:
            "Given an input string s and a pattern p, implement regular expression matching with support for '.' (matches any single character) and '*' (matches zero or more of the preceding element).",
          exampleTestCase: {
            input: 's = "aab", p = "c*a*b"',
            output: "true",
          },
          hints: [
            "This is a matching problem, which often suggests a 2D DP table. Let `dp[i][j]` be true if the first `i` characters of `s` match the first `j` characters of `p`.",
            "Handle the simple cases first. If `p[j-1]` is a normal character or `.`, `dp[i][j]` is true only if `s[i-1]` matches and `dp[i-1][j-1]` is true.",
            "The tricky case is `*`. If `p[j-1]` is `*`, it corresponds to the character `p[j-2]`. The `*` can mean two things: zero occurrences of `p[j-2]`, or one or more occurrences.",
            "If `*` means zero occurrences, the match depends on `dp[i][j-2]`. If `*` means one or more occurrences, the match depends on `s[i-1]` matching `p[j-2]` AND `dp[i-1][j]` (we use the `*` to match `s[i-1]` and see if the rest of `s` matches the same pattern `p` up to `j`).",
          ],
          followUp: [
            "How does this problem differ from \"Wildcard Matching\" (where '*' matches any sequence of characters)?",
            "Could you implement this using recursion with memoization? What would the state of your recursive function be?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Recursion",
            "String Matching",
            "Regular Expression Matching",
            "Finite Automata",
          ],
          tags: ["Dynamic Programming", "Strings", "Recursion"],
          questionLink: {
            questionName: "Regular Expression Matching",
            url: "https://leetcode.com/problems/regular-expression-matching/",
          },
          similarQuestions: [
            {
              questionName: "Wildcard Matching",
              url: "https://leetcode.com/problems/wildcard-matching/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Edit Distance",
          description:
            "Given two strings word1 and word2, return the minimum number of operations (insert, delete, or replace a character) required to convert word1 to word2.",
          exampleTestCase: {
            input: 'word1 = "horse", word2 = "ros"',
            output: "3 (replace 'h' with 'r', remove 'r', remove 'e').",
          },
          hints: [
            "This is a classic 2D DP problem. Let `dp[i][j]` be the minimum edit distance between the first `i` characters of `word1` and the first `j` characters of `word2`.",
            "If `word1[i-1] == word2[j-1]`, no operation is needed for these characters. The cost is the same as the cost for the strings without them: `dp[i][j] = dp[i-1][j-1]`.",
            "If `word1[i-1] != word2[j-1]`, you have three choices:\n* Replace `word1[i-1]` with `word2[j-1]`. Cost: `1 + dp[i-1][j-1]`.\n* Delete `word1[i-1]`. Cost: `1 + dp[i-1][j]`.\n* Insert `word2[j-1]`. Cost: `1 + dp[i][j-1]`.",
            "`dp[i][j]` is the minimum of these three choices. Initialize the base cases for empty strings correctly.",
          ],
          followUp: [
            'How can you trace back through the DP table to find the actual sequence of operations (e.g., "replace h with r")?',
            "What if the costs for insertion, deletion, and replacement were different (e.g., cost_ins=2, cost_del=3, cost_rep=1)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "2D DP",
            "String Matching",
            "Memoization",
            "Tabulation",
          ],
          tags: ["Dynamic Programming", "Strings"],
          questionLink: {
            questionName: "Edit Distance",
            url: "https://leetcode.com/problems/edit-distance/",
          },
          similarQuestions: [
            {
              questionName: "Minimum ASCII Delete Sum for Two Strings",
              url: "https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/",
            },
            {
              questionName: "Delete Operation for Two Strings",
              url: "https://leetcode.com/problems/delete-operation-for-two-strings/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "DP on Grids",
      problems: [
        {
          name: "Unique Paths",
          description:
            "A robot is located at the top-left corner of an m x n grid. The robot can only move either down or right. How many unique paths are there to the bottom-right corner?",
          exampleTestCase: {
            input: "m = 3, n = 7",
            output: "28",
          },
          hints: [
            "To reach cell `(i, j)`, the robot must have come from either `(i-1, j)` (from above) or `(i, j-1)` (from the left).",
            "The number of ways to reach `(i, j)` is the sum of the number of ways to reach `(i-1, j)` and the number of ways to reach `(i, j-1)`.",
            "Let `dp[i][j]` be the number of unique paths to cell `(i, j)`. The recurrence is `dp[i][j] = dp[i-1][j] + dp[i][j-1]`.",
            "Initialize the first row and first column to 1, as there is only one way to reach any cell in them.",
          ],
          followUp: [
            "What if there are obstacles in the grid? An obstacle is marked as 1 and an empty space as 0.",
            "Can you solve this using combinatorics instead of DP? (Hint: think about the total number of right moves and down moves required).",
          ],
          topicHints: [
            "Dynamic Programming",
            "Grid DP",
            "Combinatorics",
            "2D DP",
          ],
          tags: ["Dynamic Programming", "Math", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Unique Paths",
            url: "https://leetcode.com/problems/unique-paths/",
          },
          similarQuestions: [
            {
              questionName: "Unique Paths II",
              url: "https://leetcode.com/problems/unique-paths-ii/",
            },
            {
              questionName: "Minimum Path Sum",
              url: "https://leetcode.com/problems/minimum-path-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Unique Paths II",
          description:
            "A robot is at the top-left corner of an `m x n` grid with obstacles. The robot can only move down or right. Find the number of unique paths to the bottom-right corner.",
          exampleTestCase: {
            input: "obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]",
            output: "2",
          },
          hints: [
            "This is an extension of the `Unique Paths` problem with the added complexity of obstacles.",
            "The dynamic programming approach is the most suitable here. You'll still use a `dp` table of size `m x n` to store the number of paths.",
            "The recurrence relation is the same: `dp[i][j] = dp[i-1][j] + dp[i][j-1]`. However, if the current cell `(i,j)` contains an obstacle, `dp[i][j]` should be 0.",
            "You need to handle the base cases carefully. If the starting cell `(0,0)` is an obstacle, there are 0 paths. The first row and column also need to be initialized with 1s until an obstacle is encountered, at which point all subsequent cells in that row/column will have 0 paths.",
          ],
          followUp: [
            "How would you handle a non-rectangular grid?",
            "What if the robot could also move diagonally?",
          ],
          topicHints: ["Dynamic Programming", "Grid Traversal", "Memoization"],
          tags: ["2D Arrays / Matrices", "Dynamic Programming", "Memoization"],
          questionLink: {
            questionName: "Unique Paths II (LeetCode)",
            url: "https://leetcode.com/problems/unique-paths-ii/",
          },
          similarQuestions: [
            {
              questionName: "Unique Paths",
              url: "https://leetcode.com/problems/unique-paths/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Minimum Path Sum",
          description:
            "Given an m x n grid filled with non-negative numbers, find a path from the top-left to the bottom-right corner which minimizes the sum of all numbers along its path. You can only move either down or right.",
          exampleTestCase: {
            input: "grid = [[1,3,1],[1,5,1],[4,2,1]]",
            output: "7 (The path 1→3→1→1→1 has the minimal sum).",
          },
          hints: [
            'This is very similar to "Unique Paths". Instead of counting ways, we are minimizing a sum.',
            "Let `dp[i][j]` be the minimum path sum to reach cell `(i, j)`.",
            "To reach `(i, j)`, you must come from `(i-1, j)` or `(i, j-1)`. You should choose the path with the smaller sum.",
            "The recurrence is `dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])`.",
          ],
          followUp: [
            "Can you solve this in-place, modifying the grid to store the DP states, thus using O(1) extra space?",
            "How would you reconstruct the path that gives the minimum sum?",
          ],
          topicHints: ["Dynamic Programming", "2D DP", "Grid DP", "Array"],
          tags: ["Dynamic Programming", "Arrays", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Minimum Path Sum",
            url: "https://leetcode.com/problems/minimum-path-sum/",
          },
          similarQuestions: [
            {
              questionName: "Unique Paths",
              url: "https://leetcode.com/problems/unique-paths/",
            },
            {
              questionName: "Dungeon Game",
              url: "https://leetcode.com/problems/dungeon-game/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Minimal Falling Path Sum",
          description:
            "Given an n x n array of integers `matrix`, return the minimum sum of any falling path. A falling path starts at any element in the first row and chooses an element in the next row that is either directly below or diagonally left/right.",
          exampleTestCase: {
            input: "matrix = [[2,1,3],[6,5,4],[7,8,9]]",
            output: "13 (Path: 1 -> 4 -> 8 or 1 -> 5 -> 7).",
          },
          hints: [
            "Work from the second row downwards. Modifying the matrix in-place is a good strategy.",
            "For each cell `(r, c)` in the matrix, the minimum path sum to reach it from the top must come from one of three cells in the row above: `(r-1, c-1)`, `(r-1, c)`, or `(r-1, c+1)`.",
            "Update the value of `matrix[r][c]` to be `matrix[r][c] + min(path from above)`.",
            "After iterating through the entire matrix, the minimum value in the last row will be the answer.",
          ],
          followUp: [
            "What if the grid was not square (i.e., m x n)?",
            "What if you could not move to a column you just came from in the previous step?",
          ],
          topicHints: ["Dynamic Programming", "2D DP", "Grid DP", "Array"],
          tags: ["Dynamic Programming", "Arrays", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Minimal Falling Path Sum",
            url: "https://leetcode.com/problems/minimum-falling-path-sum/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Falling Path Sum II",
              url: "https://leetcode.com/problems/minimum-falling-path-sum-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximal Square",
          description:
            "Given an m x n binary matrix filled with 0's and 1's, find the largest square containing only 1's and return its area.",
          exampleTestCase: {
            input:
              'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
            output:
              "4 (The largest square has side length 2, so area is 2² = 4).",
          },
          hints: [
            "Let `dp[i][j]` represent the side length of the largest square of `1`s whose bottom-right corner is at `matrix[i-1][j-1]`.",
            "If `matrix[i-1][j-1]` is '0', then `dp[i][j]` must be 0.",
            "If `matrix[i-1][j-1]` is '1', the size of the square is limited by its neighbors. A square of side `k` at `(i,j)` requires squares of side `k-1` to exist at `(i-1, j)`, `(i, j-1)`, and `(i-1, j-1)`.",
            "The recurrence is `dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`. The answer is the square of the maximum value found in the `dp` table.",
          ],
          followUp: [
            "Instead of the area, how would you return the coordinates of the top-left corner of the largest square?",
            'How would you solve this for the "Maximal Rectangle" of all 1s?',
          ],
          topicHints: [
            "Dynamic Programming",
            "2D DP",
            "Grid DP",
            "Matrix Manipulation",
          ],
          tags: ["Dynamic Programming", "Arrays", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Maximal Square",
            url: "https://leetcode.com/problems/maximal-square/",
          },
          similarQuestions: [
            {
              questionName: "Count Square Submatrices with All Ones",
              url: "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
            },
            {
              questionName: "Largest Rectangle in Histogram",
              url: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximal Rectangle Sum",
          description:
            "Given a 2D matrix of integers, find the submatrix with the largest sum.",
          exampleTestCase: {
            input: "matrix = [[1, 2, -1], [-2, 3, 4], [-3, 5, -2]]",
            output: "13",
          },
          hints: [
            "This problem can be solved by reducing the 2D problem to a 1D problem.",
            "Iterate through all possible pairs of top and bottom rows of the submatrix. For each pair, create a temporary 1D array where each element is the sum of the corresponding column's elements between these two rows.",
            "With this temporary 1D array, the problem becomes finding the maximum subarray sum, which can be solved efficiently using **Kadane's algorithm**.",
            "Kadane's algorithm can find the maximum subarray sum in O(n) time. Since you are iterating through all pairs of rows, the total time complexity of this approach will be O(m^2 * n).",
          ],
          followUp: [
            "How would you find the maximal rectangle of '1's in a binary matrix? This is a different but related problem.",
            "Can you find the maximal submatrix sum with a time complexity better than O(m^2 * n)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Kadane's Algorithm",
            "Subarray Sum",
          ],
          tags: ["2D Arrays / Matrices", "Dynamic Programming"],
          questionLink: {
            questionName: "Maximum Sum Rectangular Submatrix (GeeksforGeeks)",
            url: "https://www.geeksforgeeks.org/maximum-sum-rectangle-in-a-2d-matrix-dp-27/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Subarray",
              url: "https://leetcode.com/problems/maximum-subarray/",
            },
            {
              questionName: "Largest Rectangle in Histogram",
              url: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Count Square Submatrices with All Ones",
          description:
            "Given an m x n matrix of ones and zeros, return how many square submatrices have all ones.",
          exampleTestCase: {
            input: "matrix = [[0,1,1,1],[1,1,1,1],[0,1,1,1]]",
            output: "15",
          },
          hints: [
            'This problem is a variation of "Maximal Square". The same DP state can be used.',
            "Let `dp[i][j]` be the side length of the largest square whose bottom-right corner is `(i, j)`.",
            "The key insight is that if `dp[i][j]` is `k`, it means there is not only a `k x k` square ending at `(i, j)`, but also a `(k-1) x (k-1)` square, a `(k-2) x (k-2)` square, and so on, all ending at `(i, j)`.",
            "Therefore, the value `dp[i][j]` directly represents the number of squares ending at that position. The total answer is the sum of all values in the `dp` table.",
          ],
          followUp: [
            'Explain the relationship between the DP state in this problem and the DP state in the "Maximal Square" problem.',
            "Can you solve this using O(n) space instead of O(m*n)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "2D DP",
            "Grid DP",
            "Matrix Manipulation",
          ],
          tags: ["Dynamic Programming", "Arrays", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Count Square Submatrices with All Ones",
            url: "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
          },
          similarQuestions: [
            {
              questionName: "Maximal Square",
              url: "https://leetcode.com/problems/maximal-square/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Perfect Squares",
          description:
            "Given an integer n, return the least number of perfect square numbers that sum to n. A perfect square is an integer that is the square of an integer.",
          exampleTestCase: {
            input: "n = 12",
            output: "3 (12 = 4 + 4 + 4).",
          },
          hints: [
            "This can be framed as a DP problem. Let `dp[i]` be the least number of perfect squares that sum to `i`.",
            "To compute `dp[i]`, you can reach `i` by adding a perfect square `j*j` to a smaller number `i - j*j`.",
            "The recurrence is `dp[i] = min(dp[i - j*j]) + 1` for all `j*j <= i`.",
            "Initialize `dp[0] = 0` and build the table up to `n`.",
          ],
          followUp: [
            "This problem can also be solved using Breadth-First Search (BFS). Explain how you would model this as a graph problem for BFS.",
            "What does Lagrange's four-square theorem state, and how does it provide a mathematical shortcut to constrain the possible answers?",
          ],
          topicHints: [
            "Dynamic Programming",
            "BFS",
            "Number Theory",
            "Perfect Squares",
            "Unbounded Knapsack",
          ],
          tags: ["Dynamic Programming", "Math", "Graph Theory"],
          questionLink: {
            questionName: "Perfect Squares",
            url: "https://leetcode.com/problems/perfect-squares/",
          },
          similarQuestions: [
            {
              questionName: "Coin Change",
              url: "https://leetcode.com/problems/coin-change/",
            },
            {
              questionName: "Count Primes",
              url: "https://leetcode.com/problems/count-primes/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Knapsack & Subset Sum DP",
      problems: [
        {
          name: "Minimum Subset Sum Difference",
          description:
            "Given an array of integers, you need to partition it into two subsets such that the absolute difference between their sums is minimized.",
          exampleTestCase: {
            input: "nums = [1, 6, 11, 5]",
            output: "1",
          },
          hints: [
            "This problem is a variation of the 'Subset Sum' problem. The goal is to find a subset with a sum as close to `total_sum / 2` as possible.",
            "First, calculate the `total_sum` of all elements in the array.",
            "Then, use a DP table to find all possible subset sums that can be achieved. Let `dp[i]` be a boolean indicating if a sum `i` is possible.",
            "Iterate through the `dp` table from `total_sum / 2` down to 0. The first sum `s1` for which `dp[s1]` is true is the sum of one of the subsets. The other subset sum is `s2 = total_sum - s1`.",
            "The minimum difference is `s2 - s1`.",
          ],
          followUp: [
            "How would you find the minimum difference if you had to partition the array into `k` subsets?",
            "Can you also return the two subsets that give this minimum difference?",
          ],
          topicHints: ["Dynamic Programming", "Subset Sum", "Knapsack"],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Minimum Subset Sum Difference",
            url: "https://www.geeksforgeeks.org/problems/minimum-sum-partition3317/",
          },
          similarQuestions: [
            {
              questionName: "Partition Equal Subset Sum",
              url: "https://leetcode.com/problems/partition-equal-subset-sum/",
            },
            {
              questionName: "Last Stone Weight II",
              url: "https://leetcode.com/problems/last-stone-weight-ii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Coin Change",
          description:
            "You are given an integer array `coins` representing coins of different denominations and an integer `amount`. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up, return -1.",
          exampleTestCase: {
            input: "coins = [1, 2, 5], amount = 11",
            output: "3 (11 = 5 + 5 + 1).",
          },
          hints: [
            "Let `dp[i]` be the minimum number of coins to make amount `i`. Our goal is to find `dp[amount]`.",
            "The base case is `dp[0] = 0` (0 coins for amount 0). Initialize the rest of the `dp` array with a value indicating infinity.",
            "For each amount `i` from 1 to `amount`, try to form it using each available coin `c`.",
            "The recurrence for each amount `i` is `dp[i] = min(dp[i], 1 + dp[i - c])` for each coin `c` where `i >= c`.",
          ],
          followUp: [
            "How would you solve the problem if you needed to return the number of *distinct combinations* that make up the amount?",
            "How would you reconstruct the list of coins used to make the amount with the minimum number of coins?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Unbounded Knapsack",
            "Memoization",
            "Tabulation",
            "BFS",
          ],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Coin Change",
            url: "https://leetcode.com/problems/coin-change/",
          },
          similarQuestions: [
            {
              questionName: "Coin Change II",
              url: "https://leetcode.com/problems/coin-change-ii/",
            },
            {
              questionName: "Perfect Squares",
              url: "https://leetcode.com/problems/perfect-squares/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "0/1 Knapsack Problem",
          description:
            "Given weights and values of N items, put these items in a knapsack of capacity W to get the maximum total value. You cannot break an item, either pick the complete item or don't pick it (0-1 property).",
          exampleTestCase: {
            input: "values = [60, 100, 120], weights = [10, 20, 30], W = 50",
            output: "220 (Pick items with weight 20 and 30).",
          },
          hints: [
            "Let `dp[i][w]` be the maximum value that can be obtained using the first `i` items with a knapsack capacity of `w`.",
            "For each item `i`, you have two choices: include it or not.",
            "If you don't include item `i`, the value is `dp[i-1][w]`.",
            "If you include item `i` (and its weight `wt[i]` is less than `w`), the value is `val[i] + dp[i-1][w - wt[i]]`. `dp[i][w]` is the maximum of these two choices.",
          ],
          followUp: [
            "How would the solution change if you could take fractions of items (Fractional Knapsack)?",
            "Can you optimize the space complexity of the DP solution from O(N*W) to O(W)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "0/1 Knapsack",
            "Knapsack",
            "Tabulation",
          ],
          tags: ["Dynamic Programming"],
          questionLink: {
            questionName: "0 - 1 Knapsack Problem",
            url: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
          },
          similarQuestions: [
            {
              questionName: "Partition Equal Subset Sum",
              url: "https://leetcode.com/problems/partition-equal-subset-sum/",
            },
            {
              questionName: "Target Sum",
              url: "https://leetcode.com/problems/target-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Partition Equal Subset Sum",
          description:
            "Given a non-empty array `nums` containing only positive integers, find if the array can be partitioned into two subsets such that the sum of elements in both subsets is equal.",
          exampleTestCase: {
            input: "nums = [1, 5, 11, 5]",
            output:
              "true (The array can be partitioned as `[1, 5, 5]` and `[11]`)",
          },
          hints: [
            "This problem is equivalent to finding a subset of `nums` that sums up to a specific target. What should that target be?",
            "The target sum for the subset must be `total_sum / 2`. If the `total_sum` is odd, it's impossible to partition, so you can return false immediately.",
            'This has now been reduced to the "Subset Sum" problem. You can solve it using DP. Let `dp[i]` be a boolean indicating whether a sum of `i` can be achieved.',
            "Iterate through each number `num` in `nums`, and for each `num`, update the `dp` array. For each sum `i` from `target` down to `num`, if `dp[i - num]` is true, then `dp[i]` can also be true.",
          ],
          followUp: [
            "If a valid partition exists, return one such partition.",
            "What if you needed to partition the set into k subsets of equal sum?",
          ],
          topicHints: [
            "Dynamic Programming",
            "0/1 Knapsack",
            "Subset Sum",
            "Knapsack",
          ],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Partition Equal Subset Sum",
            url: "https://leetcode.com/problems/partition-equal-subset-sum/",
          },
          similarQuestions: [
            {
              questionName: "Target Sum",
              url: "https://leetcode.com/problems/target-sum/",
            },
            {
              questionName: "Last Stone Weight II",
              url: "https://leetcode.com/problems/last-stone-weight-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Target Sum",
          description:
            "You are given an integer array `nums` and an integer `target`. You want to build an expression out of `nums` by adding one of the symbols `+` or `-` before each integer and then concatenating all the integers. Return the number of different expressions that you can build which evaluates to `target`.",
          exampleTestCase: {
            input: "nums = [1, 1, 1, 1, 1], target = 3",
            output: "5",
          },
          hints: [
            "This can be solved with a recursive approach with memoization. The state of the recursion would be `(current_index, current_sum)`.",
            "Let `P` be the subset of `nums` with a `+` sign and `N` be the subset with a `-` sign. We are looking for `sum(P) - sum(N) = target`.",
            "Let `total_sum` be the sum of all numbers in `nums`. We know `sum(P) + sum(N) = total_sum`.",
            "Adding the two equations gives `2 * sum(P) = target + total_sum`. This means the problem is now to find a subset `P` that sums to `(target + total_sum) / 2`. This is a classic subset sum problem.",
          ],
          followUp: [
            "Explain how this problem can be transformed into a variation of the Partition Equal Subset Sum problem.",
            "What are the constraints on `target + total_sum` for a solution to be possible?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Recursion",
            "Subset Sum",
            "Knapsack",
            "Backtracking",
          ],
          tags: ["Dynamic Programming", "Arrays", "Recursion", "Backtracking"],
          questionLink: {
            questionName: "Target Sum",
            url: "https://leetcode.com/problems/target-sum/",
          },
          similarQuestions: [
            {
              questionName: "Partition Equal Subset Sum",
              url: "https://leetcode.com/problems/partition-equal-subset-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Coin Change II (Ways to Make Change)",
          description:
            "You are given an integer array `coins` representing coins of different denominations and an integer `amount`. Return the number of combinations that make up that amount. If that amount of money cannot be made up, return 0.",
          exampleTestCase: {
            input: "amount = 5, coins = [1, 2, 5]",
            output: "4 (Combinations: 5, 2+2+1, 2+1+1+1, 1+1+1+1+1).",
          },
          hints: [
            "Let `dp[i]` be the number of ways to make change for amount `i`.",
            "To avoid counting permutations (like 1+2 and 2+1) as different, you must process one coin at a time.",
            "Iterate through each `coin` in the `coins` array. For each `coin`, iterate through the amounts from `coin` up to `amount`.",
            "The recurrence is `dp[j] = dp[j] + dp[j - coin]`. By iterating through coins on the outer loop, you ensure that you are only building combinations in a fixed order.",
          ],
          followUp: [
            'What is the difference between a "combination" and a "permutation" in the context of this problem? Why does the standard Coin Change I find permutations if not handled carefully?',
            "What if each coin could only be used a limited number of times?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Unbounded Knapsack",
            "Combinations",
            "Knapsack",
          ],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Coin Change II",
            url: "https://leetcode.com/problems/coin-change-ii/",
          },
          similarQuestions: [
            {
              questionName: "Coin Change",
              url: "https://leetcode.com/problems/coin-change/",
            },
            {
              questionName: "Combination Sum IV",
              url: "https://leetcode.com/problems/combination-sum-iv/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Last Stone Weight II",
          description:
            "You are given an array of integers `stones`. In each turn, you choose any two stones and smash them together. Suppose the stones have weights `x` and `y` where `x <= y`. The result is: if `x == y`, both stones are destroyed; if `x < y`, the stone of weight `x` is destroyed, and the stone of weight `y` is replaced by `y - x`. What is the smallest possible weight of the remaining stone?",
          exampleTestCase: {
            input: "stones = [2, 7, 4, 1, 8, 1]",
            output: "1",
          },
          hints: [
            "The problem is to find the minimum possible final stone weight after all smashes. This can be rephrased as a subset sum problem.",
            "The stones can be divided into two piles. Let the sum of weights in one pile be `S1` and the other be `S2`. The final weight will be `|S1 - S2|`.",
            "To get the minimum final weight, you need to minimize `|S1 - S2|`. This is the same problem as 'Minimum Subset Sum Difference'.",
            "The target for your subset sum problem is `total_sum / 2`. Find the largest subset sum `s1` that is less than or equal to this target. The minimum difference will be `total_sum - 2 * s1`.",
          ],
          followUp: [
            "How would the problem change if you had to find the maximum possible final stone weight?",
            "What data structure would be most efficient to simulate the stone smashing process directly?",
          ],
          topicHints: ["Dynamic Programming", "Subset Sum", "Knapsack"],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Last Stone Weight II",
            url: "https://leetcode.com/problems/last-stone-weight-ii/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Subset Sum Difference",
              url: "https://www.geeksforgeeks.org/problems/minimum-sum-partition3317/",
            },
            {
              questionName: "Partition Equal Subset Sum",
              url: "https://leetcode.com/problems/partition-equal-subset-sum/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Interval DP",
      problems: [
        {
          name: "Burst Balloons",
          description:
            "You are given n balloons, indexed from 0 to n-1. Each balloon has a number painted on it represented by nums. If you burst the i-th balloon, you get nums[left] * nums[i] * nums[right] coins. Find the maximum coins you can collect by bursting the balloons wisely.",
          exampleTestCase: {
            input: "nums = [3, 1, 5, 8]",
            output: "167",
          },
          hints: [
            "A greedy approach doesn't work. The problem is that when you burst a balloon, its neighbors become adjacent, which affects future scores. This dependency is hard to manage.",
            "Think about the problem in reverse. Instead of which balloon to burst first, think about which balloon to burst *last*.",
            "Let `dp[i][j]` be the maximum coins you can get from bursting all balloons in the interval `(i, j)` (exclusive of `i` and `j`). The balloons at `i` and `j` are the boundaries that will eventually be multiplied.",
            "To calculate `dp[i][j]`, iterate through `k` from `i+1` to `j-1`. Assume balloon `k` is the *last* one to be burst in this interval. The total coins will be `nums[i] * nums[k] * nums[j]` plus the coins from solving the subproblems for intervals `(i, k)` and `(k, j)`. The recurrence is `dp[i][j] = max(dp[i][k] + dp[k][j] + nums[i]*nums[k]*nums[j])` over all `k`.",
          ],
          followUp: [
            "Explain why a simple greedy approach of always bursting the balloon with the smallest value does not work. Provide a counterexample.",
            'How does the "thinking in reverse" strategy simplify the dependencies between subproblems?',
          ],
          topicHints: [
            "Dynamic Programming",
            "Interval DP",
            "Memoization",
            "Divide and Conquer DP",
          ],
          tags: ["Dynamic Programming", "Divide and Conquer"],
          questionLink: {
            questionName: "Burst Balloons",
            url: "https://leetcode.com/problems/burst-balloons/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Score Triangulation of Polygon",
              url: "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/",
            },
            {
              questionName: "Strange Printer",
              url: "https://leetcode.com/problems/strange-printer/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Palindrome Partitioning II",
          description:
            "Given a string s, partition s such that every substring of the partition is a palindrome. Return the minimum cuts needed for a palindrome partitioning of s.",
          exampleTestCase: {
            input: 's = "aab"',
            output: '1 (Partition "aa" | "b" requires 1 cut).',
          },
          hints: [
            "Let `cuts[i]` be the minimum number of cuts needed for a palindrome partitioning of the prefix `s[0...i-1]`.",
            "To compute `cuts[i]`, you can iterate `j` from `0` to `i-1`. If the substring `s[j...i-1]` is a palindrome, it means you can make a cut at `j-1`.",
            "If `s[j...i-1]` is a palindrome, then a possible value for `cuts[i]` is `cuts[j] + 1`. You should take the minimum over all such valid `j`.",
            "To efficiently check if `s[j...i-1]` is a palindrome, you can pre-compute a 2D DP table `isPalindrome[j][i]`.",
          ],
          followUp: [
            "How can you pre-compute all palindromic substrings in O(n²) to optimize the main DP calculation?",
            "Can you optimize the main DP loop? Notice that the inner loop checks for palindromes. Could you structure the loops differently?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Interval DP",
            "String",
            "Palindrome Detection",
          ],
          tags: ["Dynamic Programming", "Strings"],
          questionLink: {
            questionName: "Palindrome Partitioning II",
            url: "https://leetcode.com/problems/palindrome-partitioning-ii/",
          },
          similarQuestions: [
            {
              questionName: "Palindrome Partitioning",
              url: "https://leetcode.com/problems/palindrome-partitioning/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Predict the Winner",
          description:
            "You are given an integer array `nums`. Two players, Player 1 and Player 2, are playing a game with this array. Player 1 and Player 2 take turns, with Player 1 starting first. In each turn, a player takes one of the numbers from either end of the array. The player with the higher score wins. Return `true` if Player 1 can win.",
          exampleTestCase: {
            input: "nums = [1, 5, 2]",
            output: "false",
          },
          hints: [
            "This is a game theory problem. Both players play optimally. This suggests a minimax approach.",
            "Let's define a function `solve(i, j)` that returns the maximum score the *current* player can get from the subarray `nums[i...j]`.",
            "The current player can choose `nums[i]` or `nums[j]`. If they choose `nums[i]`, the other player will play optimally on `nums[i+1...j]`. The current player's score will be `nums[i] + (total_sum_of_i+1_to_j - solve(i+1, j))`.",
            "A simpler DP state is to let `dp[i][j]` be the maximum score Player 1 can get *more than* Player 2 in the subarray `nums[i...j]`. If Player 1 picks `nums[i]`, their new score difference is `nums[i] - dp[i+1][j]`. If they pick `nums[j]`, it's `nums[j] - dp[i][j-1]`. Player 1 will choose the max of these.",
          ],
          followUp: [
            "Can this be solved with a 1D DP array instead of a 2D one?",
            "What if the player who ends up with an even sum wins, regardless of whether it's higher or lower?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Minimax",
            "Game Theory",
            "Interval DP",
            "Recursion",
          ],
          tags: ["Dynamic Programming", "Recursion", "Math"],
          questionLink: {
            questionName: "Predict the Winner",
            url: "https://leetcode.com/problems/predict-the-winner/",
          },
          similarQuestions: [
            {
              questionName: "Stone Game",
              url: "https://leetcode.com/problems/stone-game/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Minimum Score Triangulation of Polygon",
          description:
            "You have a convex n-sided polygon where each vertex has a value. The score of a triangulation is the sum of the products of the values of the vertices of each triangle. Return the minimum score of any triangulation of the polygon.",
          exampleTestCase: {
            input: "values = [1, 2, 3]",
            output: "6 (The only triangle has score 1*2*3 = 6).",
          },
          hints: [
            "This problem is structurally identical to the Matrix Chain Multiplication problem and Burst Balloons.",
            "Consider an edge of the polygon, say between vertex `i` and vertex `j`. This edge must form a triangle with some other vertex `k` where `i < k < j`.",
            "Let `dp[i][j]` be the minimum score to triangulate the polygon formed by vertices `i, i+1, ..., j`.",
            "To compute `dp[i][j]`, we can form a triangle `(i, k, j)`. The cost will be `values[i]*values[k]*values[j]` plus the cost of triangulating the remaining sub-polygons, `dp[i][k]` and `dp[k][j]`. We take the minimum over all possible `k`.",
          ],
          followUp: [
            "Explain the structural similarity between this problem and the Matrix Chain Multiplication problem.",
            "How would you reconstruct the set of triangles that form the minimum score triangulation?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Interval DP",
            "Polygon Triangulation",
          ],
          tags: ["Dynamic Programming", "Computational Geometry"],
          questionLink: {
            questionName: "Minimum Score Triangulation of Polygon",
            url: "https://leetcode.com/problems/minimum-score-triangulation-of-polygon/",
          },
          similarQuestions: [
            {
              questionName: "Burst Balloons",
              url: "https://leetcode.com/problems/burst-balloons/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Digit DP",
      problems: [
        {
          name: "Count Numbers with Unique Digits",
          description:
            "Given an integer n, count all numbers x with unique digits, where 0 ≤ x < 10ⁿ.",
          exampleTestCase: {
            input: "n = 2",
            output: "91 (All numbers from 0-99 except 11, 22, ..., 99).",
          },
          hints: [
            "This is more of a combinatorics problem that can be solved with a DP-like thought process.",
            "Let `f(k)` be the count of numbers with unique digits of length `k`.",
            "`f(1) = 10` (0, 1, ..., 9).",
            "For `f(2)`, the first digit can be any of 1-9 (9 choices). The second digit can be any of the remaining 9 digits (including 0). So there are `9 * 9` unique 2-digit numbers.",
            "For `f(k)`, the first digit has 9 choices, the second has 9, the third has 8, and so on. The total count is the sum `f(1) + f(2) + ... + f(n)`.",
          ],
          followUp: [
            "Solve this problem using combinatorics instead of dynamic programming.",
            'How would you solve the problem "count numbers with unique digits up to a given number N" (not 10^n)? This requires a more complex Digit DP approach.',
          ],
          topicHints: [
            "Dynamic Programming",
            "Digit DP",
            "Math",
            "Combinatorics",
          ],
          tags: [
            "Dynamic Programming",
            "Math",
            "Digit Manipulation",
            "Backtracking",
          ],
          questionLink: {
            questionName: "Count Numbers with Unique Digits",
            url: "https://leetcode.com/problems/count-numbers-with-unique-digits/",
          },
          similarQuestions: [
            {
              questionName: "Numbers With Same Consecutive Differences",
              url: "https://leetcode.com/problems/numbers-with-same-consecutive-differences/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Number of Digit One",
          description:
            "Given an integer n, count the total number of digit '1' appearing in all non-negative integers less than or equal to n.",
          exampleTestCase: {
            input: "n = 13",
            output: "6 ('1' appears in 1, 10, 11, 12, 13).",
          },
          hints: [
            "Instead of counting one by one, think about the contribution of each digit's place (ones, tens, hundreds, etc.).",
            "Let's analyze the number of '1's in the tens place for `n=314`. The tens digit cycles every 100 numbers. How many full cycles of 100 are there in 314?",
            "In each cycle of 100 (e.g., 0-99), the tens digit is '1' for 10 numbers (10-19). So for `n=314`, we have 3 full cycles (0-99, 100-199, 200-299), giving `3 * 10` ones.",
            "Then consider the remainder. For `n=314`, the remainder is `14`. We need to see how many numbers from 300 to 314 have a '1' in the tens place. This depends on the digit at that place in `n`.",
          ],
          followUp: [
            "Explain the logic for calculating the contribution of '1's at a specific digit place (e.g., the tens place).",
            "Could you write a generic solution to count any digit d (from 1-9) instead of just '1'? How does the logic change for d=0?",
          ],
          topicHints: ["Dynamic Programming", "Digit DP", "Math", "Recursion"],
          tags: [
            "Dynamic Programming",
            "Math",
            "Digit Manipulation",
            "Recursion",
          ],
          questionLink: {
            questionName: "Number of Digit One",
            url: "https://leetcode.com/problems/number-of-digit-one/",
          },
          similarQuestions: [
            {
              questionName: "Digit Counts",
              url: "https://www.lintcode.com/problem/3/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Numbers with Repeated Digits",
          description:
            "Given an integer n, return the number of positive integers less than or equal to n that have at least one repeated digit.",
          exampleTestCase: {
            input: "n = 20",
            output: "1 (Only the number 11 has a repeated digit).",
          },
          hints: [
            "Counting numbers with *at least one* repeated digit is complex. It's much easier to count the opposite: numbers with *all unique* digits.",
            "The final answer will be `n - (count of numbers <= n with unique digits)`.",
            "To count numbers with unique digits up to `n`, you can use Digit DP. Let's say `n = 876`. First, count all unique-digit numbers with fewer digits than `n` (i.e., 1-digit and 2-digit numbers).",
            "Then, count the 3-digit unique numbers up to 876. For the first digit, you can choose 1-7. For the second digit, you can choose from the remaining available digits, and so on. Handle the digits of `n` itself carefully, keeping track of which digits have been used.",
          ],
          followUp: [
            "Explain why the complementary counting approach (counting numbers with unique digits and subtracting from n) is more straightforward.",
            "How would you use a bitmask to keep track of the digits used so far in your Digit DP state?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Digit DP",
            "Combinatorics",
            "Counting",
          ],
          tags: ["Dynamic Programming", "Math", "Digit Manipulation"],
          questionLink: {
            questionName: "Numbers with Repeated Digits",
            url: "https://leetcode.com/problems/numbers-with-repeated-digits/",
          },
          similarQuestions: [
            {
              questionName: "Count Numbers with Unique Digits",
              url: "https://leetcode.com/problems/count-numbers-with-unique-digits/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Tree DP",
      problems: [
        {
          name: "Longest Path in a Tree (Diameter)",
          description:
            "Given a tree (an undirected, connected, acyclic graph), find the length of the longest path between any two nodes. This path is also known as the diameter of the tree.",
          exampleTestCase: {
            input: "A tree with edges [[0,1],[1,2],[2,3],[1,4]]",
            output: "3 (The path can be 3-2-1-4).",
          },
          hints: [
            "(Two-pass DFS/BFS) A key property: one endpoint of any diameter path will be the node furthest from an arbitrary starting node.",
            "Step 1: Start a DFS/BFS from any arbitrary node (e.g., node 0) to find the node (`u`) that is furthest away from it.",
            "Step 2: Start a second DFS/BFS from node `u`. The furthest node found in this traversal will give you the length of the diameter.",
            "(Single-pass DP) For any node `u`, the longest path passing through `u` is the sum of the two longest downward paths from `u` into its subtrees. The diameter is the maximum of these values over all nodes.",
          ],
          followUp: [
            "Can this be solved with two BFS/DFS traversals? Explain the algorithm and why it works.",
            "How would you find all nodes that lie on any diameter path?",
          ],
          topicHints: [
            "Tree DP",
            "Graph",
            "DFS",
            "BFS",
            "Tree Data Structure",
            "Graph Traversal",
          ],
          tags: ["Graph Theory", "Trees", "Dynamic Programming"],
          questionLink: {
            questionName: "Tree Diameter",
            url: "https://leetcode.com/problems/tree-diameter/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Path Sum in Binary Tree",
              url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Maximum Path Sum in Binary Tree",
          description:
            "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge connecting them. A node can only appear in the sequence at most once. A path must contain at least one node. Return the maximum path sum of any non-empty path.",
          exampleTestCase: {
            input: "Root of a tree [1,2,3]",
            output: "6 (The path 2-1-3 has sum 2+1+3=6).",
          },
          hints: [
            "Use a post-order traversal (DFS). For each node, you need to compute two things.",
            "First, what is the maximum path sum that *starts at the current node and goes downwards*? This is what you will return to the parent node. It's `node.val + max(0, max(left_downward_path, right_downward_path))`. We use `max(0, ...)` because we don't have to include a child if its path sum is negative.",
            "Second, what is the maximum path sum that *is rooted at the current node* (i.e., it might go left and right, forming an inverted 'V')? This value is `node.val + left_downward_path + right_downward_path`. This value isn't returned, but it's used to update a global maximum answer.",
            'The recursion provides the "downward path" value to its parent, while simultaneously checking if a new "best path so far" has been formed at the current node.',
          ],
          followUp: [
            "What is the key difference between the value a node's recursive call *returns* versus the global maximum it *updates*?",
            "How would you modify the solution to return the actual path (list of nodes) instead of just the sum?",
          ],
          topicHints: [
            "Tree DP",
            "DFS",
            "Recursion",
            "Tree Data Structure",
            "Divide and Conquer",
          ],
          tags: [
            "Trees",
            "Dynamic Programming",
            "Recursion",
            "Divide and Conquer",
          ],
          questionLink: {
            questionName: "Binary Tree Maximum Path Sum",
            url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
          },
          similarQuestions: [
            {
              questionName: "Tree Diameter",
              url: "https://leetcode.com/problems/tree-diameter/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "House Robber III",
          description:
            "The houses in a neighborhood are arranged in a binary tree. A thief will be caught if they rob two directly-linked houses. Determine the maximum amount of money the thief can rob tonight.",
          exampleTestCase: {
            input: "Root of a tree [3,2,3,null,3,null,1]",
            output: "7 (Rob 3 + 3 + 1 = 7).",
          },
          hints: [
            "For each node, we need to decide whether to rob it or not. This decision affects what we can do with its children.",
            "A simple recursive approach would be `rob(node) = max(rob_it, dont_rob_it)`. `rob_it` would be `node.val + rob(node.left.left) + rob(node.left.right) + ...`. This leads to overlapping subproblems.",
            "A better approach is for the recursive function to return two values for each node: `[max_money_if_we_rob_this_node, max_money_if_we_dont_rob_this_node]`.",
            "If we rob the current node, we can't rob its children. So, `rob_this = node.val + dont_rob_left + dont_rob_right`. If we don't rob the current node, we are free to either rob or not rob its children, so we take the max from each child: `dont_rob_this = max(rob_left, dont_rob_left) + max(rob_right, dont_rob_right)`.",
          ],
          followUp: [
            "Why can't you simply apply the original House Robber logic to a level-order traversal of the tree?",
            "What if the constraint was that you couldn't rob any two nodes connected by a path of length 2?",
          ],
          topicHints: [
            "Tree DP",
            "DFS",
            "Recursion",
            "Tree Data Structure",
            "Dynamic Programming",
          ],
          tags: ["Trees", "Dynamic Programming", "Recursion", "Graph Theory"],
          questionLink: {
            questionName: "House Robber III",
            url: "https://leetcode.com/problems/house-robber-iii/",
          },
          similarQuestions: [
            {
              questionName: "House Robber",
              url: "https://leetcode.com/problems/house-robber/",
            },
            {
              questionName: "Delete and Earn",
              url: "https://leetcode.com/problems/delete-and-earn/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Bitmask DP",
      problems: [
        {
          name: "Minimum Number of Work Sessions",
          description:
            "You are given an array of `tasks` representing the time required to complete each task. You are also given `sessionTime`. In one work session, you can complete any number of tasks as long as their total time does not exceed `sessionTime`. Find the minimum number of work sessions required to finish all tasks.",
          exampleTestCase: {
            input: "tasks = [1,2,3], sessionTime = 3",
            output: "2",
          },
          hints: [
            "The number of tasks is small (n <= 14), which is a huge hint for a solution with exponential complexity, like Bitmask DP.",
            "Let `dp[mask]` be the information about the minimum sessions needed to complete the tasks represented by the bitmask `mask`. What information do we need? Just the number of sessions isn't enough. We also need to know the time used in the *last* session.",
            "Let `dp[mask] = {num_sessions, time_in_last_session}`. This pair will store the optimal way to complete the tasks in `mask`.",
            "To compute `dp[mask]`, iterate through each task `i` in the `mask`. Consider adding task `i` to the state represented by `mask ^ (1 << i)`. If adding task `i` fits in the last session, update the time. If not, you must start a new session.",
          ],
          followUp: [
            "Compare the Bitmask DP approach with a backtracking solution. What are the trade-offs in terms of complexity and implementation?",
            "Could this problem be modeled as a variation of the Bin Packing problem?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Bitmask DP",
            "State Compression",
            "Bitmask",
          ],
          tags: ["Dynamic Programming", "Bit Manipulation", "Backtracking"],
          questionLink: {
            questionName: "Minimum Number of Work Sessions to Finish the Tasks",
            url: "https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/",
          },
          similarQuestions: [
            {
              questionName: "Partition to K Equal Sum Subsets",
              url: "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Unique Paths III",
          description:
            "You are given an m x n integer array `grid` where 1 is the starting square, 2 is the ending square, 0 are empty squares we can walk over, and -1 are obstacles. Return the number of paths from the starting square to the ending square that walk over every non-obstacle square exactly once.",
          exampleTestCase: {
            input: "grid = [[1,0,0,0],[0,0,0,0],[0,0,2,-1]]",
            output: "2",
          },
          hints: [
            'The constraint "exactly once" suggests that the path taken matters. This means we need to keep track of which cells have been visited.',
            "Since the grid size is small, a bitmask can represent the set of visited cells. This points towards a DP with bitmasking or backtracking with memoization.",
            "Let's define a recursive function `solve(row, col, mask)`. This function will return the number of valid paths from `(row, col)` to the end, given that the cells in `mask` have already been visited.",
            "The base case is when you reach the end square (`2`). If the mask shows that all empty cells have been visited, you've found one valid path, so return 1. Otherwise, return 0. In the recursive step, explore all four neighbors.",
          ],
          followUp: [
            "How would you adapt the solution if you could visit empty squares more than once, but must still visit all of them at least once?",
            "Why is this problem considered a search for Hamiltonian Paths on the grid graph?",
          ],
          topicHints: [
            "Bitmask DP",
            "Backtracking",
            "Hamiltonian Path",
            "DFS",
            "Bitmask",
            "Graph Traversal",
          ],
          tags: [
            "Backtracking",
            "Graph Theory",
            "2D Arrays / Matrices",
            "Bit Manipulation",
          ],
          questionLink: {
            questionName: "Unique Paths III",
            url: "https://leetcode.com/problems/unique-paths-iii/",
          },
          similarQuestions: [
            {
              questionName: "Unique Paths",
              url: "https://leetcode.com/problems/unique-paths/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Traveling Salesman Problem (Classic)",
          description:
            "Given a set of cities and the distances between every pair of cities, find the shortest possible route that visits each city exactly once and returns to the origin city.",
          exampleTestCase: {
            input:
              "graph = [[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]] (Adjacency matrix of distances)",
            output: "80 (Route 0-1-3-2-0).",
          },
          hints: [
            "The state of our DP must include which cities have been visited and what the current city is.",
            "A bitmask is perfect for tracking the set of visited cities.",
            "Let `dp[mask][i]` be the minimum cost of a path that starts at the origin, visits all cities in `mask`, and ends at city `i`.",
            "To compute `dp[mask][i]`, we must have come from a previous city `j`. The path to `j` must have visited the cities in `mask` excluding `i`. So, the recurrence is `dp[mask][i] = min(dp[mask ^ (1<<i)][j] + distance[j][i])` over all `j` in the mask.",
          ],
          followUp: [
            "Why is this problem NP-hard, and why does the Bitmask DP solution (Held-Karp algorithm) work only for a small number of cities (typically n <= 20)?",
            "How does this problem change if you don't have to return to the origin city?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Bitmask DP",
            "Traveling Salesman Problem (TSP)",
            "Hamiltonian Cycle",
          ],
          tags: [
            "Dynamic Programming",
            "Bit Manipulation",
            "Graph Theory",
            "Advanced Algorithms",
          ],
          questionLink: {
            questionName: "Find the Shortest Superstring",
            url: "https://leetcode.com/problems/find-the-shortest-superstring/",
          },
          similarQuestions: [
            {
              questionName: "Unique Paths III",
              url: "https://leetcode.com/problems/unique-paths-iii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "DP on Broken Profile (Profile DP)",
      problems: [
        {
          name: "Maximum Students Taking Exam",
          description:
            "Given an m x n matrix `seats` representing a classroom, where `.` is a valid seat and `#` is a broken seat, find the maximum number of students that can be seated. Students cannot see each other's answers if they are seated adjacent to each other (left, right, upper-left, or upper-right).",
          exampleTestCase: {
            input:
              'seats = [["#",".","#","#",".","#"],[".","#","#","#","#","."],["#",".","#","#",".","#"]]',
            output: "4",
          },
          hints: [
            "The decision for placing students in a row depends on the placement in the previous row. This suggests a DP approach where the state transitions from row to row.",
            "The number of columns is small (n <= 8). This allows us to represent the student placement in a single row using a bitmask.",
            "Let `dp[i][mask]` be the maximum number of students that can be seated in the first `i` rows, where the placement in row `i` is represented by `mask`.",
            "To compute `dp[i][mask]`, you need to check if `mask` is a valid placement for row `i` itself (no adjacent students in the same row). Then, you need to iterate through all possible valid masks (`prev_mask`) for row `i-1` and check if `mask` is compatible with `prev_mask` (no cheating diagonally). The recurrence is `dp[i][mask] = count_set_bits(mask) + max(dp[i-1][prev_mask])` over all compatible `prev_mask`.",
          ],
          followUp: [
            'Explain what a "profile" or "broken profile" represents in the context of this DP approach.',
            "How could you optimize the state transitions by pre-calculating all valid row masks and their compatibilities?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Bitmask DP",
            "Profile DP",
            "State Compression",
          ],
          tags: [
            "Dynamic Programming",
            "Bit Manipulation",
            "2D Arrays / Matrices",
          ],
          questionLink: {
            questionName: "Maximum Students Taking Exam",
            url: "https://leetcode.com/problems/maximum-students-taking-exam/",
          },
          similarQuestions: [
            {
              questionName: "Number of Ways to Paint N x 3 Grid",
              url: "https://leetcode.com/problems/number-of-ways-to-paint-n-x-3-grid/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Domino and Tromino Tiling",
          description:
            "You have two types of tiles: a 2x1 domino and an L-shaped tromino. You are given an integer n. Return the number of ways to tile a 2xn board.",
          exampleTestCase: {
            input: "n = 3",
            output: "5",
          },
          hints: [
            "The state of the tiling at column `i` depends on the state of the tiling at column `i-1`.",
            'The boundary between column `i-1` and `i` can be in a few states. It can be fully covered, or it can have the top cell uncovered, or the bottom cell uncovered. These are the "profiles".',
            "Let `dp[i][state]` be the number of ways to tile the first `i` columns, with the boundary at `i` being in a certain `state`.",
            "Let `full[i]` be ways to fully tile a 2x`i` board. Let `top_uncovered[i]` be ways to tile a 2x`i` board with the top-right cell `(0, i-1)` uncovered. Define `bottom_uncovered` similarly. Derive the recurrences between these states. For example, to get a fully tiled `2xi` board, you could have come from a fully tiled `2x(i-1)` and added a vertical domino, or a fully tiled `2x(i-2)` and added two horizontal dominoes, or from a `top_uncovered[i-1]` and added a tromino, etc.",
          ],
          followUp: [
            'Can you define the DP states based on the "profile" of the boundary between column i and column i+1?',
            "How would this problem change for a 3xn board? Why is it significantly harder?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Profile DP",
            "Tiling",
            "Recurrence Relations",
          ],
          tags: ["Dynamic Programming"],
          questionLink: {
            questionName: "Domino and Tromino Tiling",
            url: "https://leetcode.com/problems/domino-and-tromino-tiling/",
          },
          similarQuestions: [
            {
              questionName: "Number of Ways to Place Houses",
              url: "https://leetcode.com/problems/number-of-ways-to-place-houses/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Number of Ways to Paint N x 3 Grid",
          description:
            "You have a grid of size n x 3. You have three colors: Red, Yellow, and Green. Find the number of ways to paint the grid such that no two adjacent cells (sharing a side) have the same color.",
          exampleTestCase: {
            input: "n = 1",
            output: "12",
          },
          hints: [
            "The number of ways to paint row `i` depends only on the coloring of row `i-1`.",
            "Instead of tracking the exact colors, we can categorize the color patterns of a row. How many colors are used in the row?",
            "A row can be colored in two main patterns: with two colors (e.g., ABA, XYX) or with three colors (e.g., ABC, XYZ).",
            "Let `two_color[i]` be the number of ways to paint the first `i` rows where row `i` uses two colors. Let `three_color[i]` be the number of ways for three colors. Derive the transitions: how many ways can you form a two-color row `i+1` from a two-color row `i`? From a three-color row `i`?",
          ],
          followUp: [
            "How can you reduce the number of DP states by only considering the color patterns of a row (e.g., ABA, ABC)?",
            "What is the solution for an n x 2 grid? Is it simpler?",
          ],
          topicHints: [
            "Dynamic Programming",
            "State Reduction",
            "Combinatorics",
          ],
          tags: ["Dynamic Programming", "Math"],
          questionLink: {
            questionName: "Number of Ways to Paint N x 3 Grid",
            url: "https://leetcode.com/problems/number-of-ways-to-paint-n-x-3-grid/",
          },
          similarQuestions: [
            {
              questionName: "Painting the Fence",
              url: "https://www.geeksforgeeks.org/problems/painting-the-fence3727/1",
            },
            {
              questionName: "Painting Fence (Codeforces)",
              url: "https://codeforces.com/problemset/problem/448/C",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "DP on DAG (Longest Paths)",
      problems: [
        {
          name: "Longest Increasing Path in a Matrix",
          description:
            "Given an m x n integer `matrix`, return the length of the longest increasing path. From each cell, you can move in four directions: left, right, up, or down.",
          exampleTestCase: {
            input: "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
            output: "4 (The path is `[1, 2, 6, 9]`)",
          },
          hints: [
            "You can think of the matrix as a Directed Acyclic Graph (DAG), where an edge exists from cell `u` to `v` if `v` is adjacent to `u` and `value(v) > value(u)`. The problem is to find the longest path in this DAG.",
            "This can be solved with a DFS from every cell.",
            "To avoid re-computation, use memoization. Create a cache/DP table of the same size as the matrix to store the length of the longest increasing path starting from each cell.",
            "During the DFS from cell `(r, c)`, if the result for `(r, c)` is already in the cache, return it. Otherwise, compute it by exploring its valid neighbors and taking `1 + max(longest path from neighbors)`.",
          ],
          followUp: [
            "How would the problem change if diagonal moves were also allowed?",
            "Why is the underlying graph guaranteed to be a DAG?",
          ],
          topicHints: [
            "Dynamic Programming",
            "DP on DAG",
            "Graph",
            "Memoization",
            "DFS",
            "Topological Sort",
          ],
          tags: [
            "Dynamic Programming",
            "Graph Theory",
            "2D Arrays / Matrices",
            "Trees",
          ],
          questionLink: {
            questionName: "Longest Increasing Path in a Matrix",
            url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
          },
          similarQuestions: [
            {
              questionName: "Course Schedule II",
              url: "https://leetcode.com/problems/course-schedule-ii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Longest String Chain",
          description:
            "You are given an array of `words`. A word chain is a sequence of words `word₁`, `word₂`, ..., `wordₖ` where `wordᵢ` is a predecessor of `wordᵢ₊₁`. `wordₐ` is a predecessor of `wordₑ` if and only if we can add exactly one letter anywhere in `wordₐ` to make it equal to `wordₑ`. Return the length of the longest possible word chain.",
          exampleTestCase: {
            input: 'words = ["a", "b", "ba", "bca", "bda", "bdca"]',
            output: '4 (The chain is "a", "ba", "bda", "bdca")',
          },
          hints: [
            "The problem is about finding the longest path in a DAG where words are nodes and an edge exists from `wordA` to `wordB` if `wordB` can be formed from `wordA` by adding one character.",
            "Sorting the words by length first simplifies the problem. When you process a word, you only need to look for its predecessors among the words that are shorter.",
            "Use a hash map (or dictionary) to store the length of the longest chain ending at each word. Let `dp[word]` store this value.",
            "For each `word`, generate all its possible predecessors by removing one character at a time. If a predecessor exists in your `dp` map, you can update the chain length for the current `word`. `dp[word] = 1 + max(dp[predecessor])`.",
          ],
          followUp: [
            "Why is it efficient to sort the words by length before applying DP?",
            "How would you reconstruct the actual longest chain of words?",
          ],
          topicHints: [
            "Dynamic Programming",
            "DP on DAG",
            "String",
            "Sorting",
            "Hash Map",
          ],
          tags: ["Dynamic Programming", "Strings", "Sorting", "Arrays"],
          questionLink: {
            questionName: "Longest String Chain",
            url: "https://leetcode.com/problems/longest-string-chain/",
          },
          similarQuestions: [
            {
              questionName: "Longest Increasing Subsequence",
              url: "https://leetcode.com/problems/longest-increasing-subsequence/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Course Schedule IV",
          description:
            "You are given `numCourses` and a list of prerequisite pairs. You are also given `queries` where `queries[i] = [uᵢ, vᵢ]`. For each query, you should determine if course `uᵢ` is a prerequisite for course `vᵢ`. Return a boolean array.",
          exampleTestCase: {
            input:
              "numCourses = 2, prerequisites = [[1,0]], queries = [[0,1],[1,0]]",
            output: "[false, true]",
          },
          hints: [
            "This problem asks for reachability in a directed graph. A naive approach would be to run a DFS/BFS for every single query, but this might be too slow if there are many queries.",
            "We can pre-compute the reachability for all pairs of nodes. This is known as finding the transitive closure of the graph.",
            "The Floyd-Warshall algorithm is a classic way to compute all-pairs shortest paths, and it can be adapted to find all-pairs reachability.",
            "Let `is_prereq[i][j]` be true if `i` is a prerequisite for `j`. Initialize it based on the direct prerequisites. Then, for every intermediate course `k`, update the table: `is_prereq[i][j] = is_prereq[i][j] or (is_prereq[i][k] and is_prereq[k][j])`.",
          ],
          followUp: [
            "Compare the DP on DAG approach (transitive closure) with running a separate DFS/BFS for each query. When is the DP approach more efficient?",
            "What if the course graph could contain cycles? How would you detect this, and how would it affect the queries?",
          ],
          topicHints: [
            "DP on DAG",
            "Transitive Closure",
            "Floyd-Warshall Algorithm",
            "Graph",
            "BFS",
            "DFS",
          ],
          tags: ["Graph Theory", "Dynamic Programming"],
          questionLink: {
            questionName: "Course Schedule IV",
            url: "https://leetcode.com/problems/course-schedule-iv/",
          },
          similarQuestions: [
            {
              questionName: "Course Schedule",
              url: "https://leetcode.com/problems/course-schedule/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Expected Value in DP",
      problems: [
        {
          name: "New 21 Game",
          description:
            "Alice plays a game. She starts with 0 points and draws numbers while her score is less than `k`. Each draw is an integer from `[1, maxPts]`. What is the probability that her score is less than or equal to `n`?",
          exampleTestCase: {
            input: "n = 21, k = 17, maxPts = 10",
            output: "0.73278",
          },
          hints: [
            "Let `dp[i]` be the probability of reaching a score of exactly `i`.",
            "To reach score `i`, Alice must have come from a score `j` where `i - maxPts <= j < i`, and then drawn the number `i - j`.",
            "The recurrence is `dp[i] = (1/maxPts) * (dp[i-1] + dp[i-2] + ... + dp[i-maxPts])`. This is because the probability of drawing any specific number is `1/maxPts`.",
            "Calculating this sum at each step is slow (O(maxPts)). Notice that the sum is a sliding window. You can maintain the sum of the window in O(1) time as you iterate `i` from 1 upwards.",
          ],
          followUp: [
            "How can a sliding window sum be used to optimize the DP transition from O(W) to O(1)?",
            "Why do we only calculate `dp` values up to `n`? What happens for scores greater than `n`?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Probability",
            "Expected Value",
            "Sliding Window",
            "Prefix Sums",
          ],
          tags: ["Dynamic Programming", "Math", "Sliding Window"],
          questionLink: {
            questionName: "New 21 Game",
            url: "https://leetcode.com/problems/new-21-game/",
          },
          similarQuestions: [
            {
              questionName: "Knight Probability in Chessboard",
              url: "https://leetcode.com/problems/knight-probability-in-chessboard/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Toss Strange Coins",
          description:
            "You have a list of coins with varying probabilities `prob[i]` of landing heads. Find the probability of obtaining exactly `target` number of heads after tossing all coins.",
          exampleTestCase: {
            input: "prob = [0.4], target = 1",
            output: "0.40000",
          },
          hints: [
            "Let `dp[i][j]` be the probability of getting exactly `j` heads after tossing the first `i` coins.",
            "To compute `dp[i][j]`, consider the `i`-th coin. There are two possibilities for the state at `i-1`.",
            "Case 1: We had `j-1` heads after `i-1` tosses, and the `i`-th coin comes up heads. The probability is `dp[i-1][j-1] * prob[i-1]`.",
            "Case 2: We had `j` heads after `i-1` tosses, and the `i`-th coin comes up tails. The probability is `dp[i-1][j] * (1 - prob[i-1])`. `dp[i][j]` is the sum of these two probabilities.",
          ],
          followUp: [
            "Explain the DP state `dp[i][j]` - what does it represent?",
            "Can you optimize the space complexity to O(target)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Probability",
            "2D DP",
            "Knapsack",
          ],
          tags: ["Dynamic Programming", "Math"],
          questionLink: {
            questionName: "Toss Strange Coins",
            url: "https://leetcode.com/problems/toss-strange-coins/",
          },
          similarQuestions: [
            {
              questionName: "New 21 Game",
              url: "https://leetcode.com/problems/new-21-game/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Soup Servings",
          description:
            "There are two types of soup: type A and type B. There are four operations with equal probability: serve 100ml of A; serve 75ml of A and 25ml of B; serve 50ml of A and 50ml of B; and serve 25ml of A and 75ml of B. Find the probability that soup A will be empty first, plus half the probability that A and B become empty at the same time.",
          exampleTestCase: {
            input: "n = 50",
            output: "0.62500",
          },
          hints: [
            "This is a probability problem that can be solved with recursion and memoization.",
            "Let `solve(a, b)` be the probability we are interested in, given that `a` ml of soup A and `b` ml of soup B remain.",
            "The base cases are: if `a <= 0` and `b <= 0`, return 0.5. If `a <= 0`, return 1.0. If `b <= 0`, return 0.0.",
            "The recursive step is `0.25 * (solve(a-100, b) + solve(a-75, b-25) + solve(a-50, b-50) + solve(a-25, b-75))`. Use a 2D array for memoization. Notice that for large N, the answer quickly converges to 1.",
          ],
          followUp: [
            "Why does the probability quickly approach 1 for large n? At what point can you stop the calculation and just return 1.0?",
            "Why is it helpful to scale down n by 25 in the implementation?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Probability",
            "Memoization",
            "Recursion",
          ],
          tags: ["Dynamic Programming", "Math", "Recursion"],
          questionLink: {
            questionName: "Soup Servings",
            url: "https://leetcode.com/problems/soup-servings/",
          },
          similarQuestions: [
            {
              questionName: "Knight Probability in Chessboard",
              url: "https://leetcode.com/problems/knight-probability-in-chessboard/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Divide and Conquer DP",
      problems: [
        {
          name: "Allocate Mailboxes",
          description:
            "Given an array `houses` representing locations on a street and an integer `k`, find the minimum total distance from each house to its assigned mailbox. You must place exactly `k` mailboxes.",
          exampleTestCase: {
            input: "houses = [1,4,8,10], k = 2",
            output: "5",
          },
          hints: [
            "First, sort the `houses` array. This makes it easier to consider contiguous groups of houses.",
            "We need a helper function to calculate the minimum cost for placing *one* mailbox for a contiguous group of houses `houses[i...j]`. The optimal placement is at the median, and the cost can be pre-calculated.",
            "Let `dp[i][j]` be the minimum cost to place `i` mailboxes for the first `j` houses (i.e., `houses[0...j-1]`).",
            "To compute `dp[i][j]`, we can place the `i`-th mailbox to cover a group of houses `houses[p...j-1]`. The remaining `i-1` mailboxes must cover the first `p` houses. The recurrence is `dp[i][j] = min(dp[i-1][p] + cost(p, j-1))` over all possible split points `p`.",
          ],
          followUp: [
            "Explain why the optimal placement for a single mailbox for a group of houses is at their median.",
            "How does the problem change if the distance metric is squared distance instead of absolute distance?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Divide and Conquer DP",
            "Sorting",
            "Prefix Sums",
          ],
          tags: ["Dynamic Programming", "Math", "Sorting"],
          questionLink: {
            questionName: "Allocate Mailboxes",
            url: "https://leetcode.com/problems/allocate-mailboxes/",
          },
          similarQuestions: [
            {
              questionName: "Split Array Largest Sum",
              url: "https://leetcode.com/problems/split-array-largest-sum/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Minimum Difficulty of a Job Schedule",
          description:
            "You have a list of jobs `jobDifficulty` and `d` days. You must schedule at least one job each day. The difficulty of a day is the max difficulty of jobs done that day. The total difficulty is the sum of difficulties of each of the `d` days. Find the minimum total difficulty.",
          exampleTestCase: {
            input: "jobDifficulty = [6,5,4,3,2,1], d = 2",
            output: "7",
          },
          hints: [
            "Let `dp[i][j]` be the minimum difficulty of scheduling the first `j` jobs in `i` days.",
            "To compute `dp[i][j]`, we need to decide where the `i`-th day starts. Let's say we schedule jobs from index `p` to `j-1` on day `i`.",
            "The remaining `i-1` days must be used to schedule the first `p` jobs.",
            "The recurrence is `dp[i][j] = min(dp[i-1][p] + max_difficulty(p, j-1))` over all possible split points `p`.",
          ],
          followUp: [
            "Describe the state `dp[i][j]` representing the minimum difficulty to schedule the first `j` jobs in `i` days.",
            "Can you optimize the space complexity from O(d*n) to O(n)?",
          ],
          topicHints: [
            "Dynamic Programming",
            "2D DP",
            "Stack",
            "Monotonic Stack",
          ],
          tags: ["Dynamic Programming", "Arrays"],
          questionLink: {
            questionName: "Minimum Difficulty of a Job Schedule",
            url: "https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/",
          },
          similarQuestions: [
            {
              questionName: "Split Array Largest Sum",
              url: "https://leetcode.com/problems/split-array-largest-sum/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Split Array Largest Sum",
          description:
            "Given an array nums and an integer k, split nums into k non-empty subarrays such that the largest sum among these subarrays is minimized. Return this minimized largest sum.",
          exampleTestCase: {
            input: "nums = [7,2,5,10,8], k = 2",
            output: "18",
          },
          hints: [
            'The problem asks to "minimize the maximum" value, which is a strong hint for Binary Search on the answer.',
            "What is the range of possible answers? The minimum possible answer is the largest single element in the array. The maximum is the sum of all elements.",
            "Let's binary search for the answer `x`. For a given `x`, can we determine if it's possible to split the array into `k` or fewer subarrays such that no subarray has a sum greater than `x`?",
            "This check can be done greedily. Iterate through the array, accumulating a `current_sum`. Once `current_sum` exceeds `x`, you must start a new subarray. Count how many subarrays you need. If the count is `<= k`, then `x` is a possible answer, and you can try for a smaller `x`. Otherwise, you need a larger `x`.",
          ],
          followUp: [
            "This problem can also be solved with DP. Describe the DP state and recurrence. Why is binary search preferred?",
            "How would the problem change if you had to maximize the minimum sum of any subarray?",
          ],
          topicHints: [
            "Binary Search on Answer",
            "Greedy",
            "Dynamic Programming",
            "Prefix Sums",
          ],
          tags: ["Searching", "Greedy", "Dynamic Programming"],
          questionLink: {
            questionName: "Split Array Largest Sum",
            url: "https://leetcode.com/problems/split-array-largest-sum/",
          },
          similarQuestions: [
            {
              questionName: "Allocate Mailboxes",
              url: "https://leetcode.com/problems/allocate-mailboxes/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "DP with Rerooting",
      problems: [
        {
          name: "Sum of Distances in Tree",
          description:
            "You are given a connected tree with n nodes. Return an array `ans` of length n where `ans[i]` is the sum of the distances between the i-th node and all other nodes.",
          exampleTestCase: {
            input: "n = 6, edges = [[0,1],[0,2],[2,3],[2,4],[2,5]]",
            output: "[8,12,6,10,10,10]",
          },
          hints: [
            "This requires two traversals (DFS). The first traversal will root the tree arbitrarily (e.g., at node 0) and compute some initial values.",
            "In the first DFS (post-order), for each node `u`, calculate `count[u]` (the number of nodes in its subtree, including itself) and `res[u]` (the sum of distances from `u` to all nodes in its subtree). `res[u] = sum(res[v] + count[v])` for all children `v` of `u`.",
            "After the first DFS, `res[0]` holds the correct answer for the root node.",
            "In the second DFS (pre-order), pass down information to calculate the answer for all other nodes. The answer for a child `v` can be calculated from the answer of its parent `u`. When moving from parent `u` to child `v`, all nodes in `v`'s subtree get 1 step closer, and all other `n - count[v]` nodes get 1 step further away. `res[v] = res[u] - count[v] + (n - count[v])`.",
          ],
          followUp: [
            "Explain the logic behind the state transition in the second (rerooting) DFS pass.",
            "What if the edges had weights? How would the two DFS passes need to be modified?",
          ],
          topicHints: ["Tree DP", "Rerooting", "DFS", "Graph"],
          tags: ["Trees", "Graph Theory", "Dynamic Programming"],
          questionLink: {
            questionName: "Sum of Distances in Tree",
            url: "https://leetcode.com/problems/sum-of-distances-in-tree/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Height Trees",
              url: "https://leetcode.com/problems/minimum-height-trees/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Diameter of a Tree",
          description:
            "Given a connected tree, find the length of the longest path between any two nodes. The path length is the number of edges.",
          exampleTestCase: {
            input: "n = 6, edges = [[0,1],[1,2],[2,3],[1,4],[4,5]]",
            output: "4",
          },
          hints: [
            "One way to solve this is with two DFS traversals. The first DFS from an arbitrary root (like node 0) can calculate two values for each node `u`: the longest path starting at `u` and going downwards into its subtree, and the second longest such path.",
            "The first pass (post-order DFS) computes `depth[u]` for each node, which is the length of the longest path from `u` to a leaf in its subtree. The diameter of the subtree rooted at `u` is `depth[u]`'s longest path down + `depth[u]`'s second longest path down. The overall diameter is the maximum of all these subtree diameters.",
            "A second DFS (pre-order) can then 'reroot' the tree at each node. For each child `v` of a parent `u`, calculate the longest path from `v` upwards towards `u` and beyond. This can be derived from the parent `u`'s information and its longest/second longest paths downwards. The diameter is then the maximum of all these paths.",
            "A simpler alternative is two BFS traversals: find the node furthest from an arbitrary starting node `u`. Let's call this node `x`. Then, find the node furthest from `x`. This new node, `y`, will be one end of the diameter, and `x` will be the other end. The distance between them is the diameter.",
          ],
          followUp: [
            "Explain why the two BFS approach works for finding the diameter of a tree.",
            "What if the tree was not connected (i.e., a forest)? How would you find the diameter of each tree?",
          ],
          topicHints: ["Tree DP", "Rerooting", "DFS", "BFS", "Graph Traversal"],
          tags: ["Trees", "Graph Theory", "Dynamic Programming"],
          questionLink: {
            questionName: "Diameter of Binary Tree (LeetCode)",
            url: "https://leetcode.com/problems/diameter-of-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Depth of Binary Tree",
              url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
            },
            {
              questionName: "Longest Path in a Tree (GeeksforGeeks)",
              url: "https://www.geeksforgeeks.org/longest-path-in-a-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Longest Path with Different Adjacent Characters",
          description:
            "Given a tree rooted at node 0, and a string `s` of length `n` representing the character of each node. Find the length of the longest path in the tree where no two adjacent nodes on the path have the same character.",
          exampleTestCase: {
            input: 'parent = [-1,0,0,1,1,2], s = "abacaba"',
            output: "3",
          },
          hints: [
            "This can be solved with a two-pass DFS approach, similar to the diameter problem, to calculate information for each node.",
            "The first DFS (post-order from the leaves up) will compute, for each node `u`, the length of the longest path that starts at `u` and goes downwards into its subtree, with the `different adjacent characters` constraint. Let's call this `longest_down_path[u]`. We also need to keep track of the second longest path.",
            "The diameter of a path passing through a node `u` is the sum of its two longest `down_paths` (if their children have different characters from `u`). The overall answer is the maximum of all these local diameters.",
            "A simpler one-pass DFS solution can be used to achieve the same result. The recursive function can return the longest path starting at the current node and going down, while simultaneously updating a global maximum variable with the longest path that passes *through* the current node. This path is formed by combining the two longest paths from its children.",
          ],
          followUp: [
            "How would you modify the solution if the tree was not necessarily rooted at 0?",
            "What if you had to return the actual path instead of just its length?",
          ],
          topicHints: ["Tree DP", "DFS", "Recursion", "Graph Traversal"],
          tags: ["Trees", "Graph Theory", "Dynamic Programming"],
          questionLink: {
            questionName: "Longest Path With Different Adjacent Characters",
            url: "https://leetcode.com/problems/longest-path-with-different-adjacent-characters/",
          },
          similarQuestions: [
            {
              questionName: "Diameter of a Tree",
              url: "https://leetcode.com/problems/diameter-of-binary-tree/",
            },
            {
              questionName: "Longest Path in a Tree",
              url: "https://www.geeksforgeeks.org/longest-path-in-a-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "DP with Convex Hull Trick (CHT)",
      problems: [
        {
          name: "Cats Transport",
          description:
            "There are `m` cats that want to go on a trip. They are located at different positions on a 1D line. There are `p` people who will transport them. A person can transport any number of cats. A person starts at time 0 at position 0, travels to the locations of the cats they are assigned, and all cats assigned to that person arrive at their destination at the time the person reaches the last cat in their group. The cost for a cat is its arrival time. Find the minimum total cost (sum of arrival times for all cats).",
          exampleTestCase: {
            input:
              "(Custom Problem) cat_arrival_times = [3, 4, 8, 10], people = 2",
            output: "A minimum cost based on optimal grouping.",
          },
          hints: [
            "Let `dp[i][j]` be the minimum cost to transport the first `j` cats using `i` people.",
            "The recurrence involves splitting the `j` cats. `dp[i][j] = min(dp[i-1][k] + cost_to_transport_cats(k+1...j))` for `k < j`.",
            "The cost function can be simplified. If a person transports cats `k+1` to `j`, they all arrive at time `t[j]`. The total cost for this group is `(j-k) * t[j] - (sum of t from k+1 to j)`.",
            "The DP recurrence has the form `dp[i][j] = min(dp[i-1][k] - S[k]) + j*t[j] - S[j]`, where `S` is the prefix sum of arrival times. The term `dp[i-1][k] - S[k]` can be optimized. This looks like `dp[i] = min(m_k * x_i + c_k)`, which is the classic form for the Convex Hull Trick.",
          ],
          followUp: [
            "What is the structure of the DP recurrence that makes it suitable for Convex Hull Trick optimization?",
            "Explain the conditions on the slopes of the lines (m_k) and the query points (x_i) that allow for the simplest O(n) CHT implementation with a deque.",
          ],
          topicHints: [
            "Dynamic Programming",
            "CHT (Convex Hull Trick)",
            "Divide and Conquer DP",
          ],
          tags: ["Dynamic Programming", "Advanced Algorithms"],
          questionLink: {
            questionName: "Cats Transport",
            url: "https://codeforces.com/contest/311/problem/B",
          },
          similarQuestions: [
            {
              questionName: "Kalila and Dimna in the Logging Industry",
              url: "https://codeforces.com/problemset/problem/319/D",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Optimal Job Assignment (Batch Scheduling)",
          description:
            "You are given n tasks to be processed in a fixed order. Each task i has a processing time Tᵢ and a cost factor Cᵢ. You can group any contiguous set of tasks into a single batch. When a batch starts, all its jobs run. The completion time for all jobs in a batch is the time its batch starts plus the sum of processing times of all jobs in its batch. The cost of a batch is its completion time multiplied by the sum of cost factors of all jobs in it. The total cost is the sum of these individual batch costs. Find the minimum total cost.",
          exampleTestCase: {
            input:
              "(Custom Problem) times = [3, 1, 4], costs = [2, 5, 1], SetupTime S = 5",
            output: "Minimum cost after optimal batching.",
          },
          hints: [
            "Let `dp[i]` be the minimum cost to schedule the first `i` jobs.",
            "To compute `dp[i]`, we assume the last batch consists of jobs from `j+1` to `i`. The cost for this arrangement is `dp[j]` plus the cost of this new batch.",
            "The cost of the new batch depends on the sum of times and costs. Let `sumT[i]` and `sumC[i]` be prefix sums.",
            "A standard formulation is `dp[i] = min(dp[j] + (sumT[i] - sumT[j]) * sumC[j] + S * sumC[i])` for a version with setup time S. This can be rearranged into the `y = mx+c` form required for CHT. For the version described, the recurrence is simpler but follows the same optimization pattern.",
          ],
          followUp: [
            "Derive the DP recurrence relation for this problem and rearrange it into the form y = mx+c.",
            'What are the "lines" and "query points" in the CHT formulation of this problem?',
          ],
          topicHints: [
            "Dynamic Programming",
            "CHT (Convex Hull Trick)",
            "Divide and Conquer DP",
          ],
          tags: ["Dynamic Programming", "Advanced Algorithms"],
          questionLink: {
            questionName: "Batch Scheduling (POJ)",
            url: "http://poj.org/problem?id=1180",
          },
          similarQuestions: [
            {
              questionName: "Cats Transport",
              url: "https://codeforces.com/contest/311/problem/B",
            },
            {
              questionName: "Kalila and Dimna in the Logging Industry",
              url: "https://codeforces.com/problemset/problem/319/D",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
