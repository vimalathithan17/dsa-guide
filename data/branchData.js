export const branchData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Branch and Bound",
  description: "An optimization technique for finding optimal solutions.",
  tips: [
    "Often used for NP-hard problems like the Traveling Salesman Problem.",
    "It's a systematic search that prunes unpromising branches.",
  ],
  problems: [],
  subcategories: [
    {
      name: "FIFO Branch and Bound",
      problems: [
        {
          name: "15-Puzzle Problem",
          description:
            "Given an initial configuration of a 4x4 sliding tile puzzle, find the shortest sequence of moves to reach the goal state (tiles 1-15 in order, with the blank space in the bottom right).",
          exampleTestCase: {
            input:
              "[[1, 2, 3, 4], [5, 6, 0, 8], [9, 10, 7, 11], [13, 14, 15, 12]]",
            output: "The minimum number of moves required is 6.",
          },
          hints: [
            "Think of the puzzle board's state as a node in a graph. An edge exists between two nodes if you can get from one state to the other with a single move. The problem is now to find the shortest path in this graph.",
            "A simple Breadth-First Search (BFS) would find the shortest path in terms of moves, but the number of states is huge (16! / 2). A simple BFS will be too slow. You need a way to guide the search toward the goal.",
            "This calls for an informed search algorithm like A*. A* uses a priority queue and sorts states by a cost function `f(n) = g(n) + h(n)`, where `g(n)` is the number of moves made so far and `h(n)` is a heuristic estimating the moves remaining.",
            "A great heuristic for this puzzle is the 'Manhattan distance': for each tile, sum its horizontal and vertical distance from its correct final position. This heuristic never overestimates the true cost, which is a crucial property for A* to guarantee the shortest path.",
          ],
          followUp: [
            "How would you prove that a given initial configuration of the 15-puzzle is unsolvable without trying to find a solution? (Hint: It involves the 'inversion count' and the row of the blank tile).",
            "What is an 'admissible' heuristic, and why is it important for A* to find the optimal solution? Is the Manhattan distance admissible?",
          ],
          topicHints: [
            "A* Search Algorithm",
            "BFS",
            "Graph Traversal",
            "Priority Queue",
            "Shortest Path",
          ],
          tags: [
            "Graph Theory",
            "Searching",
            "Heaps",
            "2D Arrays / Matrices",
            "Branch and Bound",
          ],
          questionLink: {
            questionName: "Sliding Puzzle (2x3 version)",
            url: "https://leetcode.com/problems/sliding-puzzle/",
          },
          similarQuestions: [
            {
              questionName:
                "Shortest Path in a Grid with Obstacles Elimination",
              url: "https://leetcode.com/problems/shortest-path-in-a-grid-with-obstacles-elimination/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Job Sequencing with Deadlines",
          description:
            "You have a set of jobs, each with a deadline and a profit. Find a sequence of jobs that can be completed within their deadlines to maximize the total profit. Each job takes one unit of time.",
          exampleTestCase: {
            input:
              "Jobs (ID, Deadline, Profit): [(a, 2, 100), (b, 1, 19), (c, 2, 27), (d, 1, 25), (e, 3, 15)]",
            output: "Max Profit: 142, Optimal Sequence: c, a, e",
          },
          hints: [
            "To maximize profit, it makes sense to consider the most profitable jobs first. What happens if you sort all jobs by their profit?",
            "After sorting jobs in descending order of profit, iterate through them. For each job, you should try to schedule it as late as possible to leave earlier time slots open for other jobs that might have tighter deadlines.",
            "For a job with deadline `d`, try to place it in the time slot `d`. If that's taken, try `d-1`, and so on, down to slot `1`.",
            "This process of finding the latest available slot can be slow. You can optimize it using a Disjoint Set Union (DSU) data structure. Each slot can be a set, and you can merge adjacent slots as they get filled, allowing you to quickly find the next available 'parent' slot.",
          ],
          followUp: [
            "How would the problem and solution change if each job had a variable duration instead of a single unit of time?",
            "Can you solve this using a priority queue instead of DSU? If so, what would you sort by initially, and what would you store in the queue?",
          ],
          topicHints: [
            "Greedy",
            "Sorting",
            "Union-Find",
            "Priority Queue",
            "Job Sequencing",
          ],
          tags: ["Greedy", "Sorting", "Heaps"],
          questionLink: {
            questionName: "Job Sequencing Problem",
            url: "https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1",
          },
          similarQuestions: [
            {
              questionName: "Maximum Profit in Job Scheduling",
              url: "https://leetcode.com/problems/maximum-profit-in-job-scheduling/",
            },
            {
              questionName: "Schedule",
              url: "https://codeforces.com/problemset/problem/301/C",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Graph Coloring",
          description:
            "Given an undirected graph and a number of colors `m`, find a valid coloring of the graph's vertices such that no two adjacent vertices share the same color.",
          exampleTestCase: {
            input:
              "Graph: 4 vertices, Edges (0,1), (0,2), (0,3), (1,2), (2,3), m = 3",
            output: "true. A valid coloring exists.",
          },
          hints: [
            "This is a classic constraint satisfaction problem. You need to try assigning colors to vertices one by one and check if each assignment is valid with respect to its neighbors.",
            "A recursive approach is a natural fit. Define a function, say `can_color(vertex_index)`. The base case is when you have successfully colored all vertices (`vertex_index == N`), in which case you return `true`.",
            "Inside the function, loop through all `m` possible colors for the `vertex_index`. For each color, you must first check if it's 'safe' to use.",
            "A color is safe for a vertex if none of its already-colored neighbors have that same color. If the color is safe, assign it and recursively call `can_color(vertex_index + 1)`. If that call returns `true`, you've found a solution. If not, you must 'backtrack' by removing the color assignment and trying the next color for the current vertex.",
          ],
          followUp: [
            "How can you use a graph coloring algorithm to solve a real-world problem like scheduling final exams for university courses to avoid conflicts?",
            "What is the 'chromatic number' of a graph? How does this decision problem (`m`-coloring) relate to the optimization problem of finding the chromatic number?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Graph Coloring",
            "Constraint Satisfaction",
          ],
          tags: ["Graph Theory", "Backtracking", "Recursion"],
          questionLink: {
            questionName: "M-Coloring Problem",
            url: "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1",
          },
          similarQuestions: [
            {
              questionName: "Is Graph Bipartite?",
              url: "https://leetcode.com/problems/is-graph-bipartite/",
            },
            {
              questionName: "Flower Planting With No Adjacent",
              url: "https://leetcode.com/problems/flower-planting-with-no-adjacent/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "LIFO Branch and Bound",
      problems: [
        {
          name: "N-Queens Problem",
          description:
            "Place N queens on an N×N chessboard such that no two queens threaten each other. Find all distinct solutions.",
          exampleTestCase: {
            input: "n = 4",
            output: "Two distinct solutions exist.",
          },
          hints: [
            "The core idea is to place queens one by one, ensuring no two queens can attack each other. A good strategy is to place one queen in each row.",
            "Use a recursive function that tries to place a queen in the current `row`. Inside this function, iterate through all `columns` of that row.",
            "For each `(row, column)` pair, you need an efficient way to check if placing a queen there is 'safe'. A queen attacks its entire row, column, and both diagonals. Since you are placing one queen per row, you only need to check the column and diagonals.",
            "If a position is safe, place the queen and recurse for the next row (`row + 1`). After the recursive call returns, you must 'backtrack' by removing the queen from that position to allow exploration of other possibilities in the current row. To optimize the 'safe' check, use boolean arrays or hash sets to track which columns and diagonals are under attack.",
          ],
          followUp: [
            "Instead of finding all solutions, how would you modify the algorithm to find only the total number of solutions?",
            "How can you optimize the 'is safe' check? Instead of scanning the board each time, could you use arrays or hash sets to keep track of attacked columns and diagonals? (Hint: for a diagonal y-x is constant, for an anti-diagonal y+x is constant).",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Constraint Satisfaction",
            "N-Queens",
          ],
          tags: ["Backtracking", "Recursion"],
          questionLink: {
            questionName: "N-Queens",
            url: "https://leetcode.com/problems/n-queens/",
          },
          similarQuestions: [
            {
              questionName: "N-Queens II",
              url: "https://leetcode.com/problems/n-queens-ii/",
            },
            {
              questionName: "Sudoku Solver",
              url: "https://leetcode.com/problems/sudoku-solver/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Subset Sum Problem",
          description:
            "Given a set of non-negative integers and a target sum, determine if there exists a subset of the given set whose elements sum up to the target value.",
          exampleTestCase: {
            input: "set = {3, 34, 4, 12, 5, 2}, target = 9",
            output: "true (The subset is {4, 5})",
          },
          hints: [
            "For each number in the set, you have two choices: either include it in your subset or don't include it.",
            "This binary choice structure suggests a recursive solution. Create a function like `can_find_sum(index, current_sum)`.",
            "The base cases are important: if `current_sum` equals the `target`, you've found a solution, so return `true`. If `index` goes out of bounds or `current_sum` exceeds the `target` (for non-negative numbers), this path has failed, so return `false`.",
            "The recursive step is the combination of the two choices: return `can_find_sum(index + 1, current_sum + set[index])` OR `can_find_sum(index + 1, current_sum)`. This has overlapping subproblems and can be optimized with memoization or a bottom-up DP table.",
          ],
          followUp: [
            "How would you modify the solution to handle negative numbers in the input set?",
            "What are the time and space complexities of the recursive vs. the dynamic programming solution? When is one approach better than the other?",
          ],
          topicHints: [
            "Backtracking",
            "Recursion",
            "Dynamic Programming",
            "Subset Sum",
            "Memoization",
            "Tabulation",
          ],
          tags: ["Dynamic Programming", "Backtracking", "Recursion", "Arrays"],
          questionLink: {
            questionName: "Subset Sum Problem",
            url: "https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1",
          },
          similarQuestions: [
            {
              questionName: "Partition Equal Subset Sum",
              url: "https://leetcode.com/problems/partition-equal-subset-sum/",
            },
            {
              questionName: "Combination Sum",
              url: "https://leetcode.com/problems/combination-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Tiling Problem",
          description:
            "Determine if a grid of a given size can be completely tiled using a set of provided tiles without any overlaps. A famous variant is tiling a 2ⁿ × 2ⁿ grid with one square missing using L-shaped trominoes.",
          exampleTestCase: {
            input:
              "A 2ⁿ × 2ⁿ grid with one square missing. Tiles are L-shaped trominoes (3 squares).",
            output: "true. It is always possible to tile such a grid.",
          },
          hints: [
            "This problem has an elegant recursive structure. The base case is a 2x2 grid with one square missing, which can be perfectly tiled by a single L-tromino.",
            "For a larger `2ⁿ × 2ⁿ` grid, apply a 'Divide and Conquer' strategy. Divide the grid into four smaller `2ⁿ⁻¹ × 2ⁿ⁻¹` sub-grids.",
            "The single missing square will be in exactly one of these four sub-grids. The other three sub-grids are complete.",
            "To create a 'missing square' in the three complete sub-grids, place one L-tromino at the very center of the main grid, such that it covers one corner from each of those three sub-grids. Now you have recursively reduced the problem to four smaller, independent tiling problems.",
          ],
          followUp: [
            "Can a standard 8x8 chessboard be tiled by 1x2 dominoes if two opposite corner squares (e.g., a1 and h8) are removed? Explain your reasoning.",
            "Explain the coloring argument used to prove the 8x8 case is impossible. Can this argument be generalized to other board and tile shapes?",
          ],
          topicHints: [
            "Divide and Conquer",
            "Recursion",
            "Backtracking",
            "Tiling",
          ],
          tags: ["Divide and Conquer", "Recursion", "Backtracking"],
          questionLink: {
            questionName: "Tromino Tiling Problem",
            url: "https://www.geeksforgeeks.org/tromino-tiling-problem/",
          },
          similarQuestions: [
            {
              questionName: "Domino and Tromino Tiling",
              url: "https://leetcode.com/problems/domino-and-tromino-tiling/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Least Cost Branch and Bound",
      problems: [
        {
          name: "0/1 Knapsack Problem",
          description:
            "You have a knapsack with a maximum weight capacity and a set of items, each with a weight and a value. You can either take an item or leave it. Choose a subset of items to place in the knapsack to maximize the total value without exceeding the weight capacity.",
          exampleTestCase: {
            input:
              "Values: {60, 100, 120}, Weights: {10, 20, 30}, Capacity W = 50",
            output: "220",
          },
          hints: [
            "For each item, you have two choices: take it or leave it. This binary choice structure suggests a recursive approach.",
            "Define a recursive function `knapsack(index, capacity_left)`. The goal is to maximize the value returned by this function. The base case is when `index` is out of bounds or `capacity_left` is 0.",
            "For item at `index`, the recursive step involves two cases:\na) Don't take the item: The value is `knapsack(index + 1, capacity_left)`.\nb) Take the item (only if `weight[index] <= capacity_left`): The value is `value[index] + knapsack(index + 1, capacity_left - weight[index])`.\nReturn the maximum of these two outcomes.",
            "The naive recursive solution has many overlapping subproblems (e.g., you might calculate `knapsack(5, 20)` multiple times). This can be heavily optimized using memoization (top-down DP) or by building a 2D DP table (bottom-up DP). The state of the DP table would be `dp[item_index][current_capacity]`.",
          ],
          followUp: [
            "Explain the difference in approach between the 0/1 Knapsack (which is NP-Hard) and the Fractional Knapsack (which can be solved with a greedy algorithm).",
            "What if the items were unbounded (you could take multiple copies of the same item)? How would the DP state and transition change?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Recursion",
            "Memoization",
            "Knapsack",
            "Tabulation",
          ],
          tags: ["Dynamic Programming", "Recursion", "Arrays"],
          questionLink: {
            questionName: "0-1 Knapsack Problem",
            url: "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem/0",
          },
          similarQuestions: [
            {
              questionName: "Target Sum",
              url: "https://leetcode.com/problems/target-sum/",
            },
            {
              questionName: "Coin Change",
              url: "https://leetcode.com/problems/coin-change/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Traveling Salesman Problem (TSP)",
          description:
            "Given the distances between each pair of cities, find the shortest possible route that visits each city exactly once and returns to the starting city.",
          exampleTestCase: {
            input:
              "Distance matrix for 4 cities: [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]",
            output: "Minimum cost is 80. Path: 0 → 1 → 3 → 2 → 0.",
          },
          hints: [
            "A brute-force solution is to try every possible permutation of cities, which is `(n-1)!`. This is far too slow for `n > 10`.",
            "We can do better with Dynamic Programming. The state of our DP needs to capture not just the current city, but also *which cities have already been visited*.",
            "A bitmask is a perfect way to represent a set of visited cities. Let `dp[mask][i]` be the minimum cost to visit the set of cities represented by the `mask`, ending at city `i`.",
            "The transition would be: `dp[mask | (1 << j)][j] = min(dp[mask | (1 << j)][j], dp[mask][i] + dist[i][j])` for all cities `j` not in the current `mask`. The base case is `dp[1][0] = 0` (starting at city 0, with only city 0 visited). The final answer is found by checking `dp[(1<<n)-1][i] + dist[i][0]` for all `i`.",
          ],
          followUp: [
            "TSP is NP-Hard. Explain what this means and describe a situation where an approximation algorithm (like the Nearest Neighbor heuristic) would be more practical than finding the optimal solution.",
            "What is the time complexity of the bitmask DP solution? Why is it still not considered a 'polynomial time' solution?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Bitmask",
            "Bitmask DP",
            "Traveling Salesman Problem (TSP)",
          ],
          tags: [
            "Dynamic Programming",
            "Graph Theory",
            "Bit Manipulation",
            "Branch and Bound",
          ],
          questionLink: {
            questionName: "Traveling Salesman Problem using Branch and Bound",
            url: "https://www.geeksforgeeks.org/traveling-salesman-problem-using-branch-and-bound/",
          },
          similarQuestions: [
            {
              questionName: "Shortest Path Visiting All Nodes",
              url: "https://leetcode.com/problems/shortest-path-visiting-all-nodes/",
            },
            {
              questionName: "Find the Shortest Superstring",
              url: "https://leetcode.com/problems/find-the-shortest-superstring/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Job Assignment Problem",
          description:
            "Given N workers and N jobs, and a cost matrix where Cᵢⱼ is the cost of assigning worker i to job j, find an assignment of jobs to workers (one-to-one) that results in the minimum total cost.",
          exampleTestCase: {
            input:
              "Cost matrix: [[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]",
            output: "Minimum cost is 13.",
          },
          hints: [
            "This problem asks for a minimum cost perfect matching in a bipartite graph. You can think of workers as one set of nodes and jobs as the other.",
            "Like TSP, you can use a bitmask DP approach. Let `dp[mask]` be the minimum cost to assign jobs to the first `k` workers, where `k` is the number of set bits in the `mask`, and the `mask` itself represents the set of assigned jobs.",
            "Let `k` be the number of set bits in `mask`. This means `k` workers have been assigned `k` jobs. The state transition involves assigning a job to the `(k+1)`-th worker.",
            "The transition is: `dp[mask | (1 << j)] = min(dp[mask | (1 << j)], dp[mask] + cost[k][j])`, where you iterate over all jobs `j` that are not yet in the `mask`. The base case is `dp[0] = 0`. The final answer is `dp[(1<<n) - 1]`.",
          ],
          followUp: [
            "How would you handle a scenario where there are more jobs than workers, or more workers than jobs?",
            "This problem can be solved with min-cost max-flow algorithms. Briefly explain the high-level idea of how you would model this.",
          ],
          topicHints: [
            "Hungarian Algorithm",
            "Bipartite Matching",
            "Bitmask DP",
            "Job Assignment",
          ],
          tags: [
            "Dynamic Programming",
            "Graph Theory",
            "Bit Manipulation",
            "Branch and Bound",
          ],
          questionLink: {
            questionName: "Job Assignment Problem using Branch and Bound",
            url: "https://www.geeksforgeeks.org/job-assignment-problem-using-branch-and-bound/",
          },
          similarQuestions: [
            {
              questionName: "Campus Bikes II",
              url: "https://leetcode.com/problems/campus-bikes-ii/",
            },
            {
              questionName: "Assignment to Classes",
              url: "https://codeforces.com/problemset/problem/1033/C",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
