export const patternData = {
  section: "dsa",
  supercategory: "Core Concepts",
  category: "Pattern Printing",
  description: "Using loops to print various shapes and patterns.",
  tips: [
    "Master nested loops.",
    "Identify the relationship between row, column, and the printed character.",
    "Start with simple patterns like squares and triangles before moving to complex ones.",
  ],
  problems: [
    {
      name: "Solid Rectangle/Square Pattern",
      description:
        "Write a program to print a solid rectangle of stars for a given number of rows and columns.",
      tags: ["Pattern Printing"],
      exampleTestCase: {
        input: "rows = 3, cols = 5",
        output: "*****\n*****\n*****",
      },
      followUp: [
        "How would you modify the program to print a rectangle using a character provided by the user instead of a star?",
        "What is the time and space complexity of your solution?",
      ],
      topicHints: ["Nested Loops", "Iteration"],
      hints: [
        "The problem requires printing a 2D grid of characters.",
        "Consider using one loop to iterate through the rows and a second, nested loop to iterate through the columns for each row.",
        "In the inner loop, you will print the character. A newline character should be printed after the inner loop completes for each row.",
      ],
      questionLink: {
        questionName: "Square Pattern",
        url: "https://practice.geeksforgeeks.org/problems/square-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Hollow Rectangle Pattern",
          url: "https://practice.geeksforgeeks.org/problems/hollow-rectangle-pattern/1",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Right-angled Triangle (Star Pattern)",
      description:
        "Write a program to print a right-angled triangle made of stars for a given height.",
      tags: ["Pattern Printing"],
      exampleTestCase: {
        input: "height = 5",
        output: "*\n**\n***\n****\n*****",
      },
      followUp: [
        "How would you print the triangle inverted (upside down)?",
        "Can you modify the code to print a triangle mirrored horizontally (pointing to the left)?",
      ],
      topicHints: ["Nested Loops", "Iteration"],
      hints: [
        "The number of stars in each row changes. How does it relate to the row number?",
        "The number of stars in row `i` is equal to `i`.",
        "Use an outer loop for the rows (from 1 to `n`) and an inner loop for the columns that runs from 1 to the current row number.",
      ],
      questionLink: {
        questionName: "Right-Angled Triangle Pattern",
        url: "https://practice.geeksforgeeks.org/problems/right-angled-triangle-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Pyramid Pattern",
          url: "https://practice.geeksforgeeks.org/problems/pyramid-pattern/1",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Pyramid (Equilateral Triangle)",
      description:
        "Write a program to print a pyramid (equilateral triangle) pattern of stars for a given height.",
      tags: ["Pattern Printing", "Math"],
      exampleTestCase: {
        input: "height = 4",
        output: "   *\n  ***\n *****\n*******",
      },
      followUp: [
        "Can you create a hollow pyramid pattern?",
        "How would you print an inverted pyramid?",
      ],
      topicHints: ["Nested Loops", "Iteration", "Mathematical Formulas"],
      hints: [
        "Each row consists of some leading spaces followed by some stars.",
        "Try to find a formula for the number of spaces and stars for any given row `i`.",
        "For row `i` (from 1 to `n`), there are `n-i` spaces and `2*i - 1` stars.",
      ],
      questionLink: {
        questionName: "Pyramid Pattern",
        url: "https://practice.geeksforgeeks.org/problems/pyramid-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Diamond Pattern",
          url: "https://practice.geeksforgeeks.org/problems/diamond-pattern/1",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Diamond Pattern",
      description:
        "Print a diamond shape using stars for a given number n, which represents the number of rows in the top half (including the middle).",
      tags: ["Pattern Printing", "Math"],
      exampleTestCase: {
        input: "n = 4",
        output: "   *\n  ***\n *****\n*******\n *****\n  ***\n   *",
      },
      followUp: [
        "How can you optimize the code to avoid repeating the logic for the upper and lower halves, perhaps by using a single set of loops?",
        "What is the relationship between the row number and the number of spaces and stars required?",
      ],
      topicHints: ["Nested Loops", "Symmetry", "Mathematical Formulas"],
      hints: [
        "The diamond can be seen as two pyramids: one upright and one inverted, joined at their bases.",
        "First, write the code for the top pyramid (from row 1 to `n`).",
        "Then, write the code for the bottom, inverted pyramid (from row `n-1` down to 1).",
      ],
      questionLink: {
        questionName: "Diamond Pattern",
        url: "https://practice.geeksforgeeks.org/problems/diamond-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Hollow Diamond Pattern",
          url: "https://practice.geeksforgeeks.org/problems/hollow-diamond-pattern/1",
        },
        {
          questionName: "Hourglass Pattern",
          url: "https://practice.geeksforgeeks.org/problems/hourglass-pattern/1",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Hollow Diamond Pattern",
      description:
        "Print a hollow diamond shape using stars for a given number n, where n is the number of rows in the top half.",
      tags: ["Pattern Printing", "Math"],
      exampleTestCase: {
        input: "n = 5",
        output: "    *\n   * *\n  * *\n * *\n* *\n * *\n  * *\n   * *\n    *",
      },
      followUp: [
        "What is the mathematical condition that determines whether to print a star or a space for any given coordinate (rowᵢ, colⱼ)?",
        "How would you fill the inside of the hollow diamond with a different character, like a dot?",
      ],
      topicHints: ["Conditional Logic", "Boundary Tracking", "Symmetry"],
      hints: [
        "The overall structure of loops is the same as the solid diamond pattern.",
        "The key difference is the logic inside the loops. You need an `if` condition to decide whether to print a star or a space.",
        "A star is printed only on the boundaries of the shape. For each row, you need to calculate the column indices for the start and end stars.",
      ],
      questionLink: {
        questionName: "Hollow Diamond Pattern",
        url: "https://practice.geeksforgeeks.org/problems/hollow-diamond-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Diamond Pattern",
          url: "https://practice.geeksforgeeks.org/problems/diamond-pattern/1",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Hourglass Pattern",
      description:
        "Print an hourglass pattern using stars for a given number of rows.",
      tags: ["Pattern Printing", "Math"],
      exampleTestCase: {
        input: "n = 5",
        output:
          "*********\n *******\n  *****\n   ***\n    *\n   ***\n  *****\n *******\n*********",
      },
      followUp: [
        "Modify the program to fill the hourglass with sequential numbers instead of stars.",
        "Can you create a hollow hourglass pattern?",
      ],
      topicHints: ["Nested Loops", "Symmetry", "Mathematical Formulas"],
      hints: [
        "This pattern is essentially an inverted pyramid followed by a regular pyramid.",
        "For the top half, the number of spaces increases with each row while the number of stars decreases.",
        "For the bottom half (starting from the second row of the pyramid), the logic is reversed.",
      ],
      questionLink: {
        questionName: "Hourglass Pattern",
        url: "https://practice.geeksforgeeks.org/problems/hourglass-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Diamond Pattern",
          url: "https://practice.geeksforgeeks.org/problems/diamond-pattern/1",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Floyd's Triangle (Dynamic Number Pattern)",
      description:
        "Print a right-angled triangle where numbers increase sequentially, filling the triangle row by row.",
      tags: ["Pattern Printing", "Math"],
      exampleTestCase: {
        input: "rows = 4",
        output: "1\n2 3\n4 5 6\n7 8 9 10",
      },
      followUp: [
        "What is the formula to find the first number of the nᵗʰ row without iterating? (Hint: It relates to the sum of an arithmetic series).",
        "How would you modify the code to print the triangle with numbers resetting on each row (e.g., row 4 is `1 2 3 4`)?",
      ],
      topicHints: ["Nested Loops", "Counting", "Arithmetic Progression"],
      hints: [
        "The number to be printed is independent of the row or column loop variables (`i` or `j`).",
        "You need a separate counter variable that starts at 1 and is incremented every time a number is printed.",
        "Initialize `counter = 1` before the loops. Inside the inner loop, print `counter` and then do `counter++`.",
      ],
      questionLink: {
        questionName: "Floyd's Triangle",
        url: "https://practice.geeksforgeeks.org/problems/floyds-triangle/1",
      },
      similarQuestions: [
        {
          questionName: "Pascal's Triangle",
          url: "https://leetcode.com/problems/pascals-triangle/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Character Pattern (Alphabet Triangle)",
      description:
        "Print a right-angled triangle using alphabetically increasing characters for each row.",
      tags: ["Pattern Printing", "Strings"],
      exampleTestCase: {
        input: "n = 5",
        output: "A\nB B\nC C C\nD D D D\nE E E E E",
      },
      followUp: [
        "How would you modify this to print increasing characters within each row (e.g., row 4 would be `A B C D`)?",
        "Can you print a pyramid of characters, like the star pyramid but with letters?",
      ],
      topicHints: ["Nested Loops", "Character Arithmetic", "Type Casting"],
      hints: [
        "The character printed in each row depends on the row number.",
        "In many programming languages, characters can be treated like integers based on their ASCII values.",
        "The character for row `i` (1-indexed) can be calculated as `(char)('A' + i - 1)`.",
      ],
      questionLink: {
        questionName: "Alphabet Pattern",
        url: "https://practice.geeksforgeeks.org/problems/alphabet-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Floyd's Triangle",
          url: "https://practice.geeksforgeeks.org/problems/floyds-triangle/1",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Concentric Number Square Pattern",
      description:
        "Print a square pattern where concentric layers are filled with numbers decreasing towards the center.",
      tags: ["Pattern Printing", "Math", "2D Arrays / Matrices"],
      exampleTestCase: {
        input: "n = 4",
        output:
          "4 4 4 4 4 4 4\n4 3 3 3 3 3 4\n4 3 2 2 2 3 4\n4 3 2 1 2 3 4\n4 3 2 2 2 3 4\n4 3 3 3 3 3 4\n4 4 4 4 4 4 4",
      },
      followUp: [
        "Can you solve this without using a 2D array, by calculating the value for each cell (i, j) on the fly?",
        "What is the formula to determine the value at `(i, j)` based on its Manhattan distance from the center of the grid?",
      ],
      topicHints: ["Matrix", "Mathematical Formulas", "Distance Calculation"],
      hints: [
        "The value of any cell depends on how close it is to an edge.",
        "For any cell at `(row, col)`, calculate its distance from the four edges: top, bottom, left, and right.",
        "The value to print is `n - min(distance_from_top, distance_from_bottom, distance_from_left, distance_from_right)`.",
      ],
      questionLink: {
        questionName: "Printing Pattern Using Loops",
        url: "https://www.hackerrank.com/challenges/printing-pattern-2/problem",
      },
      similarQuestions: [
        {
          questionName: "Spiral Matrix",
          url: "https://leetcode.com/problems/spiral-matrix/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Snake Pattern",
      description:
        "Print the elements of a matrix in a snake-like (or zig-zag) pattern, where alternate rows are printed in reverse order.",
      tags: ["Arrays", "2D Arrays / Matrices"],
      exampleTestCase: {
        input: "A 4x4 matrix filled with numbers 1 to 16.",
        output: "1 2 3 4 8 7 6 5 9 10 11 12 16 15 14 13",
      },
      followUp: [
        "What is the time and space complexity of your solution? Can the space complexity be improved to O(1)?",
        "How would you modify the pattern to be columnar (i.e., snake pattern down the columns instead of across the rows)?",
      ],
      topicHints: ["2D Arrays", "Matrix Traversal", "Conditional Logic"],
      hints: [
        "You need to iterate through each row of the matrix.",
        "The direction of traversal for the columns depends on whether the row index is even or odd.",
        "If the row index is even, traverse columns from left to right. If it's odd, traverse from right to left.",
      ],
      questionLink: {
        questionName: "Print Matrix in Snake Pattern",
        url: "https://practice.geeksforgeeks.org/problems/print-matrix-in-snake-pattern-1587115621/1",
      },
      similarQuestions: [
        {
          questionName: "Spiral Matrix",
          url: "https://leetcode.com/problems/spiral-matrix/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Matrix Patterns (Spiral Traversal)",
      description:
        "Given an m x n matrix, return all elements of the matrix in spiral order.",
      tags: ["Arrays", "2D Arrays / Matrices"],
      exampleTestCase: {
        input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        output: "[1,2,3,6,9,8,7,4,5]",
      },
      followUp: [
        "How would you generate a spiral matrix of size n x n filled with numbers from 1 to n²?",
        "Can you write a function that takes a matrix and an integer `k` and returns the kᵗʰ element in its spiral traversal order?",
      ],
      topicHints: [
        "2D Arrays",
        "Matrix Traversal",
        "Boundary Tracking",
        "Simulation",
      ],
      hints: [
        "Imagine peeling an onion layer by layer. This problem can be solved by traversing the outer layer of the matrix and then moving to the inner layer.",
        "Maintain four pointers: `top`, `bottom`, `left`, and `right` to represent the boundaries of the current layer.",
        "In a loop, traverse the top row, then the right column, then the bottom row, and finally the left column. After each full cycle, shrink the boundaries inwards.",
      ],
      questionLink: {
        questionName: "Spiral Matrix",
        url: "https://leetcode.com/problems/spiral-matrix/",
      },
      similarQuestions: [
        {
          questionName: "Snake Pattern",
          url: "https://practice.geeksforgeeks.org/problems/print-matrix-in-snake-pattern-1587115621/1",
        },
        {
          questionName: "Rotate Image",
          url: "https://leetcode.com/problems/rotate-image/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Pascal's Triangle Pattern",
      description:
        "Given an integer `numRows`, generate the first `numRows` of Pascal's triangle.",
      tags: ["Arrays", "2D Arrays / Matrices", "Dynamic Programming", "Math"],
      exampleTestCase: {
        input: "numRows = 5",
        output: "[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]",
      },
      followUp: [
        "Can you write a function that returns only the kᵗʰ row of Pascal's triangle efficiently, using O(k) extra space?",
        "What is the mathematical formula using combinations (nCr) to find the element at row `n`, column `r`?",
      ],
      topicHints: [
        "Dynamic Programming",
        "2D DP",
        "Combinatorics",
        "Pascal's Triangle",
      ],
      hints: [
        "The first and last elements of any row are always 1.",
        "Any other element is the sum of the two elements directly above it in the previous row.",
        "You can generate each new row by using the values from the previously generated row.",
      ],
      questionLink: {
        questionName: "Pascal's Triangle",
        url: "https://leetcode.com/problems/pascals-triangle/",
      },
      similarQuestions: [
        {
          questionName: "Pascal's Triangle II",
          url: "https://leetcode.com/problems/pascals-triangle-ii/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Hollow Rectangle Pattern",
      description:
        "Write a program to print a hollow rectangle of stars for a given number of rows and columns.",
      tags: ["Pattern Printing"],
      exampleTestCase: {
        input: "rows = 4, cols = 5",
        output: "*****\n*   *\n*   *\n*****",
      },
      followUp: [
        "What is the logical condition that determines if a character at position (rowᵢ, colⱼ) is a star or a space?",
        "How would you modify the code to draw a double-lined hollow rectangle?",
      ],
      topicHints: ["Nested Loops", "Boundary Tracking", "Conditional Logic"],
      hints: [
        "You need to iterate through every cell of a grid defined by the given rows and columns.",
        "For each cell, you must decide whether to print a star or a space.",
        "A star is printed only on the 'boundary' cells. A cell is on the boundary if it's in the first or last row, or in the first or last column.",
      ],
      questionLink: {
        questionName: "Hollow Rectangle Pattern",
        url: "https://practice.geeksforgeeks.org/problems/hollow-rectangle-pattern/1",
      },
      similarQuestions: [
        {
          questionName: "Solid Rectangle/Square Pattern",
          url: "https://practice.geeksforgeeks.org/problems/square-pattern/1",
        },
        {
          questionName: "Hollow Diamond Pattern",
          url: "https://practice.geeksforgeeks.org/problems/hollow-diamond-pattern/1",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Matrix Patterns (General)",
      description:
        "This is a broad category for printing elements of a matrix in various patterns. No single link exists, as it is a topic. Below are direct links to specific, common examples.",
      tags: ["Arrays", "2D Arrays / Matrices"],
      exampleTestCase: {
        input: "matrix = [[1,2,3,4], [5,6,7,8], [9,10,11,12]]",
        output: "1 2 3 4 8 12 11 10 9 5",
      },
      followUp: [
        "For a given matrix, how would you print its elements in a diagonal zig-zag pattern?",
        "How would you traverse the matrix in a wave pattern (column by column, alternating up and down)?",
      ],
      topicHints: [
        "2D Arrays",
        "Matrix Traversal",
        "Edge Cases",
        "Diagonal Traversal",
        "Boundary Tracking",
      ],
      hints: [
        "For boundary traversal, think of it as a single-layer spiral traversal.",
        "Traverse the top row (left to right), then the rightmost column (top to bottom).",
        "Then traverse the bottom row (right to left) and the leftmost column (bottom to top), being careful not to re-print corners.",
      ],
      questionLink: {
        questionName: "General Matrix Patterns",
        url: null,
      },
      similarQuestions: [
        {
          questionName: "Boundary Traversal of Matrix",
          url: "https://practice.geeksforgeeks.org/problems/boundary-traversal-of-matrix-1587115620/1",
        },
        {
          questionName: "Diagonal Traverse",
          url: "https://leetcode.com/problems/diagonal-traverse/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
      solutions: [],
    },
  ],
};
