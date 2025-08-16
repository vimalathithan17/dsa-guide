export const recursionData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Recursion and Backtracking",
  description: "Solving problems by breaking them down into smaller instances.",
  tips: [
    "Clearly define your base case and recursive step.",
    "Backtracking is often used for permutation, combination, and subset problems.",
  ],

  problems: [],
  subcategories: [
    {
      name: "Foundational Recursion",
      problems: [
        {
          name: "Print 1 to N",
          description:
            "Write a recursive function to print numbers from 1 to N without using any loops.",
          exampleTestCase: {
            input: "N = 5",
            output: "1 2 3 4 5",
          },
          hints: [
            "What is the simplest possible case, the one where the recursion must stop? This is your base case.",
            "The logic involves a recursive call and a print statement. To print in increasing order (1, 2, 3...), should the function print the current number *before* or *after* it calls itself for the smaller subproblem?",
            "The function `print_up_to(n)` will call `print_up_to(n-1)`.",
          ],
          followUp: [
            "Can you achieve the same result by making the recursive call *before* the print statement? What changes would be needed?",
            "Can you write a tail-recursive version of this function? What are the benefits of tail recursion?",
          ],
          topicHints: ["Recursion", "Base Case"],
          tags: ["Recursion", "Pattern Printing"],
          questionLink: {
            questionName: "Print 1 To N Without Loop",
            url: "https://www.geeksforgeeks.org/problems/print-1-to-n-without-using-loops-1587115620/1",
          },
          similarQuestions: [
            {
              questionName: "Print N to 1 without using loop",
              url: "https://www.geeksforgeeks.org/problems/print-n-to-1-without-loop/1",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Print N to 1",
          description:
            "Write a recursive function to print numbers from N down to 1 without using any loops.",
          exampleTestCase: {
            input: "N = 5",
            output: "5 4 3 2 1",
          },
          hints: [
            "The base case is the same as printing 1 to N. When does the function stop?",
            "To print in decreasing order (5, 4, 3...), should the `print(n)` statement be placed *before* or *after* the recursive call `print_down_from(n-1)`?",
          ],
          followUp: [
            "How does the call stack for this function differ from the 'Print 1 to N' function?",
            "What is the space complexity of this recursive function? Why isn't it O(1)?",
          ],
          topicHints: ["Recursion", "Base Case"],
          tags: ["Recursion", "Pattern Printing"],
          questionLink: {
            questionName: "Print N to 1 without using loop",
            url: "https://www.geeksforgeeks.org/problems/print-n-to-1-without-loop/1",
          },
          similarQuestions: [
            {
              questionName: "Print 1 To N Without Loop",
              url: "https://www.geeksforgeeks.org/problems/print-1-to-n-without-using-loops-1587115620/1",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Sum of N numbers",
          description:
            "Write a recursive function to find the sum of the first N natural numbers.",
          exampleTestCase: {
            input: "N = 5",
            output: "15",
          },
          hints: [
            "The base case: what is the sum of the first 0 or 1 numbers?",
            "The recursive step: how can you define `sum(n)` in terms of `sum(n-1)`?",
            "The recursive relation is `sum(n) = n + sum(n-1)`. Translate this into a function that returns a value.",
          ],
          followUp: [
            "What is the mathematical formula to solve this directly? How does its time complexity compare to the recursive solution?",
            "Trace the function calls for sum(4) to visualize the call stack and how the results are returned and aggregated.",
          ],
          topicHints: ["Recursion", "Base Case", "Recurrence Relations"],
          tags: ["Recursion", "Math"],
          questionLink: {
            questionName: "Sum of first n terms",
            url: "https://www.geeksforgeeks.org/problems/sum-of-first-n-terms5843/1",
          },
          similarQuestions: [
            {
              questionName: "Sum of digits of a number",
              url: "https://www.geeksforgeeks.org/problems/sum-of-digits-of-a-number/1",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Factorial of a number",
          description:
            "Write a recursive function to find the factorial of a number N.",
          exampleTestCase: {
            input: "N = 5",
            output: "120",
          },
          hints: [
            "What is the factorial of 0 or 1? This is your base case.",
            "The recursive definition of factorial is `n! = n * (n-1)!`. How do you translate this into a function?",
          ],
          followUp: [
            "What are the constraints on N for this function if you are using a standard 32-bit or 64-bit integer? How would you handle larger values?",
            "How would you implement factorial iteratively? Compare its space complexity to the recursive version.",
          ],
          topicHints: ["Recursion", "Base Case", "Combinatorics"],
          tags: ["Recursion", "Math"],
          questionLink: {
            questionName: "Factorial",
            url: "https://www.geeksforgeeks.org/problems/factorial5739/1",
          },
          similarQuestions: [
            {
              questionName: "Fibonacci Number",
              url: "https://leetcode.com/problems/fibonacci-number/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Reverse an Array",
          description:
            "Write a recursive function to reverse an array in-place.",
          exampleTestCase: {
            input: "arr = [1, 2, 3, 4, 5]",
            output: "[5, 4, 3, 2, 1]",
          },
          hints: [
            "When should you stop swapping elements? This happens when the start pointer crosses the end pointer. This is your base case.",
            "In each recursive step, you need to swap the outermost elements of the current subarray.",
            "After swapping `arr[start]` and `arr[end]`, you need to solve the subproblem for the inner part of the array. How do you make the recursive call for that?",
          ],
          followUp: [
            "Can you write the function using only one pointer (or index) instead of two?",
            "What happens if you pass the array by value instead of by reference in your recursive function?",
          ],
          topicHints: [
            "Recursion",
            "Two Pointers",
            "In-place Modification",
            "Swapping",
          ],
          tags: ["Arrays", "Recursion", "Strings"],
          questionLink: {
            questionName: "Reverse a String",
            url: "https://www.geeksforgeeks.org/problems/reverse-a-string/1",
          },
          similarQuestions: [
            {
              questionName: "Reverse String",
              url: "https://leetcode.com/problems/reverse-string/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Check for Palindrome",
          description:
            "Write a recursive function to check if a string is a palindrome.",
          exampleTestCase: {
            input: 'str = "madam"',
            output: "true",
          },
          hints: [
            "When is a string trivially a palindrome? (e.g., when it's empty, has one character, or your pointers have crossed). This is your base case.",
            "The recursive step: compare the first and last characters. If they are different, it's not a palindrome.",
            "If they are the same, what is the smaller subproblem you need to solve?",
          ],
          followUp: [
            "How would you make the check case-insensitive and ignore non-alphanumeric characters?",
            "Can you solve this without passing the string as a new substring in each call to save space and time?",
          ],
          topicHints: [
            "Recursion",
            "Two Pointers",
            "Palindrome Detection",
            "String Comparison",
          ],
          tags: ["Strings", "Recursion", "Arrays"],
          questionLink: {
            questionName: "Palindrome String",
            url: "https://www.geeksforgeeks.org/problems/palindrome-string0817/1",
          },
          similarQuestions: [
            {
              questionName: "Valid Palindrome",
              url: "https://leetcode.com/problems/valid-palindrome/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Tower of Hanoi",
          description:
            "Implement the classic Tower of Hanoi puzzle. Move N disks from a source rod to a destination rod using an auxiliary rod, following the rules that a larger disk cannot be placed on a smaller one.",
          exampleTestCase: {
            input: "N = 3",
            output:
              "A sequence of moves like 'move disk 1 from A to C', 'move disk 2 from A to B', etc.",
          },
          hints: [
            "The base case is simple: how do you move a single disk (n=1)?",
            "To move `n` disks from source `S` to destination `D` using auxiliary `A`, you must first move `n-1` disks from `S` to `A`.",
            "Then, move the largest disk (disk `n`) from `S` to `D`.",
            "Finally, move the `n-1` disks from `A` to `D`.",
          ],
          followUp: [
            "What is the exact number of moves required for N disks? Can you prove it?",
            "Explain why the auxiliary rod is necessary and what would happen if you didn't have it for N > 1.",
          ],
          topicHints: ["Recursion", "Divide and Conquer", "Tower of Hanoi"],
          tags: ["Recursion", "Divide and Conquer"],
          questionLink: {
            questionName: "Tower Of Hanoi",
            url: "https://www.geeksforgeeks.org/problems/tower-of-hanoi-1587115621/1",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Fibonacci Number",
          description:
            "Write a function to find the n-th Fibonacci number. Discuss its inefficiency and how to optimize it with memoization.",
          exampleTestCase: {
            input: "n = 6",
            output: "8",
          },
          hints: [
            "The base cases are `fib(0) = 0` and `fib(1) = 1`.",
            "The naive recursive relation is `fib(n) = fib(n-1) + fib(n-2)`.",
            "This is inefficient because `fib(n-1)` and `fib(n-2)` recompute many of the same values. How can you store the results of `fib(k)` once you compute them?",
            "Use an array or a hash map for memoization. Before computing `fib(k)`, check if you've already stored its value.",
          ],
          followUp: [
            "Explain 'overlapping subproblems' in the context of the naive recursive Fibonacci solution.",
            "How can you solve this using tabulation (bottom-up DP)? What are the space/time trade-offs compared to memoization?",
          ],
          topicHints: [
            "Recursion",
            "Memoization",
            "Tabulation",
            "Dynamic Programming",
            "Fibonacci",
          ],
          tags: ["Recursion", "Dynamic Programming", "Math"],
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
          prepPriority: "Common Pattern",
        },
        {
          name: "Power Function (pow(x,n))",
          description:
            "Implement pow(x,n), which calculates x raised to the power n (i.e., xⁿ). Optimize for large exponents.",
          exampleTestCase: {
            input: "x = 2.0, n = 10",
            output: "1024.0",
          },
          hints: [
            "A naive approach is `pow(x, n) = x * pow(x, n-1)`. This is O(n) and too slow.",
            "Consider the exponent `n`. If `n` is even, `xⁿ = (x²)ⁿ/²`.",
            "If `n` is odd, `xⁿ = x * xⁿ⁻¹`. Notice that `n-1` is now even.",
            "Combine these observations to create a recursive function that halves the exponent in most steps, leading to O(log n) complexity. Don't forget the base case `pow(x, 0)`.",
          ],
          followUp: [
            "How does your function handle negative exponents?",
            "What are the potential precision issues when dealing with floating-point numbers in this problem?",
          ],
          topicHints: [
            "Recursion",
            "Divide and Conquer",
            "Binary Exponentiation",
            "Recurrence Relations",
          ],
          tags: ["Recursion", "Math", "Divide and Conquer"],
          questionLink: {
            questionName: "Pow(x, n)",
            url: "https://leetcode.com/problems/powx-n/",
          },
          similarQuestions: [
            {
              questionName: "Super Pow",
              url: "https://leetcode.com/problems/super-pow/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Core Backtracking Concepts",
      problems: [
        {
          name: "Subsets (Power Set)",
          description:
            "Given a set of distinct integers, return all possible subsets (the power set).",
          exampleTestCase: {
            input: "nums = [1,2,3]",
            output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
          },
          hints: [
            "For each element in the input array, you have two choices: either include it in the current subset or not include it.",
            "Use a recursive helper function, say `findSubsets(index, currentSubset)`.",
            "The 'don't pick' path: make a recursive call `findSubsets(index + 1, currentSubset)`.",
            "The 'pick' path: add `nums[index]` to `currentSubset`, then make the recursive call `findSubsets(index + 1, currentSubset)`. Remember to backtrack by removing the element after the call.",
          ],
          followUp: [
            "How would the solution change if the input array could contain duplicates?",
            "Can you solve this using bit manipulation? How does each bit in a number from 0 to 2ⁿ-1 correspond to a subset?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Bit Manipulation",
            "Bitmask",
          ],
          tags: ["Arrays", "Recursion", "Backtracking", "Bit Manipulation"],
          questionLink: {
            questionName: "Subsets",
            url: "https://leetcode.com/problems/subsets/",
          },
          similarQuestions: [
            {
              questionName: "Subsets II",
              url: "https://leetcode.com/problems/subsets-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Combination Sum",
          description:
            "Find all unique combinations in a set of candidate numbers (which can be reused) that sum up to a target number.",
          exampleTestCase: {
            input: "candidates = [2,3,6,7], target = 7",
            output: "[[2,2,3],[7]]",
          },
          hints: [
            "This is a 'pick/don't pick' style problem, but with a twist: you can pick the same element multiple times.",
            "The recursive function could look like `findCombinations(index, target, currentCombination)`.",
            "The 'pick' choice: if `candidates[index] <= target`, add it to your combination and recurse on the *same index* with a reduced target: `findCombinations(index, target - candidates[index], ...)`.",
            "The 'don't pick' choice: move to the next candidate: `findCombinations(index + 1, target, ...)`. Remember to backtrack after the 'pick' path.",
          ],
          followUp: [
            "How would you modify the solution if each number in the candidate set could only be used once?",
            "What is the impact of sorting the candidates array first? How can it help in pruning the search?",
          ],
          topicHints: ["Backtracking", "Recursion", "Subset Sum"],
          tags: ["Arrays", "Recursion", "Backtracking"],
          questionLink: {
            questionName: "Combination Sum",
            url: "https://leetcode.com/problems/combination-sum/",
          },
          similarQuestions: [
            {
              questionName: "Combination Sum II",
              url: "https://leetcode.com/problems/combination-sum-ii/",
            },
            {
              questionName: "Combination Sum III",
              url: "https://leetcode.com/problems/combination-sum-iii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Generate Parentheses",
          description:
            "Given n pairs of parentheses, generate all combinations of well-formed parentheses.",
          exampleTestCase: {
            input: "n = 3",
            output: '["((()))","(()())","(())()","()(())","()()()"]',
          },
          hints: [
            "You need to build a string character by character. Your recursive function should track the string being built, the number of open parentheses used, and the number of closed parentheses used.",
            "You can add an open parenthesis `(` if you still have some left to use (i.e., `open_count < n`).",
            "You can add a closed parenthesis `)` only if it wouldn't create an invalid prefix (i.e., `close_count < open_count`).",
            "The recursion stops when the string length is `2 * n`.",
          ],
          followUp: [
            "What are the two primary conditions you must track in your recursive function to ensure the parentheses are always well-formed?",
            "This problem is related to Catalan numbers. Can you find the formula for the n-th Catalan number and see how it relates to the number of solutions?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "String Generation",
            "Counting",
          ],
          tags: ["Strings", "Recursion", "Backtracking", "Dynamic Programming"],
          questionLink: {
            questionName: "Generate Parentheses",
            url: "https://leetcode.com/problems/generate-parentheses/",
          },
          similarQuestions: [
            {
              questionName: "Valid Parenthesis String",
              url: "https://leetcode.com/problems/valid-parenthesis-string/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Letter Combinations of a Phone Number",
          description:
            "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent.",
          exampleTestCase: {
            input: 'digits = "23"',
            output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
          },
          hints: [
            "First, map the digits to their corresponding letters (e.g., using a hash map or an array).",
            "The recursive function will take the current index of the input `digits` string and the combination built so far.",
            "For the digit at the current index, iterate through all its possible letters. For each letter, append it to the current combination and make a recursive call for the next index.",
            "Remember to backtrack (e.g., by popping the character from your string builder) after the recursive call returns.",
          ],
          followUp: [
            "How would you handle this problem iteratively (e.g., using a queue) instead of recursively?",
            "What is the time complexity in terms of the number of digits N and the average number of letters per digit M?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "String Generation",
            "Hash Map",
            "DFS",
          ],
          tags: ["Strings", "Recursion", "Backtracking"],
          questionLink: {
            questionName: "Letter Combinations of a Phone Number",
            url: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
          },
          similarQuestions: [
            {
              questionName: "Generate Parentheses",
              url: "https://leetcode.com/problems/generate-parentheses/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Classic Backtracking Problems",
      problems: [
        {
          name: "Permutations",
          description:
            "Given a collection of distinct integers, return all possible permutations.",
          exampleTestCase: {
            input: "nums = [1,2,3]",
            output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
          },
          hints: [
            "A common approach is to use a recursive function that fixes one element at each level of recursion.",
            "The function could be `generatePermutations(index)`. The goal is to generate all permutations for the subarray starting at `index`.",
            "Iterate from `i = index` to the end of the array. In each iteration, swap `nums[index]` with `nums[i]`.",
            "After the swap, make a recursive call for the next position: `generatePermutations(index + 1)`.",
            "Crucially, after the recursive call returns, you must backtrack by swapping `nums[index]` and `nums[i]` back to their original positions.",
          ],
          followUp: [
            "How would you adapt your solution if the input array could contain duplicate numbers, and you needed to return only unique permutations?",
            "Another way is to use a 'used' boolean array to keep track of which elements have been included. How would you implement that approach?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Swapping",
            "In-place Modification",
          ],
          tags: ["Arrays", "Recursion", "Backtracking"],
          questionLink: {
            questionName: "Permutations",
            url: "https://leetcode.com/problems/permutations/",
          },
          similarQuestions: [
            {
              questionName: "Permutations II",
              url: "https://leetcode.com/problems/permutations-ii/",
            },
            {
              questionName: "Next Permutation",
              url: "https://leetcode.com/problems/next-permutation/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "N-Queens",
          description:
            "Place n queens on an n x n chessboard such that no two queens attack each other. Find all distinct solutions.",
          exampleTestCase: {
            input: "n = 4",
            output:
              '[[".Q..","...Q","Q...","..Q."], ["..Q.","Q...","...Q",".Q.."]]',
          },
          hints: [
            "The core idea is to place one queen per row. Your recursive function could be `solve(row)`.",
            "Inside `solve(row)`, iterate through all columns `col` from 0 to `n-1`.",
            "For each `(row, col)`, check if it's a valid position to place a queen (i.e., no other queen in the same column or diagonals attacks it).",
            "If it's valid, place the queen, and make a recursive call for the next row: `solve(row + 1)`.",
            "Backtrack by removing the queen after the call returns so you can try placing it in the next valid column in the current row.",
          ],
          followUp: [
            "How can you optimize the check for valid queen placement from O(n) to O(1) using extra space (e.g., hash sets or boolean arrays)?",
            "The N-Queens II problem asks only for the *count* of solutions. How would you modify your code to be more efficient for that problem?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Constraint Satisfaction",
            "N-Queens",
            "Hash Set",
          ],
          tags: ["Backtracking", "Recursion", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "N-Queens",
            url: "https://leetcode.com/problems/n-queens/",
          },
          similarQuestions: [
            {
              questionName: "N-Queens II",
              url: "https://leetcode.com/problems/n-queens-ii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Sudoku Solver",
          description:
            "Write a program to solve a Sudoku puzzle by filling in the empty cells.",
          exampleTestCase: {
            input: "A 9x9 board with some numbers and '.' for empty cells.",
            output: "The solved 9x9 board.",
          },
          hints: [
            "The recursive function should try to fill one empty cell at a time.",
            "Find the first empty cell ('.'). If no empty cells are found, the puzzle is solved, so return `true`.",
            "For that empty cell, try placing numbers from '1' to '9'.",
            "For each number, check if it's a valid placement in the current row, column, and 3x3 sub-grid.",
            "If it's valid, place the number and make a recursive call. If the recursive call returns `true`, a solution was found, so propagate `true` up.",
            "If the recursive call returns `false`, it was a dead end. Backtrack by resetting the cell to '.' and try the next number.",
          ],
          followUp: [
            "What is the 'brute force' search space for a Sudoku puzzle? How does backtracking prune this search space?",
            "How would you design the 'isValid' check to be as efficient as possible? Consider using arrays of sets or boolean arrays to track occupied numbers for each row, column, and box.",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Constraint Satisfaction",
            "Matrix Traversal",
            "Hash Set",
          ],
          tags: ["Backtracking", "Recursion", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Sudoku Solver",
            url: "https://leetcode.com/problems/sudoku-solver/",
          },
          similarQuestions: [
            {
              questionName: "Valid Sudoku",
              url: "https://leetcode.com/problems/valid-sudoku/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Word Search",
          description:
            "Given an m x n grid of characters and a string word, return true if word exists in the grid. The word can be constructed from letters of sequentially adjacent cells (horizontally or vertically). The same letter cell may not be used more than once.",
          exampleTestCase: {
            input:
              'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
            output: "true",
          },
          hints: [
            "This is a graph traversal problem on a grid, solvable with backtracking/DFS.",
            "Iterate through every cell of the board. If a cell's character matches the first character of the `word`, start a DFS from that cell.",
            "The DFS function will take the current position `(r, c)` and the current index `k` in the `word`.",
            "The base case for success is when `k` equals the length of the word. Base cases for failure are going out of bounds or finding a character mismatch.",
            "To avoid reusing a cell, temporarily modify the board at `(r, c)` (e.g., change `board[r][c]` to '#') before making recursive calls to its neighbors.",
            "Remember to backtrack by changing the cell back to its original character after exploring all paths from it.",
          ],
          followUp: [
            "What is the worst-case time complexity of this solution? Consider the board dimensions M x N and the word length L.",
            "Could this problem be solved with Breadth-First Search (BFS)? What would be the challenges?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "DFS",
            "Graph Traversal",
            "DFS on Grid",
          ],
          tags: [
            "Backtracking",
            "Recursion",
            "2D Arrays / Matrices",
            "Strings",
            "Graph Theory",
          ],
          questionLink: {
            questionName: "Word Search",
            url: "https://leetcode.com/problems/word-search/",
          },
          similarQuestions: [
            {
              questionName: "Word Search II",
              url: "https://leetcode.com/problems/word-search-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Word Search II",
          description:
            "Given an m x n board of characters and a list of strings words, return all words from the list that can be formed on the board.",
          exampleTestCase: {
            input:
              'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
            output: '["eat","oath"]',
          },
          hints: [
            "Brute-forcing by running Word Search I for every word is too slow. The key optimization is to search for all words simultaneously.",
            "Build a Trie (Prefix Tree) from all the words in the `words` list. Each node in the Trie can also store the complete word if it marks the end of one.",
            "Perform a single DFS from every cell of the board. In the DFS, traverse the Trie simultaneously with the board.",
            "If `board[r][c]` corresponds to a valid child of the current Trie node, move to that child and continue the DFS.",
            "If a Trie node you land on contains a word, add it to your results. To avoid adding the same word multiple times, you can set the word in the Trie node to null after finding it.",
          ],
          followUp: [
            "Why is using a Trie so much more efficient? Explain how it prunes the search space.",
            "How can you optimize the solution further by removing found words from the Trie to prune branches?",
          ],
          topicHints: ["Backtracking", "Trie", "DFS", "DFS on Grid"],
          tags: [
            "Backtracking",
            "Recursion",
            "2D Arrays / Matrices",
            "Strings",
            "Graph Theory",
            "Trees",
          ],
          questionLink: {
            questionName: "Word Search II",
            url: "https://leetcode.com/problems/word-search-ii/",
          },
          similarQuestions: [
            {
              questionName: "Word Search",
              url: "https://leetcode.com/problems/word-search/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
