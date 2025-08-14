export const matrixData = {
  "supercategory": "Data Structures",
  "category": "2D Array and Matrices",
  "description": "Grids of data.",
  "tips": [
    "Practice in-place rotation and transposition.",
    "DFS and BFS are common for traversal and pathfinding problems on grids."
  ],
  "problems": [],
  "subcategories": [
    {
      "name": "Basic Operations and Properties",
      "problems": [
        {
          "name": "Matrix Transpose",
          "description": "Given a matrix, return its transpose. The transpose of a matrix flips the matrix over its main diagonal, switching the row and column indices of the matrix.",
          "exampleTestCase": {
            "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
            "output": "[[1,4,7],[2,5,8],[3,6,9]]"
          },
          "hints": [
            "Create a new matrix of size `n x m` for the result, where the original matrix is `m x n`.",
            "Iterate through the original matrix and for each element at `matrix[i][j]`, place it at `result[j][i]`."
          ],
          "followUp": [
            "Can you solve this in-place for a square matrix (n x n) with O(1) extra space?"
          ],
          "topicHints": [
            "Array Traversal",
            "Matrix Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Transpose Matrix (LeetCode)",
            "url": "https://leetcode.com/problems/transpose-matrix/"
          },
          "similarQuestions": [],
          "difficultyLevel": "Easy",
          "prepPriority": "Core Concept"
        },
        {
          "name": "Row and Column Sums",
          "description": "Given a matrix, compute and return the sum of each row and the sum of each column.",
          "exampleTestCase": {
            "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
            "output": "Row Sums: [6, 15, 24], Column Sums: [12, 15, 18]"
          },
          "hints": [
            "Initialize two arrays, one for row sums and one for column sums, both filled with zeros.",
            "Iterate through the matrix with nested loops. For each element at `matrix[i][j]`, add it to `row_sums[i]` and `col_sums[j]`."
          ],
          "followUp": [
            "How would you find the row and column with the maximum sum?"
          ],
          "topicHints": [
            "Array Traversal",
            "Summation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays",
            "Prefix Sum"
          ],
          "questionLink": {
            "questionName": "Row and Column Sums (Codeforces)",
            "url": "https://codeforces.com/problemset/problem/158/B"
          },
          "similarQuestions": [],
          "difficultyLevel": "Easy",
          "prepPriority": "Core Concept"
        },
        {
          "name": "Find Max/Min Element",
          "description": "Find the largest and smallest elements in a 2D matrix, along with their coordinates.",
          "exampleTestCase": {
            "input": "matrix = [[-1, 10, 5], [20, 3, -8]]",
            "output": "Max: 20 at (1, 0), Min: -8 at (1, 2)"
          },
          "hints": [
            "Initialize a `max` variable to a very small number and a `min` variable to a very large number.",
            "Iterate through every element of the matrix. If the current element is greater than `max`, update `max`. If it is less than `min`, update `min`. Store the coordinates along with the value."
          ],
          "followUp": [
            "How would you optimize this if you know the rows are sorted?"
          ],
          "topicHints": [
            "Array Traversal"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": null,
          "similarQuestions": [],
          "difficultyLevel": "Easy",
          "prepPriority": "Core Concept"
        },
        {
          "name": "Symmetric Matrix Check",
          "description": "Determine if a given square matrix is symmetric. A matrix is symmetric if it is equal to its transpose.",
          "exampleTestCase": {
            "input": "matrix = [[1, 2, 3], [2, 4, 5], [3, 5, 6]]",
            "output": "true"
          },
          "hints": [
            "A symmetric matrix means `matrix[i][j] == matrix[j][i]` for all `i` and `j`.",
            "You only need to check the elements above or below the main diagonal. Iterate through the matrix, and for each `matrix[i][j]`, compare it to `matrix[j][i]`. If they are ever not equal, the matrix is not symmetric."
          ],
          "followUp": [
            "Can you do this check with a non-square matrix? Why or why not?"
          ],
          "topicHints": [
            "Matrix Manipulation",
            "Conditional Logic"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": null,
          "similarQuestions": [],
          "difficultyLevel": "Easy",
          "prepPriority": "Core Concept"
        }
      ]
    },
    {
      "name": "Traversal and Simulation",
      "problems": [
        {
          "name": "Spiral Matrix",
          "description": "Traverse a matrix and return all its elements in spiral order.",
          "exampleTestCase": {
            "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
            "output": "[1,2,3,6,9,8,7,4,5]"
          },
          "hints": [
            "Think of the traversal as peeling an onion, layer by layer, from the outside in.",
            "Use four pointers to define the boundaries of the current layer: `top`, `bottom`, `left`, and `right`.",
            "Iterate in a loop. In each iteration, traverse the top row, then the right column, then the bottom row, and finally the left column.",
            "After traversing a row or column, be sure to \"shrink\" the corresponding boundary (e.g., `top++`, `right--`) to move to the next inner layer. The loop continues as long as `left <= right` and `top <= bottom`."
          ],
          "followUp": [
            "Can you solve this using a constant amount of extra space (O(1)) by modifying the matrix to mark visited cells?",
            "How would you modify the algorithm to traverse in a counter-clockwise spiral?"
          ],
          "topicHints": [
            "Simulation",
            "Array Traversal",
            "Boundary Tracking",
            "Pointers",
            "Matrix Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Spiral Matrix (LeetCode)",
            "url": "https://leetcode.com/problems/spiral-matrix/"
          },
          "similarQuestions": [
            {
              "questionName": "Spiral Traversal of Matrix (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/print-a-given-matrix-in-spiral-form/"
            },
            {
              "questionName": "Spiral Matrix II",
              "url": "https://leetcode.com/problems/spiral-matrix-ii/"
            },
            {
              "questionName": "Diagonal Traverse",
              "url": "https://leetcode.com/problems/diagonal-traverse/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Spiral Matrix II",
          "description": "Generate a square matrix of size n x n filled with numbers from 1 to n² in spiral order.",
          "exampleTestCase": {
            "input": "n = 3",
            "output": "[[1,2,3],[8,9,4],[7,6,5]]"
          },
          "hints": [
            "This problem is the reverse of \"Spiral Matrix\". Instead of reading from the matrix, you'll be writing to it.",
            "The traversal logic is identical. Use four boundary pointers (`top`, `bottom`, `left`, `right`) and a counter variable that increments from 1 to n².",
            "As you traverse each side of the current \"layer\" (right, down, left, up), fill the matrix cells with the value of your counter and increment it.",
            "Remember to shrink the boundaries after completing each side of the spiral."
          ],
          "followUp": [
            "How would you modify the algorithm to generate a spiral in a counter-clockwise direction?",
            "Can you generate a rectangular m x n matrix in spiral order? What are the edge cases?"
          ],
          "topicHints": [
            "Simulation",
            "Array Traversal",
            "Boundary Tracking",
            "Pointers",
            "Matrix Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Spiral Matrix II (LeetCode)",
            "url": "https://leetcode.com/problems/spiral-matrix-ii/"
          },
          "similarQuestions": [
            {
              "questionName": "Spiral Matrix",
              "url": "https://leetcode.com/problems/spiral-matrix/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Diagonal Traverse",
          "description": "Traverse a matrix and return all its elements in a zig-zag \"diagonal order\".",
          "exampleTestCase": {
            "input": "mat = [[1,2,3],[4,5,6],[7,8,9]]",
            "output": "[1,2,4,7,5,3,6,8,9]"
          },
          "hints": [
            "Notice that all elements on the same diagonal share a common property: the sum of their indices (`row + col`) is constant.",
            "You can group the elements by their diagonal index (`row + col`). A hash map or an array of lists can be used for this.",
            "After grouping, iterate through the diagonals. For even-indexed diagonals, the elements should be added in reverse order of their row index. For odd-indexed diagonals, they are added in normal order.",
            "Alternatively, can you solve this with a simulation approach without extra space for grouping? Track the current position (`row`, `col`) and the current direction of movement (up-right or down-left). Handle the boundary conditions carefully to switch directions."
          ],
          "followUp": [
            "What if the traversal direction needed to be reversed (i.e., starting from the bottom-left)?",
            "How would you return the diagonals as a list of lists instead of a single flattened list?"
          ],
          "topicHints": [
            "Simulation",
            "Array Traversal",
            "Hashing",
            "Hash Map"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Diagonal Traverse (LeetCode)",
            "url": "https://leetcode.com/problems/diagonal-traverse/"
          },
          "similarQuestions": [
            {
              "questionName": "Zigzag (or diagonal) traversal of Matrix (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/zigzag-or-diagonal-traversal-of-matrix/"
            },
            {
              "questionName": "Spiral Matrix",
              "url": "https://leetcode.com/problems/spiral-matrix/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Advanced Topic"
        },
        {
          "name": "Game of Life",
          "description": "Implement Conway's Game of Life, computing the next state of a grid based on a set of rules.",
          "exampleTestCase": {
            "input": "board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]",
            "output": "[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]"
          },
          "hints": [
            "The main challenge is that all cells must be updated simultaneously. If you update the board in-place directly, your calculation for a cell will be based on the *new* state of its neighbors, not the *original* state.",
            "A straightforward solution is to use a copy of the board to store the next state. You would compute the next state for each cell based on the original board and store it in the copy. This uses O(m*n) space.",
            "To solve it in-place (O(1) space), we need to store two states in each cell: its original state and its next state.",
            "Use special integer values to represent state transitions. For example: `2` (live -> dead) and `-1` (dead -> live). When counting live neighbors, check the absolute value to get the original state. Finally, iterate through the board one last time to set the final states (`0` or `1`)."
          ],
          "followUp": [
            "What if the board is infinite? How would you represent the board and compute the next state?",
            "How would you optimize the computation if the board is very large but sparsely populated with live cells?"
          ],
          "topicHints": [
            "Simulation",
            "In-place Modification",
            "Matrix Manipulation",
            "Bit Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Game of Life (LeetCode)",
            "url": "https://leetcode.com/problems/game-of-life/"
          },
          "similarQuestions": [
            {
              "questionName": "Program for Conway's Game of Life (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/program-for-conways-game-of-life/"
            },
            {
              "questionName": "Set Matrix Zeroes",
              "url": "https://leetcode.com/problems/set-matrix-zeroes/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Advanced Topic"
        },
        {
          "name": "Valid Sudoku",
          "description": "Determine if a 9x9 Sudoku board is valid. Only the filled cells need to be validated, according to the three Sudoku rules.",
          "exampleTestCase": {
            "input": "board = [[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[ \".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]",
            "output": "true"
          },
          "hints": [
            "The three rules are: each row must contain the digits 1-9 without repetition, each column must contain the digits 1-9 without repetition, and each of the nine 3x3 sub-boxes must contain the digits 1-9 without repetition.",
            "You can solve this with a single pass through the board. Use three sets (or arrays of booleans) to keep track of the numbers seen in each row, each column, and each 3x3 sub-box.",
            "For a cell at `board[i][j]`, the `(i, j)` coordinates can be used to determine its sub-box index. The sub-box index can be calculated as `(i / 3) * 3 + (j / 3)`."
          ],
          "followUp": [
            "How would you extend this to a solver for a Sudoku puzzle, filling in the missing digits?"
          ],
          "topicHints": [
            "Matrix Manipulation",
            "Hashing",
            "Sets"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays",
            "Hash Table"
          ],
          "questionLink": {
            "questionName": "Valid Sudoku (LeetCode)",
            "url": "https://leetcode.com/problems/valid-sudoku/"
          },
          "similarQuestions": [],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Minesweeper",
          "description": "Click on a cell in a Minesweeper board. If it's a bomb, reveal it. If it's an empty cell, reveal all adjacent empty cells and their surrounding number cells. If it's a number cell, just reveal the number. You must handle all three cases correctly.",
          "exampleTestCase": {
            "input": "board = [['E','E','E','E','E'],['E','E','M','E','E'],['E','E','E','E','E'],['E','E','E','E','E']], click = [3,0]",
            "output": "[['B','1','E','1','B'],['1','2','B','2','1'],['1','2','B','2','1'],['1','1','1','0','0']]"
          },
          "hints": [
            "This problem can be solved with a recursive Depth-First Search (DFS) or an iterative Breadth-First Search (BFS) starting from the clicked cell.",
            "You need to handle three distinct cases for the clicked cell: a mine ('M'), a numbered cell (not a mine, but with adjacent mines), and an empty cell ('E').",
            "If the clicked cell is a mine, change it to 'X' and stop. If it's a number cell, calculate and reveal the number of adjacent mines and stop.",
            "If it's an empty cell, change it to 'B' (or a number, if it has adjacent mines) and then recursively or iteratively explore all its 8 neighbors. If a neighbor is also an empty cell, continue the traversal from there. If it's a number cell, just reveal it and stop the traversal in that direction."
          ],
          "followUp": [
            "How would you handle the game logic for a full Minesweeper game, including placing the mines and marking flags?",
            "Can you optimize the traversal to avoid redundant checks?"
          ],
          "topicHints": [
            "Simulation",
            "Graph Traversal",
            "BFS",
            "DFS",
            "Grid Traversal"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Graph Theory",
            "Simulation"
          ],
          "questionLink": {
            "questionName": "Minesweeper (LeetCode)",
            "url": "https://leetcode.com/problems/minesweeper/"
          },
          "similarQuestions": [],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        }
      ]
    },
    {
      "name": "In-Place Modifications",
      "problems": [
        {
          "name": "Rotate Image",
          "description": "Rotate an n x n matrix by 90 degrees clockwise in-place.",
          "exampleTestCase": {
            "input": "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
            "output": "[[7,4,1],[8,5,2],[9,6,3]]"
          },
          "hints": [
            "A 90-degree clockwise rotation is equivalent to two separate operations.",
            "First, transpose the matrix. A transpose operation swaps `matrix[i][j]` with `matrix[j][i]`.",
            "After transposing, what do you need to do to each row to get the final rotated result?",
            "Reverse each row of the transposed matrix. This will complete the 90-degree clockwise rotation."
          ],
          "followUp": [
            "How would you rotate the matrix by 90 degrees *counter-clockwise* in-place?",
            "How would you rotate the matrix by 180 degrees in-place?"
          ],
          "topicHints": [
            "In-place Modification",
            "Matrix Manipulation",
            "Transpose & Reverse",
            "Reversal"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays",
            "Math"
          ],
          "questionLink": {
            "questionName": "Rotate Image (LeetCode)",
            "url": "https://leetcode.com/problems/rotate-image/"
          },
          "similarQuestions": [
            {
              "questionName": "Inplace rotate square matrix by 90 degrees (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/inplace-rotate-square-matrix-by-90-degrees/"
            },
            {
              "questionName": "Rotate Array",
              "url": "https://leetcode.com/problems/rotate-array/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Set Matrix Zeroes",
          "description": "If any element in a matrix is 0, set its entire row and column to 0 in-place.",
          "exampleTestCase": {
            "input": "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
            "output": "[[1,0,1],[0,0,0],[1,0,1]]"
          },
          "hints": [
            "A naive approach using O(m+n) space creates two boolean arrays to mark which rows and columns to zero out.",
            "The challenge is to achieve O(1) extra space. This means we must use the input matrix itself to store the marking information.",
            "We can use the first row and first column as our marker arrays.",
            "Iterate through the matrix (starting from `i=1, j=1`). If `matrix[i][j] == 0`, set `matrix[i][0] = 0` and `matrix[0][j] = 0`. Use two separate boolean flags to track if the first row and first column themselves originally contained a zero. After the initial marking pass, use the information in the first row/column to zero out the rest of the matrix, and finally use the boolean flags to handle the first row/column."
          ],
          "followUp": [
            "What if you were asked to set the entire diagonal to zero if an element on that diagonal is zero?",
            "How would this problem change if the matrix could only contain positive integers, except for the zeroes? Could you simplify the O(1) space solution?"
          ],
          "topicHints": [
            "In-place Modification",
            "Sentinel Rows/Columns",
            "Hashing",
            "Matrix Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Set Matrix Zeroes (LeetCode)",
            "url": "https://leetcode.com/problems/set-matrix-zeroes/"
          },
          "similarQuestions": [
            {
              "questionName": "A Boolean Matrix Question (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/a-boolean-matrix-question/"
            },
            {
              "questionName": "Game of Life",
              "url": "https://leetcode.com/problems/game-of-life/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Flood Fill",
          "description": "Perform a flood fill on an image, changing the color of a connected component starting from a given pixel.",
          "exampleTestCase": {
            "input": "image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, newColor = 2",
            "output": "[[2,2,2],[2,2,0],[2,0,1]]"
          },
          "hints": [
            "This is a classic graph traversal problem on an implicit graph where cells are nodes and adjacent cells with the same color are connected by edges.",
            "You can use either Depth-First Search (DFS) or Breadth-First Search (BFS) to solve this.",
            "Start the traversal from the given pixel (`sr`, `sc`). You'll need to know its original color to identify the connected component. Don't proceed if the new color is the same as the original color.",
            "In your traversal function (recursive for DFS, iterative with a queue for BFS), change the color of the current cell. Then, explore its four neighbors (up, down, left, right). Only proceed with a neighbor if it's within the grid boundaries and has the same original color as the starting pixel."
          ],
          "followUp": [
            "What are the trade-offs between using BFS and DFS for this problem in terms of space complexity?",
            "What if diagonal connections were also considered part of the connected component?"
          ],
          "topicHints": [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Recursion",
            "Stack",
            "Deque"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Graph Theory",
            "Recursion"
          ],
          "questionLink": {
            "questionName": "Flood Fill (LeetCode)",
            "url": "https://leetcode.com/problems/flood-fill/"
          },
          "similarQuestions": [
            {
              "questionName": "Flood fill Algorithm (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/flood-fill-algorithm-implement-fill-paint/"
            },
            {
              "questionName": "Number of Islands",
              "url": "https://leetcode.com/problems/number-of-islands/"
            },
            {
              "questionName": "01 Matrix",
              "url": "https://leetcode.com/problems/01-matrix/"
            }
          ],
          "difficultyLevel": "Easy",
          "prepPriority": "Core Concept"
        },
        {
          "name": "Toeplitz Matrix",
          "description": "Determine if a matrix is a Toeplitz matrix. A matrix is Toeplitz if every diagonal from top-left to bottom-right has the same elements.",
          "exampleTestCase": {
            "input": "matrix = [[1,2,3,4],[5,1,2,3],[9,5,1,2]]",
            "output": "true"
          },
          "hints": [
            "You can check if a matrix is Toeplitz by comparing each element with its top-left neighbor.",
            "Iterate through the matrix starting from `(1, 1)`. For each element at `matrix[i][j]`, check if it's equal to `matrix[i-1][j-1]`."
          ],
          "followUp": [
            "Can you solve this with a single loop?"
          ],
          "topicHints": [
            "Matrix Manipulation",
            "Conditional Logic"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays"
          ],
          "questionLink": {
            "questionName": "Toeplitz Matrix (LeetCode)",
            "url": "https://leetcode.com/problems/toeplitz-matrix/"
          },
          "similarQuestions": [],
          "difficultyLevel": "Easy",
          "prepPriority": "Core Concept"
        }
      ]
    },
    {
      "name": "Searching and Pathfinding",
      "problems": [
        {
          "name": "Search a 2D Matrix",
          "description": "Efficiently search for a target value in a matrix where rows are sorted and each row's start is greater than the previous row's end.",
          "exampleTestCase": {
            "input": "matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3",
            "output": "true"
          },
          "hints": [
            "The properties of this matrix (sorted rows, and rows sorted relative to each other) allow for a very efficient search.",
            "The entire matrix can be treated as a single, large, sorted 1D array of size `m * n`.",
            "You can apply binary search directly on this \"virtual\" 1D array. Given an index `mid` in the range `[0, m*n - 1]`, how do you map it back to `(row, col)` coordinates in the matrix?",
            "The mapping is `row = mid / n` and `col = mid % n` (where `n` is the number of columns). Use this to perform a standard binary search."
          ],
          "followUp": [
            "Can you solve this with a two-step binary search? First, search for the correct row, then search within that row. What is the time complexity?"
          ],
          "topicHints": [
            "Binary Search",
            "Matrix Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays",
            "Searching"
          ],
          "questionLink": {
            "questionName": "Search a 2D Matrix (LeetCode)",
            "url": "https://leetcode.com/problems/search-a-2d-matrix/"
          },
          "similarQuestions": [
            {
              "questionName": "Search in a row wise and column wise sorted matrix (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/search-in-row-wise-and-column-wise-sorted-matrix/"
            },
            {
              "questionName": "Search a 2D Matrix II",
              "url": "https://leetcode.com/problems/search-a-2d-matrix-ii/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Core Concept"
        },
        {
          "name": "Search a 2D Matrix II",
          "description": "Search for a target value in a matrix where both rows and columns are sorted in ascending order.",
          "exampleTestCase": {
            "input": "matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5",
            "output": "true"
          },
          "hints": [
            "This matrix has a different property than the previous one. A standard binary search on the \"flattened\" array won't work.",
            "Think about how you can eliminate a row or a column in each step.",
            "Start your search from a \"special\" corner. The top-left and bottom-right corners are not ideal because moving from them doesn't always allow you to eliminate a row or column.",
            "Start at the top-right corner (or bottom-left). Let the current element be `x`. If `target == x`, you're done. If `target < x`, the target cannot be in the current column (since the column is sorted), so you can eliminate it and move left. If `target > x`, the target cannot be in the current row, so you can eliminate it and move down."
          ],
          "followUp": [
            "Can you prove the time complexity of this search-space reduction algorithm?",
            "Why does starting at the top-left or bottom-right corner not work for this search-space reduction strategy?"
          ],
          "topicHints": [
            "Search Space Reduction",
            "Matrix Manipulation"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Arrays",
            "Searching",
            "Divide and Conquer"
          ],
          "questionLink": {
            "questionName": "Search a 2D Matrix II (LeetCode)",
            "url": "https://leetcode.com/problems/search-a-2d-matrix-ii/"
          },
          "similarQuestions": [
            {
              "questionName": "Search in a row wise and column wise sorted matrix (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/search-in-row-wise-and-column-wise-sorted-matrix/"
            },
            {
              "questionName": "Search a 2D Matrix",
              "url": "https://leetcode.com/problems/search-a-2d-matrix/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Number of Islands",
          "description": "Count the number of islands in a 2D grid, where an island is a group of connected '1's.",
          "exampleTestCase": {
            "input": "grid = [[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]",
            "output": "1"
          },
          "hints": [
            "The goal is to count distinct connected components of '1's.",
            "Iterate through every cell of the grid. If you find a cell containing a '1', you've found the start of a potential new island.",
            "Once you find a '1', increment your island count. Then, start a graph traversal (like DFS or BFS) from that cell to find all other '1's connected to it.",
            "During the traversal, \"sink\" the island by changing the '1's to '0's (or another visited marker). This ensures that you don't recount parts of the same island later. When the traversal is complete, continue your initial iteration through the grid to find the next island."
          ],
          "followUp": [
            "How would you solve this problem if diagonal connections also counted as part of an island?",
            "What is the maximum perimeter of a single island?",
            "This problem can also be solved with a Union-Find data structure. How would that approach work? What are its time/space complexity trade-offs compared to DFS/BFS?"
          ],
          "topicHints": [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Union-Find",
            "Recursion",
            "Stack",
            "Deque"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Graph Theory",
            "Recursion"
          ],
          "questionLink": {
            "questionName": "Number of Islands (LeetCode)",
            "url": "https://leetcode.com/problems/number-of-islands/"
          },
          "similarQuestions": [
            {
              "questionName": "Find the number of islands (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/find-the-number-of-islands/"
            },
            {
              "questionName": "Max Area of Island",
              "url": "https://leetcode.com/problems/max-area-of-island/"
            },
            {
              "questionName": "Flood Fill",
              "url": "https://leetcode.com/problems/flood-fill/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "Max Area of Island",
          "description": "Given a 2D grid, find the maximum area of an island, where an island is a group of connected '1's.",
          "exampleTestCase": {
            "input": "grid = [[0,0,1,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,1,1,0,1,0,0,0,0,0,0,0,0],[0,1,0,0,1,1,0,0,1,0,1,0,0],[0,1,0,0,1,1,0,0,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,0]]",
            "output": "6"
          },
          "hints": [
            "This problem is an extension of 'Number of Islands'. You still need to iterate through the grid and perform a traversal (DFS or BFS) whenever you find a '1'.",
            "During the traversal of each island, instead of just counting the island, you need to count the number of cells that belong to the current island.",
            "Use a global variable to keep track of the maximum area found so far. In each traversal, count the size of the current island and update the maximum area if it's larger."
          ],
          "followUp": [
            "What if you were asked to find the perimeter of the island with the maximum area?"
          ],
          "topicHints": [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Recursion"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Graph Theory",
            "Recursion"
          ],
          "questionLink": {
            "questionName": "Max Area of Island (LeetCode)",
            "url": "https://leetcode.com/problems/max-area-of-island/"
          },
          "similarQuestions": [
            {
              "questionName": "Number of Islands",
              "url": "https://leetcode.com/problems/number-of-islands/"
            },
            {
              "questionName": "Perimeter of Island",
              "url": "https://leetcode.com/problems/island-perimeter/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        },
        {
          "name": "01 Matrix",
          "description": "Given a matrix of 0s and 1s, find the distance of the nearest 0 for each cell.",
          "exampleTestCase": {
            "input": "mat = [[0,0,0],[0,1,0],[0,0,0]]",
            "output": "[[0,0,0],[0,1,0],[0,0,0]]"
          },
          "hints": [
            "This problem is a classic application of Breadth-First Search (BFS). BFS is well-suited for shortest path problems on unweighted graphs.",
            "A naive approach would be to run a BFS from every '1' to find the nearest '0'. This is very inefficient.",
            "A more efficient solution uses a multi-source BFS. Start by adding all the '0' cells to your queue. These are your starting points, and their distance is 0. Then, perform a single BFS to find the distance for all the '1's. When a cell is visited, its distance is one more than its parent in the BFS."
          ],
          "followUp": [
            "How would you solve this if you were not allowed to use extra space for the queue and had to modify the matrix in-place?"
          ],
          "topicHints": [
            "Graph Traversal",
            "BFS",
            "Multi-Source BFS"
          ],
          "tags": [
            "2D Arrays / Matrices",
            "Graph Theory",
            "BFS"
          ],
          "questionLink": {
            "questionName": "01 Matrix (LeetCode)",
            "url": "https://leetcode.com/problems/01-matrix/"
          },
          "similarQuestions": [
            {
              "questionName": "Dijkstra's Shortest Path Algorithm (GeeksforGeeks)",
              "url": "https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/"
            }
          ],
          "difficultyLevel": "Medium",
          "prepPriority": "Common Pattern"
        }
      ]
    },
  ]
}
