export const graphData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Graphs",
  description: "Data structures representing networks of nodes and edges.",
  tips: [
    "Know how to represent a graph (adjacency list vs. matrix).",
    "Master BFS for shortest path in unweighted graphs and DFS for traversal and cycle detection.",
  ],
  problems: [],
  subcategories: [
    {
      name: "Foundational Concepts & Representations",
      problems: [
        {
          name: "Graph Representations",
          description:
            "Understand and implement the four fundamental ways to store graph data (adjacency lists, adjacency matrices, edge lists, and incidence matrices).",
          exampleTestCase: {
            input: "A graph with 3 vertices (0, 1, 2) and edges (0,1), (0,2).",
            output:
              "Adjacency List: {0: [1, 2], 1: [0], 2: [0]}, Adjacency Matrix: [[0, 1, 1], [1, 0, 0], [1, 0, 0]]",
          },
          hints: [
            "For an adjacency list, think of using a hash map where keys are vertices and values are lists of neighbors.",
            "For an adjacency matrix, a 2D array is the natural choice. `matrix[i][j] = 1` if an edge exists between `i` and `j`.",
            "Consider the trade-offs: Adjacency lists are space-efficient for sparse graphs, while matrices offer O(1) edge lookup.",
          ],
          followUp: [
            "Discuss the time and space complexity for adding an edge, checking if an edge exists, and getting all neighbors of a vertex for both Adjacency Lists and Adjacency Matrices.",
            "When would an Edge List be a more convenient input format than an Adjacency List or Matrix?",
          ],
          topicHints: [
            "Graph Representations",
            "Adjacency Lists",
            "Adjacency Matrices",
            "Edge Lists",
            "Incidence Matrices",
          ],
          tags: ["Design", "Implementation"],
          questionLink: {
            questionName: "Graph and its Representations",
            url: "https://www.geeksforgeeks.org/graph-and-its-representations/",
          },
          similarQuestions: [],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Breadth-First Search (BFS)",
          description:
            "Implement BFS for graph traversal and finding the shortest path in unweighted graphs.",
          exampleTestCase: {
            input: "graph = {0:[1,2], 1:[2], 2:[0,3], 3:[3]}, source = 2",
            output: "[2, 0, 3, 1]",
          },
          hints: [
            "BFS explores level by level. A queue is the perfect data structure for this.",
            "Start by adding the source node to the queue. You'll also need a way to track visited nodes to avoid cycles, like a hash set or a boolean array.",
            "In a loop, dequeue a node, process it, and then enqueue all of its unvisited neighbors.",
          ],
          followUp: [
            "Explain why BFS is guaranteed to find the shortest path (in terms of number of edges) in an unweighted graph.",
            "How can you use BFS to find the level of every node in a tree from the root?",
          ],
          topicHints: [
            "Graph Traversal",
            "BFS",
            "Queue",
            "Level Order Traversal",
          ],
          tags: ["Graph Theory", "Implementation"],
          questionLink: {
            questionName: "BFS of graph",
            url: "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
          },
          similarQuestions: [
            {
              questionName: "Word Ladder",
              url: "https://leetcode.com/problems/word-ladder/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Depth-First Search (DFS)",
          description:
            "Implement both recursive and iterative DFS for graph traversal.",
          exampleTestCase: {
            input: "graph = {0:[1,2], 1:[2], 2:[0,3], 3:[3]}, source = 2",
            output: "[2, 0, 1, 3] (one possibility)",
          },
          hints: [
            "DFS explores as far as possible down one branch before backtracking. This can be implemented elegantly with recursion.",
            "For an iterative approach, use a stack. The logic is similar to BFS, but the LIFO nature of a stack changes the traversal order.",
            "Remember to keep track of visited nodes to prevent getting stuck in infinite loops in graphs with cycles.",
          ],
          followUp: [
            "Compare the memory usage of recursive DFS (implicit call stack) versus iterative DFS (explicit stack).",
            "In what scenarios might DFS be preferred over BFS, and vice-versa?",
          ],
          topicHints: [
            "Graph Traversal",
            "DFS",
            "Stack",
            "Recursion",
            "Backtracking",
          ],
          tags: [
            "Graph Theory",
            "Recursion",
            "Stacks & Queues",
            "Implementation",
          ],
          questionLink: {
            questionName: "DFS of Graph",
            url: "https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
          },
          similarQuestions: [
            {
              questionName: "Number of Provinces",
              url: "https://leetcode.com/problems/number-of-provinces/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Basic Traversal & Connectivity Problems",
      problems: [
        {
          name: "Number of Islands",
          description:
            "Count the number of islands in a 2D grid of '1's (land) and '0's (water). 🏝️",
          exampleTestCase: {
            input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]',
            output: "2",
          },
          hints: [
            "Think of the grid as a graph. The '1's are nodes. An edge exists between two nodes if they are adjacent (horizontally or vertically).",
            "Iterate through each cell of the grid. If you find a '1' that you haven't visited yet, you've found a new island. Increment your island count.",
            "Once you find the start of a new island, use a traversal algorithm (like BFS or DFS) to find all connected '1's belonging to that same island. Mark them as visited so you don't count them again.",
          ],
          followUp: [
            "How would you modify your approach to find the perimeter of the largest island?",
            "What if the grid were 3D? How would your traversal logic change?",
          ],
          topicHints: [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Matrix Manipulation",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices", "Searching"],
          questionLink: {
            questionName: "Number of Islands",
            url: "https://leetcode.com/problems/number-of-islands/",
          },
          similarQuestions: [
            {
              questionName: "Max Area of Island",
              url: "https://leetcode.com/problems/max-area-of-island/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Max Area of Island",
          description:
            "Find the maximum area of an island in a 2D binary grid.",
          exampleTestCase: {
            input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]',
            output: "3",
          },
          hints: [
            "This problem is very similar to 'Number of Islands'. You still need to find and traverse each island.",
            "During the traversal of an island (using BFS or DFS), keep a count of the number of '1's you visit. This count is the area of the current island.",
            "Maintain a global variable for the maximum area found so far. After traversing each complete island, update this variable if the current island's area is larger.",
          ],
          followUp: [
            "If you were to find the k largest islands, how would you efficiently modify your algorithm to keep track of them without storing all island areas? (Hint: Min-Heap)",
          ],
          topicHints: [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Matrix Manipulation",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices", "Searching"],
          questionLink: {
            questionName: "Max Area of Island",
            url: "https://leetcode.com/problems/max-area-of-island/",
          },
          similarQuestions: [
            {
              questionName: "Number of Islands",
              url: "https://leetcode.com/problems/number-of-islands/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Surrounded Regions",
          description:
            "Capture all regions surrounded by 'X' by flipping 'O's to 'X's.",
          exampleTestCase: {
            input:
              'board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]',
            output:
              '[["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]',
          },
          hints: [
            "The 'O's that should NOT be flipped are those connected to the border. Any other 'O' is 'surrounded'.",
            "Instead of trying to find surrounded regions, try to find the *unsurrounded* regions.",
            "Start a traversal (DFS or BFS) from every 'O' on the four borders of the grid. Mark every reachable 'O' with a temporary marker (e.g., '#').",
            "After the traversal, iterate through the grid again. Flip any remaining 'O' to 'X', and flip the temporary markers '#' back to 'O'.",
          ],
          followUp: [
            "Explain why starting the search from the border 'O's is more efficient than checking each 'O' individually to see if it's surrounded.",
          ],
          topicHints: [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Boundary Tracking",
            "Matrix Manipulation",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices", "Searching"],
          questionLink: {
            questionName: "Surrounded Regions",
            url: "https://leetcode.com/problems/surrounded-regions/",
          },
          similarQuestions: [
            {
              questionName: "Pacific Atlantic Water Flow",
              url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Pacific Atlantic Water Flow",
          description:
            "Find coordinates where water can flow to both the Pacific and Atlantic oceans. 🌊",
          exampleTestCase: {
            input: "heights = [[1,2,2,3],[3,2,3,4],[2,4,5,3],[6,7,1,4]]",
            output: "[[0,3],[1,3],[2,2],[3,0],[3,1],[3,3]]",
          },
          hints: [
            "This is another problem where working backwards is easier. Instead of checking where water from a cell `(r, c)` can flow, ask 'from which cells can water flow *to* the Pacific?' and 'from which cells can water flow *to* the Atlantic?'.",
            "Create two boolean matrices, `can_reach_pacific` and `can_reach_atlantic`.",
            "Start a traversal (DFS or BFS) from all cells bordering the Pacific Ocean. Any cell you can reach (by going 'uphill') can flow to the Pacific. Mark these in `can_reach_pacific`.",
            "Do the same for the Atlantic Ocean. The final answer is the set of cells that are marked `true` in both matrices.",
          ],
          followUp: [
            "Instead of two separate traversals, could you do this in a single traversal using bitmasking to track reachability? What would be the trade-offs?",
          ],
          topicHints: [
            "Graph Traversal",
            "BFS",
            "DFS",
            "DFS on Grid",
            "Matrix Manipulation",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices", "Searching"],
          questionLink: {
            questionName: "Pacific Atlantic Water Flow",
            url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
          },
          similarQuestions: [
            {
              questionName: "Surrounded Regions",
              url: "https://leetcode.com/problems/surrounded-regions/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Clone Graph",
          description: "Return a deep copy of a connected undirected graph.",
          exampleTestCase: {
            input: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
            output: "A new graph identical in structure and values.",
          },
          hints: [
            "You need to traverse the original graph while building the new one simultaneously.",
            "A hash map is essential to store the mapping from original nodes to their corresponding cloned nodes (`map<Node*, Node*>`). This prevents you from creating duplicate nodes and getting into infinite loops.",
            "Start with the given node. If it's not in your map, create a clone, and add the mapping. Then, recursively call the clone function for all its neighbors.",
            "For each neighbor, add the resulting cloned neighbor to the list of neighbors for the current cloned node.",
          ],
          followUp: [
            "What issue would arise if you didn't use a hash map to track cloned nodes?",
            "Could this be solved iteratively with BFS? What data structures would you need?",
          ],
          topicHints: [
            "Graph Traversal",
            "Clone Graph",
            "DFS",
            "BFS",
            "Hash Map",
          ],
          tags: ["Graph Theory", "Trees", "Linked Lists"],
          questionLink: {
            questionName: "Clone Graph",
            url: "https://leetcode.com/problems/clone-graph/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Number of Connected Components",
          description:
            "Count the number of connected components in an undirected graph.",
          exampleTestCase: {
            input: "n = 5, edges = [[0,1],[1,2],[3,4]]",
            output: "2",
          },
          hints: [
            "The problem is asking for the number of disconnected subgraphs.",
            "You can use a standard traversal (DFS or BFS). Iterate from node 0 to `n-1`. If a node hasn't been visited, it's the start of a new component. Increment your component count.",
            "From this new starting node, run a full traversal to find and mark all nodes in its component as visited.",
            "Alternatively, this is a classic use case for the Union-Find data structure.",
          ],
          followUp: [
            "Compare solving this with DFS/BFS versus Union-Find. Which is more intuitive and which might be faster given the input format?",
          ],
          topicHints: ["Graph Traversal", "DFS", "BFS", "Union-Find"],
          tags: ["Graph Theory"],
          questionLink: {
            questionName:
              "Number of Connected Components in an Undirected Graph",
            url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
          },
          similarQuestions: [
            {
              questionName: "Number of Provinces",
              url: "https://leetcode.com/problems/number-of-provinces/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Cycle Detection in Undirected Graph",
          description: "Determine if an undirected graph contains a cycle.",
          exampleTestCase: {
            input: "V = 5, adj = {0:[1], 1:[0,2,4], 2:[1,3], 3:[2,4], 4:[1,3]}",
            output: "true",
          },
          hints: [
            "During a traversal (like DFS), if you encounter a node that has already been visited, you might have found a cycle.",
            "The catch is that in an undirected graph, visiting the node you just came from (your parent in the DFS tree) is normal and not a cycle.",
            "So, for DFS, if you encounter a visited node that is *not* your immediate parent, you have found a back edge, which means there is a cycle.",
            "For Union-Find, iterate through the edges. For each edge `(u, v)`, if `u` and `v` are already in the same set (`find(u) == find(v)`), adding this edge would create a cycle.",
          ],
          followUp: [
            "Explain how keeping track of the parent in a DFS traversal helps distinguish between a legitimate back edge to a parent and an edge that forms a cycle.",
          ],
          topicHints: [
            "Graph Traversal",
            "Cycle Detection",
            "DFS",
            "BFS",
            "Union-Find",
          ],
          tags: ["Graph Theory"],
          questionLink: {
            questionName: "Detect cycle in an undirected graph",
            url: "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
          },
          similarQuestions: [
            {
              questionName: "Redundant Connection",
              url: "https://leetcode.com/problems/redundant-connection/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Valid Tree",
          description: "Check if given edges form a valid tree structure.",
          exampleTestCase: {
            input: "n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]",
            output: "true",
          },
          hints: [
            "A graph is a valid tree if it satisfies two conditions. What are they?",
            "Condition 1: The graph must be fully connected. There should be only one connected component.",
            "Condition 2: The graph must not contain any cycles.",
            "A key property of a tree is that for `n` nodes, it must have exactly `n-1` edges. You can check this first. If it holds, you then only need to check for either full connectivity or no cycles, as one implies the other if `edges.length == n-1`.",
          ],
          followUp: [
            "What are the two fundamental properties a graph must have to be a valid tree? How does your algorithm check for both?",
          ],
          topicHints: [
            "Graph Theory",
            "Tree Data Structure",
            "Cycle Detection",
            "DFS",
            "BFS",
            "Union-Find",
          ],
          tags: ["Graph Theory", "Trees"],
          questionLink: {
            questionName: "Graph Valid Tree",
            url: "https://leetcode.com/problems/graph-valid-tree/",
          },
          similarQuestions: [
            {
              questionName:
                "Number of Connected Components in an Undirected Graph",
              url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Is Graph Bipartite?",
          description:
            "Return true if graph nodes can be divided into two independent sets.",
          exampleTestCase: {
            input: "graph = [[1,2,3],[0,2],[0,1,3],[0,2]]",
            output: "false",
          },
          hints: [
            "This can be thought of as a graph coloring problem. Can you color the graph with just two colors such that no two adjacent nodes have the same color?",
            "Use a `colors` array to store the color of each node (e.g., 0 for uncolored, 1 for color A, -1 for color B).",
            "Start a traversal (BFS or DFS). Color the source node with color A. Then, for all its neighbors, color them with color B.",
            "Continue the traversal. If you ever encounter a neighbor that is already colored with the *same* color as the current node, the graph is not bipartite. If the neighbor has the *opposite* color, that's fine.",
          ],
          followUp: [
            "Explain how the presence of an odd-length cycle makes a graph non-bipartite.",
          ],
          topicHints: ["Graph Coloring", "BFS", "DFS", "Cycle Detection"],
          tags: ["Graph Theory"],
          questionLink: {
            questionName: "Is Graph Bipartite?",
            url: "https://leetcode.com/problems/is-graph-bipartite/",
          },
          similarQuestions: [
            {
              questionName: "Possible Bipartition",
              url: "https://leetcode.com/problems/possible-bipartition/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Union-Find (Disjoint Set Union)",
      problems: [
        {
          name: "Robust Union-Find Data Structure",
          description:
            "Implement Union-Find with path compression and union by rank optimizations.",
          exampleTestCase: {
            input: "n=5, operations: union(0,1), union(1,2), union(3,4)",
            output: "find(0) == find(2) is true. count() is 2.",
          },
          hints: [
            "You'll need an array (let's call it `parent`) to store the parent of each element. An element is the root of its set if `parent[i] == i`.",
            "For the `find` operation, to implement path compression, after finding the root recursively, set `parent[i]` to the root before returning.",
            "For the `union` operation, use an additional array (e.g., `rank` or `size`) to decide which tree becomes a subtree of the other. Always attach the smaller tree to the root of the larger tree.",
          ],
          followUp: [
            "Explain intuitively why path compression and union by rank/size are called 'optimizations.' What worst-case behavior do they prevent?",
            "Explain the amortized time complexity of the find and union operations with both optimizations.",
          ],
          topicHints: ["Union-Find", "Path Compression", "Union by Rank"],
          tags: ["Graph Theory", "Design", "Implementation"],
          questionLink: {
            questionName: "Union-find with Union by Rank",
            url: "https://www.geeksforgeeks.org/union-find-algorithm-set-2-union-by-rank/",
          },
          similarQuestions: [
            {
              questionName: "Number of Provinces",
              url: "https://leetcode.com/problems/number-of-provinces/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Basic Union-Find with Path Compression",
          description:
            "Implement Union-Find with path compression optimization.",
          exampleTestCase: {
            input: "n=5, operations: union(0,1), union(1,2), union(3,4)",
            output: "find(0) == find(2) is true. count() is 2.",
          },
          hints: [
            "You'll need a `parent` array. Initialize `parent[i] = i` for all `i`.",
            "The `union(u, v)` operation finds the roots of `u` and `v` and sets one as the parent of the other.",
            "The `find(i)` operation is key. Recursively find the root of `i`. On the way back from the recursion, set the parent of `i` directly to the root you found. This flattens the tree.",
          ],
          followUp: [
            "What is the worst-case time complexity for a sequence of operations without union-by-rank but with path compression?",
          ],
          topicHints: ["Union-Find", "Path Compression"],
          tags: ["Graph Theory", "Design", "Implementation"],
          questionLink: {
            questionName: "Disjoint Set (Union-Find)",
            url: "https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Union-Find with Union by Rank",
          description:
            "Implement Union-Find with union by rank to maintain shallow trees.",
          exampleTestCase: {
            input: "n=5, operations: union(0,1), union(1,2), union(3,4)",
            output: "find(0) == find(2) is true. count() is 2.",
          },
          hints: [
            "You'll need a `parent` array and a `rank` array (initialized to 0s or 1s).",
            "The `find(i)` operation is a simple recursive search for the root, without modification.",
            "In `union(u, v)`, find the roots of `u` and `v`. If the rank of one root is greater than the other, attach the smaller-rank tree to the larger-rank tree. If ranks are equal, attach one to the other and increment the rank of the new root.",
          ],
          followUp: [
            "What is the purpose of the 'rank' heuristic? What kind of tree structure does it prevent?",
          ],
          topicHints: ["Union-Find", "Union by Rank"],
          tags: ["Graph Theory", "Design", "Implementation"],
          questionLink: {
            questionName: "Union-find with Union by Rank",
            url: "https://www.geeksforgeeks.org/union-find-algorithm-set-2-union-by-rank/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Weighted Union-Find",
          description:
            "Extend Union-Find to maintain weights/distances between nodes.",
          exampleTestCase: {
            input: 'union("a", "b", 2), union("b", "c", 3). Query for a vs c.',
            output: "a = 6*c",
          },
          hints: [
            "In addition to the `parent` array, you need a `weight` array. `weight[i]` stores a value representing the relationship between node `i` and `parent[i]`.",
            "The key challenge is updating these weights during path compression. When you set `parent[i] = find(parent[i])`, you need to update `weight[i]` to reflect the new compressed path.",
            "For `weight[i]`, it should become `weight[i] (old) + weight[parent[i]]` (if weights are additive) or `weight[i] * weight[parent[i]]` (if multiplicative).",
          ],
          followUp: [
            "How does the path compression logic need to change to correctly update the weights?",
          ],
          topicHints: ["Union-Find", "Path Compression"],
          tags: [
            "Graph Theory",
            "Design",
            "Advanced Algorithms",
            "Implementation",
          ],
          questionLink: {
            questionName: "Evaluate Division",
            url: "https://leetcode.com/problems/evaluate-division/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Number of Provinces",
          description:
            "Count groups of directly or indirectly connected cities from an adjacency matrix.",
          exampleTestCase: {
            input: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
            output: "2",
          },
          hints: [
            "This is another way of asking for the number of connected components.",
            "A Union-Find data structure is perfect for this. Initialize `n` sets, one for each city.",
            "Iterate through the `isConnected` matrix. If `isConnected[i][j] == 1`, perform a `union(i, j)` operation.",
            "The final number of disjoint sets is the number of provinces.",
          ],
          followUp: [
            "Compare solving this problem using Union-Find versus using DFS/BFS.",
          ],
          topicHints: ["Union-Find", "DFS", "BFS", "Graph Traversal"],
          tags: ["Graph Theory"],
          questionLink: {
            questionName: "Number of Provinces",
            url: "https://leetcode.com/problems/number-of-provinces/",
          },
          similarQuestions: [
            {
              questionName:
                "Number of Connected Components in an Undirected Graph",
              url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Redundant Connection",
          description:
            "Find the edge that can be removed to make the graph a tree.",
          exampleTestCase: {
            input: "edges = [[1,2], [2,3], [3,4], [1,4], [1,5]]",
            output: "[1,4]",
          },
          hints: [
            "A redundant connection is an edge that creates a cycle in a graph that was previously a tree.",
            "Process the edges one by one. A Union-Find data structure can keep track of the connected components.",
            "For each edge `(u, v)`, check if `u` and `v` are already in the same component using the `find` operation.",
            "If `find(u)` is already equal to `find(v)`, it means `u` and `v` are already connected. Adding the edge `(u, v)` would create a cycle, making it the redundant connection. If they are not connected, perform a `union(u, v)`.",
          ],
          followUp: [
            "If the graph were directed, how would you detect the redundant connection? This is the 'Redundant Connection II' problem.",
          ],
          topicHints: ["Union-Find", "Cycle Detection"],
          tags: ["Graph Theory", "Trees"],
          questionLink: {
            questionName: "Redundant Connection",
            url: "https://leetcode.com/problems/redundant-connection/",
          },
          similarQuestions: [
            {
              questionName: "Redundant Connection II",
              url: "https://leetcode.com/problems/redundant-connection-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Accounts Merge",
          description:
            "Merge accounts that belong to the same person based on shared emails.",
          exampleTestCase: {
            input:
              'accounts = [["John","js@mail.com","jn@mail.com"],["John","js@mail.com","j00@mail.com"]]',
            output: '[["John","j00@mail.com","jn@mail.com","js@mail.com"]]',
          },
          hints: [
            "The core of the problem is to group components that are connected. Emails are the 'nodes' that connect different accounts.",
            "Use a Union-Find structure. You can map each unique email to an integer index.",
            "For each account, iterate through its emails. For the first email, find its group. For all subsequent emails in that account, union their groups with the first email's group.",
            "After processing all accounts, iterate through the emails again. Group them by their root parent in the Union-Find structure. Finally, format the output with the names and sorted email lists.",
          ],
          followUp: [
            "Why is Union-Find a particularly good fit for this problem compared to building an explicit adjacency list graph and running DFS/BFS?",
          ],
          topicHints: ["Union-Find", "Hash Map", "Sorting", "String Parsing"],
          tags: ["Graph Theory", "Strings", "Arrays"],
          questionLink: {
            questionName: "Accounts Merge",
            url: "https://leetcode.com/problems/accounts-merge/",
          },
          similarQuestions: [
            {
              questionName: "Number of Provinces",
              url: "https://leetcode.com/problems/number-of-provinces/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Satisfiability of Equality Equations",
          description:
            "Determine if variable equality/inequality equations can be satisfied.",
          exampleTestCase: {
            input: 'equations = ["a==b","b!=a"]',
            output: "false",
          },
          hints: [
            "The `==` relationship is an equivalence relation (reflexive, symmetric, transitive). This suggests grouping variables into connected components.",
            "Union-Find is the perfect data structure for grouping things.",
            'First, process all the `==` equations. For each `"a==b"`, perform a `union(a, b)`. This puts all equal variables into the same set.',
            'After processing all equalities, iterate through the `!=` equations. For each `"c!=d"`, check if `c` and `d` are in the same set using `find(c) == find(d)`. If they are, it\'s a contradiction, and you should return `false`. If you get through all inequalities without a contradiction, return `true`.',
          ],
          followUp: [
            "Why is it important to process all equality (`==`) equations first before checking the inequality (`!=`) equations?",
          ],
          topicHints: ["Union-Find"],
          tags: ["Graph Theory"],
          questionLink: {
            questionName: "Satisfiability of Equality Equations",
            url: "https://leetcode.com/problems/satisfiability-of-equality-equations/",
          },
          similarQuestions: [
            {
              questionName: "Accounts Merge",
              url: "https://leetcode.com/problems/accounts-merge/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Evaluate Division",
          description:
            "Answer division queries based on given equations with ratios.",
          exampleTestCase: {
            input:
              'equations = [["a","b"],["b","c"]], values = [2.0,3.0], queries = [["a","c"],["b","a"],["a","e"]]',
            output: "[6.00000, 0.50000, -1.00000]",
          },
          hints: [
            "Model the problem as a directed graph. The variables are nodes, and an equation `a / b = k` represents a directed edge from `a` to `b` with weight `k`, and an edge from `b` to `a` with weight `1/k`.",
            "Each query `c / d` is a pathfinding problem: find the path from node `c` to node `d`.",
            "The value of the path is the product of the weights of the edges along the path.",
            "You can use DFS or BFS to find these paths. During the traversal, keep track of the 'product so far' to reach the current node from the starting node of the query.",
          ],
          followUp: [
            "How could you adapt a Union-Find data structure to solve this by storing a weight/multiplier at each node representing the ratio to its parent?",
          ],
          topicHints: [
            "Graph Traversal",
            "Shortest Path",
            "DFS",
            "BFS",
            "Union-Find",
          ],
          tags: ["Graph Theory", "Math"],
          questionLink: {
            questionName: "Evaluate Division",
            url: "https://leetcode.com/problems/evaluate-division/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Number of Operations to Make Network Connected",
          description: "Find the minimum cable moves to connect all computers.",
          exampleTestCase: {
            input: "n = 4, connections = [[0,1],[0,2],[1,2]]",
            output: "1",
          },
          hints: [
            "To connect `n` nodes, you need at least `n-1` cables. If you have fewer than that, it's impossible. Check this first.",
            "The problem then becomes: how many separate groups of computers (connected components) do you have?",
            "If you have `k` connected components, you need `k-1` new connections to link them all into a single component.",
            "Use Union-Find or a graph traversal (DFS/BFS) to count the number of initial connected components. The number of redundant cables is the total cables minus the cables needed to connect the nodes within their existing components. You need to check if you have enough redundant cables to make the `k-1` new connections.",
          ],
          followUp: [
            "What are the two conditions that must be met to be able to connect the entire network? How do you calculate the number of redundant cables and the number of connections needed?",
          ],
          topicHints: ["Union-Find", "DFS", "BFS", "Graph Theory"],
          tags: ["Graph Theory"],
          questionLink: {
            questionName: "Number of Operations to Make Network Connected",
            url: "https://leetcode.com/problems/number-of-operations-to-make-network-connected/",
          },
          similarQuestions: [
            {
              questionName:
                "Number of Connected Components in an Undirected Graph",
              url: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Checking Existence of Edge Length Limited Paths",
          description:
            "Check if a path exists between nodes using only edges below a certain weight limit.",
          exampleTestCase: {
            input:
              "n = 3, edgeList = [[0,1,2],[1,2,4],[2,0,8],[1,0,16]], queries = [[0,1,2],[0,2,5]]",
            output: "[false, true]",
          },
          hints: [
            "A brute-force approach of running a traversal for each query is too slow. The key is to notice that queries are independent.",
            "If a path exists with a limit `L`, it also exists for any limit greater than `L`. This monotonicity suggests sorting.",
            "Sort both the `edgeList` by weight and the `queries` by their limit. This is a common pattern for 'offline' processing.",
            "Use a Union-Find structure. Iterate through the sorted queries. For each query with limit `L`, first add all edges from the sorted `edgeList` that have a weight less than `L` to your Union-Find structure. Then, simply check if the two nodes in the query are connected.",
          ],
          followUp: [
            "Why is it efficient to process the queries offline (i.e., sorted by their weight limit) in conjunction with the edges sorted by weight?",
          ],
          topicHints: ["Union-Find", "Sorting", "Offline Range Queries"],
          tags: ["Graph Theory", "Sorting"],
          questionLink: {
            questionName: "Checking Existence of Edge Length Limited Paths",
            url: "https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Number of Islands II",
          description:
            "Track the island count as land is dynamically added to a water grid.",
          exampleTestCase: {
            input: "m = 3, n = 3, positions = [[0,0], [0,1], [1,2], [2,1]]",
            output: "[1, 1, 2, 3]",
          },
          hints: [
            "Since land is added dynamically, re-calculating all islands from scratch for each new piece of land is inefficient. You need a data structure that can efficiently merge components.",
            "Union-Find is the ideal data structure. Treat each cell in the grid as a potential element in a set.",
            "When a new piece of land is added at `(r, c)`, it initially forms a new island, so increment the island count.",
            "Then, check its four neighbors. If a neighbor is already land, perform a `union` operation. If the two cells were in different sets before the union, it means you've connected two previously separate islands, so you should decrement the island count.",
          ],
          followUp: [
            "Why is Union-Find particularly well-suited for this problem involving dynamic additions?",
          ],
          topicHints: ["Union-Find", "Dynamic Connectivity"],
          tags: ["Graph Theory", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Number of Islands II",
            url: "https://leetcode.com/problems/number-of-islands-ii/",
          },
          similarQuestions: [
            {
              questionName: "Regions Cut By Slashes",
              url: "https://leetcode.com/problems/regions-cut-by-slashes/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Regions Cut By Slashes",
          description:
            "Count regions formed by '/' and '\\' characters dividing grid cells.",
          exampleTestCase: {
            input: 'grid = [" /","/ "]',
            output: "2",
          },
          hints: [
            "This problem is about counting connected components, which suggests Union-Find. But what are the nodes?",
            "The slashes divide each cell into smaller sub-regions. A good model is to split each cell into 4 triangular sub-regions: North, South, East, West.",
            "For an `N x N` grid, you can have `N * N * 4` nodes in your Union-Find structure.",
            "First, union the sub-regions within each cell that are not separated by a slash. For example, in an empty cell, all 4 triangles are connected. A `'/'` slash connects N-W and S-E, but separates N from S and E from W.",
            "Then, union the adjacent sub-regions between neighboring cells. For example, the East triangle of cell `(r, c)` should be unioned with the West triangle of cell `(r, c+1)`.",
          ],
          followUp: [
            "Explain the model of splitting each 1x1 cell into smaller sub-cells. How does this model allow Union-Find to solve the problem?",
          ],
          topicHints: ["Union-Find", "Geometric Algorithms"],
          tags: ["Graph Theory", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Regions Cut By Slashes",
            url: "https://leetcode.com/problems/regions-cut-by-slashes/",
          },
          similarQuestions: [
            {
              questionName: "Number of Islands II",
              url: "https://leetcode.com/problems/number-of-islands-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Dynamic Connectivity",
          description:
            "Handle connectivity queries with dynamic edge additions.",
          exampleTestCase: {
            input: "A series of operations: add(u,v) or query(u,v).",
            output:
              "For each query, true if u and v are connected, false otherwise.",
          },
          hints: [
            "This is the exact problem that the basic Union-Find data structure is designed to solve.",
            "'Connectivity' means 'are in the same set'.",
            "The `add(u,v)` operation corresponds to `union(u,v)`.",
            "The `query(u,v)` operation corresponds to checking if `find(u) == find(v)`.",
          ],
          followUp: [
            "What if edge *deletions* were also allowed? Why does the standard Union-Find with path compression not easily support deletions?",
          ],
          topicHints: ["Union-Find", "Dynamic Connectivity"],
          tags: ["Graph Theory", "Design"],
          questionLink: {
            questionName: "Custom Conceptual Question",
            url: "",
          },
          similarQuestions: [
            {
              questionName: "Number of Islands II",
              url: "https://leetcode.com/problems/number-of-islands-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Offline Dynamic Connectivity",
          description:
            "Handle both edge additions and deletions efficiently by processing queries offline.",
          exampleTestCase: {
            input:
              "A list of edges with lifetimes (add time, delete time) and a list of connectivity queries at specific times.",
            output: "The result for each connectivity query.",
          },
          hints: [
            "Since deletions are hard, reframe the problem. An edge that is *not* deleted exists for a certain time interval.",
            "You can model this with a segment tree. Each node in the segment tree represents a time interval. An edge can be 'stored' in the segment tree nodes that cover its lifetime.",
            "Traverse the segment tree with DFS. At each node, apply the edges stored there to a Union-Find structure. Recurse to children. When returning from the recursion, *undo* the changes made to the Union-Find structure. This requires a versioned or undoable Union-Find.",
          ],
          followUp: [
            "This is a very advanced technique. Can you explain the high-level idea of using a segment tree to manage the time intervals of edges?",
          ],
          topicHints: [
            "Dynamic Connectivity",
            "Union-Find",
            "Segment Tree",
            "Offline Range Queries",
            "Persistent Data Structures",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Divide and Conquer"],
          questionLink: {
            questionName: "Connect and Disconnect",
            url: "https://codeforces.com/contest/813/problem/F",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Union-Find on 2D Grid",
          description: "Apply Union-Find to 2D grid connectivity problems.",
          exampleTestCase: {
            input:
              "A grid where some cells are blocked. Query if two cells are in the same connected component of unblocked cells.",
            output: "true or false.",
          },
          hints: [
            "The main challenge is mapping a 2D coordinate `(r, c)` to a 1D index for the Union-Find array. A common mapping is `index = r * num_cols + c`.",
            "Initialize the Union-Find structure for all `m*n` cells.",
            "Iterate through the grid. For each unblocked cell, perform a `union` operation with its unblocked neighbors (e.g., the cell above and the cell to the left).",
            "After preprocessing, queries can be answered in nearly constant time.",
          ],
          followUp: [
            "How does this technique apply to the 'Number of Islands' problem?",
          ],
          topicHints: ["Union-Find", "DFS on Grid", "Matrix Manipulation"],
          tags: ["Graph Theory", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Number of Islands",
            url: "https://leetcode.com/problems/number-of-islands/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Persistent Union-Find",
          description:
            "Maintain multiple versions of a Union-Find data structure to query historical connectivity states.",
          exampleTestCase: {
            input:
              "A series of union operations at different 'times'. Queries are of the form query(u, v, time).",
            output:
              "For each query, true if u and v were connected at the specified time.",
          },
          hints: [
            "Persistence means you can't do in-place updates. When you change a node's parent, you must create a new node instead of overwriting the old one.",
            "This is often implemented using path copying. When you update a node on the path to the root, you create copies of all nodes on that path.",
            "The roots of the different versions of the data structure can be stored in an array, indexed by time.",
          ],
          followUp: [
            "How does this differ from the 'undoable' Union-Find used in the offline dynamic connectivity problem?",
          ],
          topicHints: ["Union-Find", "Persistent Data Structures"],
          tags: [
            "Graph Theory",
            "Design",
            "Advanced Algorithms",
            "Implementation",
          ],
          questionLink: {
            questionName: "Persistent Disjoint Set Union",
            url: "https://www.geeksforgeeks.org/persistent-disjoint-set-union/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Shortest Path Algorithms",
      problems: [
        {
          name: "Dijkstra's Algorithm",
          description:
            "Find the shortest paths from a single source to all nodes with non-negative weights.",
          exampleTestCase: {
            input:
              "A weighted, connected, undirected graph and a source node src=0.",
            output:
              "An array of shortest distances from src to all other vertices.",
          },
          hints: [
            "Dijkstra's is a greedy algorithm. It always explores the 'closest' unvisited node next.",
            "You need a way to efficiently get the unvisited node with the smallest distance. A priority queue (min-heap) is perfect for this. The priority queue will store pairs of `(distance, node)`.",
            "You also need a `distances` array to store the shortest distance found so far for each node, initialized to infinity.",
            "Start with the source node at distance 0. In a loop, extract the node with the minimum distance from the priority queue. For each of its neighbors, if you can find a shorter path to it through the current node, update its distance and add it to the priority queue.",
          ],
          followUp: [
            "What would happen if you used a standard queue instead of a priority queue? Would the algorithm still be correct?",
            "Why does Dijkstra's algorithm fail or give incorrect results if there are negative edge weights?",
          ],
          topicHints: [
            "Shortest Path",
            "Dijkstra's Algorithm",
            "Priority Queue",
            "Min-Heap",
            "Greedy",
          ],
          tags: ["Graph Theory", "Heaps", "Implementation"],
          questionLink: {
            questionName: "Dijkstra's Algorithm",
            url: "https://www.geeksforgeeks.org/problems/dijkstras-algorithm/1",
          },
          similarQuestions: [
            {
              questionName: "Network Delay Time",
              url: "https://leetcode.com/problems/network-delay-time/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Network Delay Time",
          description:
            "Find the minimum time for a signal to reach all nodes from a given source.",
          exampleTestCase: {
            input: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
            output: "2",
          },
          hints: [
            "This is a classic single-source shortest path problem on a weighted graph.",
            "Dijkstra's algorithm is the standard approach for this when edge weights are non-negative.",
            "Run Dijkstra's starting from the source node `k`. This will give you the shortest time for the signal to reach every other node.",
            "The final answer is the *maximum* of all these shortest times. If any node is unreachable (its distance remains infinity), then it's impossible for the signal to reach all nodes, so return -1.",
          ],
          followUp: [
            "How would your solution need to change if some edge weights wᵢ could be negative?",
          ],
          topicHints: [
            "Shortest Path",
            "Dijkstra's Algorithm",
            "Priority Queue",
            "Min-Heap",
            "Graph Traversal",
          ],
          tags: ["Graph Theory", "Heaps"],
          questionLink: {
            questionName: "Network Delay Time",
            url: "https://leetcode.com/problems/network-delay-time/",
          },
          similarQuestions: [
            {
              questionName: "Cheapest Flights Within K Stops",
              url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Path with Minimum Effort",
          description:
            "Find the path that minimizes the maximum height difference between consecutive cells.",
          exampleTestCase: {
            input: "heights = [[1,2,2],[3,8,2],[5,3,5]]",
            output: "2",
          },
          hints: [
            "This problem can be rephrased as 'find a path from start to end such that the largest edge weight (effort) on that path is minimized'.",
            "This structure suggests a modification of a shortest path algorithm. Think of the 'distance' to a cell not as the sum of efforts, but as the maximum effort encountered so far to reach it.",
            "Use Dijkstra's algorithm. The priority queue should store `(max_effort_so_far, row, col)`. When you relax an edge to a neighbor, the new effort to reach that neighbor is `max(current_effort, abs(height_current - height_neighbor))`.",
          ],
          followUp: [
            "This problem can also be solved using a binary search on the answer. Can you outline that approach and explain its time complexity?",
          ],
          topicHints: [
            "Shortest Path",
            "Dijkstra's Algorithm",
            "Priority Queue",
            "Binary Search on Answer",
            "Union-Find",
          ],
          tags: ["Graph Theory", "Heaps", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Path with Minimum Effort",
            url: "https://leetcode.com/problems/path-with-minimum-effort/",
          },
          similarQuestions: [
            {
              questionName: "Swim in Rising Water",
              url: "https://leetcode.com/problems/swim-in-rising-water/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Bellman-Ford Algorithm",
          description:
            "Find the shortest paths, handling negative edge weights and detecting negative cycles.",
          exampleTestCase: {
            input:
              "V=5, E=8, src=0, edges: (0,1,-1), (0,2,4), (1,2,3), (1,3,2), (1,4,2), (3,2,5), (3,1,1), (4,3,-3)",
            output: "Distances: 0, -1, 2, -2, 1",
          },
          hints: [
            "The core idea is to 'relax' all edges repeatedly. A path can have at most `V-1` edges.",
            "Initialize distances to infinity, except for the source at 0.",
            "Loop `V-1` times. In each loop, iterate through every single edge `(u, v)` with weight `w`. If `dist[u] + w < dist[v]`, update `dist[v]`.",
            "To detect a negative cycle, run the loop one more time (a `V`ᵗʰ time). If any distance gets updated during this final loop, a negative cycle exists.",
          ],
          followUp: [
            "Explain why the algorithm needs to run V-1 iterations and what the purpose of the final Vᵗʰ iteration is.",
          ],
          topicHints: [
            "Shortest Path",
            "Bellman-Ford Algorithm",
            "Cycle Detection",
            "Dynamic Programming",
          ],
          tags: ["Graph Theory", "Dynamic Programming", "Implementation"],
          questionLink: {
            questionName: "Distance from the Source (Bellman-Ford Algorithm)",
            url: "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
          },
          similarQuestions: [
            {
              questionName: "Cheapest Flights Within K Stops",
              url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Shortest Path Faster Algorithm (SPFA)",
          description:
            "Implement an optimized Bellman-Ford using a queue for vertices with updated distances.",
          exampleTestCase: {
            input: "Same as Bellman-Ford",
            output: "Same as Bellman-Ford",
          },
          hints: [
            "Bellman-Ford is inefficient because it relaxes all edges in every iteration, even if their source-node distances haven't changed.",
            "SPFA improves on this. It maintains a queue of nodes whose distances have *just* been updated.",
            "In the main loop, you only need to look at the neighbors of the nodes you dequeue. If you relax an edge to a neighbor `v` and its distance improves, you add `v` to the queue (if it's not already in it).",
            "To detect negative cycles, you can count how many times each node has been updated. If a node is updated `V` times, there must be a negative cycle.",
          ],
          followUp: [
            "While SPFA is often faster than Bellman-Ford in practice, what is its worst-case time complexity, and on what kind of graph does this worst case occur?",
          ],
          topicHints: [
            "Shortest Path",
            "SPFA (Shortest Path Faster Algorithm)",
            "Bellman-Ford Algorithm",
            "Queue",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Implementation"],
          questionLink: {
            questionName: "D. Worms",
            url: "https://codeforces.com/problemset/problem/59/E",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Arbitrage Detection",
          description:
            "Detect profitable trading cycles in currency exchange rates.",
          exampleTestCase: {
            input:
              "Rates: USD -> EUR (0.9), EUR -> GBP (0.8), GBP -> USD (1.4)",
            output: "true",
          },
          hints: [
            "An arbitrage opportunity is a cycle where the product of exchange rates is greater than 1.",
            "Products are hard to work with. How can you convert multiplication to addition? (Hint: logarithms). `log(a*b) = log(a) + log(b)`.",
            "If `r₁ * r₂ * ... * rₖ > 1`, then `log(r₁) + ... + log(rₖ) > 0`. Multiplying by -1 gives `-log(r₁) + ... + -log(rₖ) < 0`.",
            "This transforms the problem into finding a negative weight cycle in a graph where edge weights are `-log(rate)`. Bellman-Ford is the perfect algorithm for this.",
          ],
          followUp: [
            "Explain the logarithmic transformation in detail and why it allows a shortest path algorithm to solve the problem.",
          ],
          topicHints: [
            "Arbitrage Detection",
            "Bellman-Ford Algorithm",
            "Shortest Path",
            "Cycle Detection",
            "Logarithmic Complexity",
          ],
          tags: ["Graph Theory", "Math", "Advanced Algorithms"],
          questionLink: {
            questionName: "Arbitrage",
            url: "https://www.geeksforgeeks.org/problems/arbitrage-1668853352/1",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Floyd-Warshall Algorithm",
          description:
            "Find the shortest distances between every pair of vertices.",
          exampleTestCase: {
            input:
              "graph = [[0, 5, INF, 10], [INF, 0, 3, INF], [INF, INF, 0, 1], [INF, INF, INF, 0]]",
            output:
              "[[0, 5, 8, 9], [INF, 0, 3, 4], [INF, INF, 0, 1], [INF, INF, INF, 0]]",
          },
          hints: [
            "This algorithm finds all-pairs shortest paths. It's based on dynamic programming.",
            "The state can be defined as `dist[k][i][j]`: the shortest path from `i` to `j` using only intermediate vertices from the set `{0, 1, ..., k}`.",
            "The recurrence is: `dist[k][i][j] = min(dist[k-1][i][j], dist[k-1][i][k] + dist[k-1][k][j])`.",
            "You can optimize the space by using a single 2D `dist` matrix and three nested loops: `for k in 0..V-1`, `for i in 0..V-1`, `for j in 0..V-1`.",
          ],
          followUp: [
            "What is the core dynamic programming recurrence relation behind the Floyd-Warshall algorithm?",
          ],
          topicHints: [
            "Shortest Path",
            "Floyd-Warshall Algorithm",
            "Dynamic Programming",
          ],
          tags: ["Graph Theory", "Dynamic Programming", "Implementation"],
          questionLink: {
            questionName: "Implementing Floyd Warshall",
            url: "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
          },
          similarQuestions: [
            {
              questionName:
                "Find the City With the Smallest Number of Neighbors at a Distance Threshold",
              url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-distance-threshold/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Find City with Smallest Number of Neighbors",
          description:
            "Find the city with the fewest reachable neighbors within a distance threshold.",
          exampleTestCase: {
            input:
              "n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4",
            output: "3",
          },
          hints: [
            "The problem requires knowing the shortest path distance between all pairs of cities.",
            "The Floyd-Warshall algorithm is a straightforward way to compute all-pairs shortest paths.",
            "After running Floyd-Warshall, you will have a matrix of shortest distances.",
            "Iterate through each city `i`. For each city `i`, count how many other cities `j` have a distance `dist[i][j]` less than or equal to the `distanceThreshold`. Keep track of the city with the minimum count.",
          ],
          followUp: [
            "Compare the suitability of running Dijkstra from each node versus using the Floyd-Warshall algorithm for this problem, considering the constraints on n.",
          ],
          topicHints: [
            "Shortest Path",
            "Floyd-Warshall Algorithm",
            "Dijkstra's Algorithm",
          ],
          tags: ["Graph Theory", "Dynamic Programming"],
          questionLink: {
            questionName:
              "Find the City With the Smallest Number of Neighbors at a Distance Threshold",
            url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-distance-threshold/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Johnson's Algorithm",
          description:
            "Find all-pairs shortest paths for sparse graphs with possible negative weights.",
          exampleTestCase: {
            input:
              "A sparse, weighted, directed graph that may contain negative weights but no negative cycles.",
            output:
              "A matrix of shortest path distances between all pairs of vertices.",
          },
          hints: [
            "Running Dijkstra from every vertex is great for all-pairs shortest paths, but it doesn't work with negative weights.",
            "Johnson's algorithm cleverly re-weights the graph to make all edge weights non-negative, without changing the shortest paths.",
            "First, add a new source node `s` with a zero-weight edge to all other vertices. Run Bellman-Ford from `s` to get a 'potential' `h(v)` for each vertex `v`. This also detects negative cycles.",
            "The new weight of an edge `(u, v)` becomes `w'(u,v) = w(u,v) + h(u) - h(v)`. This new weight is guaranteed to be non-negative.",
            "Now you can safely run Dijkstra from every vertex on the re-weighted graph to find all-pairs shortest paths. Remember to convert the final distances back.",
          ],
          followUp: [
            "Explain the re-weighting technique. Why does w(u,v) + h(u) - h(v) work?",
          ],
          topicHints: [
            "Shortest Path",
            "Johnson's Algorithm",
            "Bellman-Ford Algorithm",
            "Dijkstra's Algorithm",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Implementation"],
          questionLink: {
            questionName: "Johnson's Algorithm",
            url: "https://www.geeksforgeeks.org/johnsons-algorithm/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "A* Search Algorithm",
          description: "Find the optimal path using heuristic-guided search.",
          exampleTestCase: {
            input:
              "A grid map with a start, end, and obstacles. A heuristic function (e.g., Manhattan distance).",
            output: "The shortest path from start to end.",
          },
          hints: [
            "A* is like Dijkstra's but with a 'sense of direction'. It prioritizes nodes that are not only close in actual cost but also *seem* close to the target.",
            "The priority of a node `n` in the priority queue is not just `g(n)` (the actual cost from the start to `n`), but `f(n) = g(n) + h(n)`.",
            "`h(n)` is the 'heuristic' — an estimated cost from `n` to the target. For a grid, Manhattan distance is a common heuristic.",
          ],
          followUp: [
            "What is an 'admissible' heuristic, and why is it crucial for A* to guarantee an optimal path? What happens if the heuristic is not admissible?",
          ],
          topicHints: [
            "Shortest Path",
            "A* Search Algorithm",
            "Priority Queue",
            "Heuristics",
          ],
          tags: [
            "Graph Theory",
            "Heaps",
            "Advanced Algorithms",
            "Implementation",
          ],
          questionLink: {
            questionName: "A* Search Algorithm",
            url: "https://www.geeksforgeeks.org/a-search-algorithm/",
          },
          similarQuestions: [
            {
              questionName: "Sliding Puzzle",
              url: "https://leetcode.com/problems/sliding-puzzle/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Bidirectional BFS",
          description:
            "Find the shortest path by searching simultaneously from the source and destination.",
          exampleTestCase: {
            input: "An unweighted graph, a source s, and a target t.",
            output: "The length of the shortest path from s to t.",
          },
          hints: [
            "Instead of one large search from the source, run two smaller searches simultaneously: one forward from the source and one backward from the target.",
            "You'll need two queues and two visited sets. In each step, expand one level from the smaller of the two search frontiers.",
            "The search ends when a node visited by the forward search is encountered by the backward search.",
            "This 'meeting in the middle' can significantly reduce the total number of nodes explored compared to a standard BFS.",
          ],
          followUp: [
            "If the search radius of a standard BFS is R, what is the approximate search radius for each of the two searches in a bidirectional approach? How does this affect the total number of nodes visited?",
          ],
          topicHints: [
            "Bidirectional BFS",
            "BFS",
            "Shortest Path",
            "Graph Traversal",
          ],
          tags: ["Graph Theory", "Searching"],
          questionLink: {
            questionName: "Word Ladder",
            url: "https://leetcode.com/problems/word-ladder/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Cheapest Flights Within K Stops",
          description:
            "Find the cheapest flight path with at most K intermediate stops. ✈️",
          exampleTestCase: {
            input:
              "n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1",
            output: "200",
          },
          hints: [
            "Standard Dijkstra's won't work because it might discard a path that is currently more expensive but has fewer stops, which could become cheaper later.",
            "This problem has an extra dimension: the number of stops. This suggests a modified search.",
            "Try a modified Dijkstra's where the state in the priority queue is `(cost, current_node, stops_taken)`. You also need a way to avoid visiting the same node with the same number of stops multiple times.",
            "Alternatively, consider a Bellman-Ford-like approach. Relax edges `k+1` times. `dist[i][j]` can be the minimum cost to reach node `j` using exactly `i` stops.",
          ],
          followUp: [
            "Why is a standard Dijkstra's algorithm not suitable for this problem?",
          ],
          topicHints: [
            "Shortest Path",
            "Dijkstra's Algorithm",
            "Bellman-Ford Algorithm",
            "BFS",
            "Priority Queue",
            "Dynamic Programming",
          ],
          tags: ["Graph Theory", "Dynamic Programming", "Heaps"],
          questionLink: {
            questionName: "Cheapest Flights Within K Stops",
            url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
          },
          similarQuestions: [
            {
              questionName: "Network Delay Time",
              url: "https://leetcode.com/problems/network-delay-time/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Shortest Path with K Edges",
          description:
            "Find the shortest path from a source to a destination using exactly K edges.",
          exampleTestCase: {
            input:
              "V=4, E=5, src=0, dest=3, k=2, Edges: (0,1,10), (0,2,3), (1,3,2), (2,1,1), (2,3,8)",
            output: "11",
          },
          hints: [
            "This is a dynamic programming problem on a graph.",
            "Let `dp[i][j]` be the shortest path from the source to vertex `j` using exactly `i` edges.",
            "The recurrence relation is: `dp[i][j] = min(dp[i-1][k] + weight(k, j))` for all `k` that have an edge to `j`.",
            "The base case is `dp[0][src] = 0`. You can build this up for `i` from 1 to `K`.",
          ],
          followUp: [
            "How does this problem relate to matrix exponentiation for finding the number of paths of length K?",
          ],
          topicHints: ["Shortest Path", "Dynamic Programming", "DP on DAG"],
          tags: ["Graph Theory", "Dynamic Programming"],
          questionLink: {
            questionName: "Shortest path in Directed Acyclic Graph",
            url: "https://www.geeksforgeeks.org/problems/shortest-path-in-a-directed-acyclic-graph/1",
          },
          similarQuestions: [
            {
              questionName: "Cheapest Flights Within K Stops",
              url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Advanced Traversal & Structural Analysis",
      problems: [
        {
          name: "Course Schedule",
          description:
            "Determine if all courses can be completed given prerequisite dependencies.",
          exampleTestCase: {
            input: "numCourses = 2, prerequisites = [[1,0],[0,1]]",
            output: "false",
          },
          hints: [
            "This problem is equivalent to asking: 'Is the given directed graph a Directed Acyclic Graph (DAG)?'. If there's a cycle, you can't complete the courses.",
            "You can detect a cycle using DFS. Keep track of three states for each node: unvisited, visiting (in the current recursion stack), and visited (finished exploring from this node). If your DFS encounters a node that is currently in the 'visiting' state, you've found a cycle.",
            "Alternatively, use Kahn's algorithm (BFS-based). Calculate the in-degree of all nodes. Add all nodes with an in-degree of 0 to a queue. Process the queue, and for each node you 'take', decrement the in-degree of its neighbors. If a neighbor's in-degree becomes 0, add it to the queue. If the number of courses you 'take' is less than `numCourses`, there was a cycle.",
          ],
          followUp: [
            "If it is possible to finish all courses, how would you modify the algorithm to return one valid ordering of the courses? (This is 'Course Schedule II').",
          ],
          topicHints: [
            "Topological Sort",
            "DAG (Directed Acyclic Graph)",
            "Cycle Detection",
            "DFS",
            "BFS",
          ],
          tags: ["Graph Theory"],
          questionLink: {
            questionName: "Course Schedule",
            url: "https://leetcode.com/problems/course-schedule/",
          },
          similarQuestions: [
            {
              questionName: "Course Schedule II",
              url: "https://leetcode.com/problems/course-schedule-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Alien Dictionary",
          description:
            "Derive letter ordering from lexicographically sorted alien language words. 👽",
          exampleTestCase: {
            input: 'words = ["wrt","wrf","er","ett","rftt"]',
            output: '"wertf"',
          },
          hints: [
            "The sorted list of words gives you pairwise character relationships. For example, if 'wrt' comes before 'wrf', it implies 't' comes before 'f'.",
            "Build a directed graph where the characters are nodes. An edge `u -> v` means character `u` must come before character `v`. Compare adjacent words in the list to find these edges.",
            'Be careful: you only get one piece of information from the first differing character between two adjacent words. `("abc", "abd")` tells you `c -> d`. `("abc", "ab")` is an invalid ordering.',
            "Once the graph is built, the problem is to find a linear ordering of the nodes that respects the directed edges. This is a topological sort.",
          ],
          followUp: [
            "What are the cases where a valid alien alphabet order cannot be determined? How does your algorithm detect this?",
          ],
          topicHints: [
            "Topological Sort",
            "DAG (Directed Acyclic Graph)",
            "String Comparison",
          ],
          tags: ["Graph Theory", "Strings", "Advanced Algorithms"],
          questionLink: {
            questionName: "Alien Dictionary",
            url: "https://leetcode.com/problems/alien-dictionary/",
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
          name: "Strongly Connected Components (Kosaraju's)",
          description:
            "Find strongly connected components using a two-pass DFS approach.",
          exampleTestCase: {
            input: "V=5, Edges: (1,0), (0,2), (2,1), (0,3), (3,4)",
            output: "[[0, 1, 2], [3], [4]]",
          },
          hints: [
            "**Pass 1**: Run a DFS on the original graph. Keep track of the 'finishing time' of each vertex (e.g., by adding it to a stack or list after its recursive call finishes).",
            "**Pass 2**: Compute the transpose of the graph (reverse all edges).",
            "**Pass 3**: Run DFS on the transposed graph, but process the vertices in the reverse order of their finishing times from Pass 1. Each tree in the DFS forest of this pass is one SCC.",
          ],
          followUp: [
            "What is the intuition behind why processing nodes in reverse post-order on the transposed graph correctly identifies the SCCs?",
          ],
          topicHints: [
            "Strongly Connected Components",
            "Kosaraju's Algorithm",
            "DFS",
            "Stack",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Implementation"],
          questionLink: {
            questionName: "Strongly Connected Components (Kosaraju's Algo)",
            url: "https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1",
          },
          similarQuestions: [
            {
              questionName: "Critical Connections in a Network",
              url: "https://leetcode.com/problems/critical-connections-in-a-network/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Strongly Connected Components (Tarjan's)",
          description:
            "Find SCCs using a single-pass DFS with low-link values.",
          exampleTestCase: {
            input: "V=5, Edges: (1,0), (0,2), (2,1), (0,3), (3,4)",
            output: "[[0, 1, 2], [3], [4]]",
          },
          hints: [
            "This is a complex single-pass DFS. You'll need to maintain discovery times and 'low-link' values for each node.",
            "The `low-link` value of a node `u` is the lowest discovery time reachable from `u` (including itself) through its DFS subtree.",
            "Use a stack to keep track of the nodes in the current traversal path.",
            "A node `u` is the root of an SCC if its `discovery_time == low_link_value`. When this condition is met, you can pop nodes from the stack until `u` is popped; all these popped nodes form one SCC.",
          ],
          followUp: [
            "Explain the roles of the 'discovery time' and 'low-link' value in Tarjan's algorithm.",
          ],
          topicHints: [
            "Strongly Connected Components",
            "Tarjan's Algorithm",
            "DFS",
            "Stack",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Implementation"],
          questionLink: {
            questionName:
              "Tarjan's Algorithm to find Strongly Connected Components",
            url: "https://www.geeksforgeeks.org/tarjans-algorithm-to-find-strongly-connected-components/",
          },
          similarQuestions: [
            {
              questionName: "Critical Connections in a Network",
              url: "https://leetcode.com/problems/critical-connections-in-a-network/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Articulation Points (Cut Vertices)",
          description:
            "Find vertices whose removal would disconnect the graph.",
          exampleTestCase: {
            input: "V=5, Edges: (1,0), (0,2), (2,1), (0,3), (3,4)",
            output: "[0, 3]",
          },
          hints: [
            "This problem is very similar to finding bridges and uses a similar DFS-based approach with discovery times and low-link values.",
            "A non-root node `u` is an articulation point if it has a child `v` such that no node in the subtree of `v` has a back edge to an ancestor of `u`.",
            "This condition can be checked with low-link values: `low[v] >= discovery_time[u]`.",
            "The root of the DFS tree is a special case. It's an articulation point if and only if it has more than one child in the DFS tree.",
          ],
          followUp: [
            "How does the condition for a node u being an articulation point differ for the root of the DFS tree versus a non-root node?",
          ],
          topicHints: [
            "Articulation Points",
            "Bridges",
            "Tarjan's Algorithm",
            "DFS",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Articulation Point - I",
            url: "https://www.geeksforgeeks.org/problems/articulation-point-1/1",
          },
          similarQuestions: [
            {
              questionName: "Critical Connections in a Network",
              url: "https://leetcode.com/problems/critical-connections-in-a-network/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Bridges in a Graph",
          description: "Find edges whose removal would disconnect the graph.",
          exampleTestCase: {
            input: "n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]",
            output: "[[1,3]]",
          },
          hints: [
            "An edge `(u, v)` (where `v` is a child of `u` in a DFS tree) is a bridge if there are no 'back edges' from the subtree of `v` to `u` or any of its ancestors.",
            "This can be solved using a single DFS traversal, similar to Tarjan's algorithm for SCCs. You need to keep track of the 'discovery time' of each node and a 'low-link' value.",
            "The low-link value for a node `v` is the lowest discovery time reachable from `v`.",
            "The condition for `(u, v)` being a bridge is `low[v] > discovery_time[u]`. This means the earliest reachable node from `v` is `v` itself, so it has no other way back up the tree except through the edge `(u,v)`.",
          ],
          followUp: [
            "What is the difference between a bridge and an articulation point? Can an edge be a bridge without either of its endpoints being an articulation point?",
          ],
          topicHints: [
            "Bridges",
            "Articulation Points",
            "Tarjan's Algorithm",
            "DFS",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Bridge edge in a graph",
            url: "https://www.geeksforgeeks.org/problems/bridge-edge-in-a-graph/1",
          },
          similarQuestions: [
            {
              questionName: "Critical Connections in a Network",
              url: "https://leetcode.com/problems/critical-connections-in-a-network/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Critical Connections in a Network",
          description:
            "Find all bridges whose removal would disconnect the network.",
          exampleTestCase: {
            input: "n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]",
            output: "[[1,3]]",
          },
          hints: [
            "This is a direct application of a bridge-finding algorithm.",
            "Use a DFS traversal. Maintain an array for discovery times and an array for low-link values for each node.",
            "An edge from parent `u` to child `v` is a critical connection if `low_link[v] > discovery_time[u]`.",
          ],
          followUp: [
            "Explain the concept of 'low-link' value and how the condition discovery[u] < low[v] identifies a bridge.",
          ],
          topicHints: [
            "Bridges",
            "Articulation Points",
            "Tarjan's Algorithm",
            "DFS",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Critical Connections in a Network",
            url: "https://leetcode.com/problems/critical-connections-in-a-network/",
          },
          similarQuestions: [
            {
              questionName: "Articulation Point - I",
              url: "https://www.geeksforgeeks.org/problems/articulation-point-1/1",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Euler Path and Euler Circuit",
          description:
            "Find a path/circuit that visits every edge exactly once.",
          exampleTestCase: {
            input: "V=4, Edges: (0,1), (0,2), (1,2), (2,3)",
            output: "Path exists: [3, 2, 0, 1, 2] (one possibility)",
          },
          hints: [
            "First, check the necessary conditions for an Euler path/circuit to exist. This depends on the degrees of the vertices.",
            "For an undirected graph, a circuit exists if all vertices have an even degree. A path exists if there are exactly zero or two vertices with an odd degree.",
            "Hierholzer's algorithm is a standard way to find the path. Start a DFS from an appropriate starting node.",
            "During the DFS, after visiting all neighbors of a node `u`, add `u` to the *front* of your result list. This post-order processing correctly constructs the path. You must also remove edges as you traverse them to avoid reuse.",
          ],
          followUp: [
            "What are the conditions on vertex degrees for an undirected graph to have an Euler path? What about an Euler circuit?",
            "How do these conditions change for a directed graph?",
          ],
          topicHints: ["Euler Path", "Euler Circuit", "DFS", "Graph Traversal"],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Eulerian Path in an Undirected Graph",
            url: "https://www.geeksforgeeks.org/problems/eulerian-path-in-an-undirected-graph/1",
          },
          similarQuestions: [
            {
              questionName: "Reconstruct Itinerary",
              url: "https://leetcode.com/problems/reconstruct-itinerary/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Hamiltonian Path and Cycle",
          description:
            "Find a path/cycle that visits every vertex exactly once.",
          exampleTestCase: {
            input: "V=5, Edges: (0,1), (1,2), (2,3), (3,4), (4,0), (0,2)",
            output: "Cycle exists: [0, 1, 2, 3, 4, 0]",
          },
          hints: [
            "Unlike the Euler path, there is no simple condition to check for a Hamiltonian path. This problem is NP-complete.",
            "The solution involves trying all possibilities, which points to backtracking.",
            "Start a search at a vertex. Recursively explore its neighbors, keeping track of the current path and a `visited` set.",
            "If the path length becomes equal to the number of vertices in the graph, you have found a Hamiltonian path. If the last node in this path can connect back to the first, you've found a cycle. If you hit a dead end, backtrack.",
          ],
          followUp: [
            "Why is finding a Hamiltonian path so much harder than finding an Euler path?",
          ],
          topicHints: [
            "Hamiltonian Path",
            "Hamiltonian Cycle",
            "Backtracking",
            "Recursion",
            "Traveling Salesman Problem (TSP)",
          ],
          tags: ["Graph Theory", "Backtracking", "Advanced Algorithms"],
          questionLink: {
            questionName: "Hamiltonian Path",
            url: "https://www.geeksforgeeks.org/problems/hamiltonian-path2522/1",
          },
          similarQuestions: [
            {
              questionName: "Traveling Salesman Problem",
              url: "https://www.geeksforgeeks.org/traveling-salesman-problem-tsp-implementation/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Minimum Spanning Trees (MST)",
      problems: [
        {
          name: "Prim's Algorithm",
          description:
            "Build an MST by iteratively adding the minimum-weight edge connecting a tree to a non-tree vertex.",
          exampleTestCase: {
            input: "A weighted, connected, undirected graph.",
            output: "The set of edges in the MST and their total weight.",
          },
          hints: [
            "Prim's algorithm grows a single tree. It's similar to Dijkstra's.",
            "You need a priority queue to store edges that connect the current tree to vertices outside the tree. Prioritize by the smallest edge weight.",
            "You also need a `visited` set to track nodes already in your MST.",
            "Start with an arbitrary node. Add all its edges to the priority queue. In a loop, extract the minimum-weight edge from the PQ. If it connects to an unvisited node, add that edge to your MST, mark the new node as visited, and add all of its outgoing edges to the PQ.",
          ],
          followUp: [
            "Explain how a priority queue (min-heap) is used to make Prim's algorithm efficient.",
          ],
          topicHints: [
            "Prim's Algorithm",
            "MST (Minimum Spanning Tree)",
            "Greedy",
            "Priority Queue",
            "Min-Heap",
          ],
          tags: ["Graph Theory", "Greedy", "Heaps", "Implementation"],
          questionLink: {
            questionName: "Minimum Spanning Tree",
            url: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
          },
          similarQuestions: [
            {
              questionName: "Min Cost to Connect All Points",
              url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Kruskal's Algorithm",
          description:
            "Build an MST by processing edges in weight order, avoiding cycles.",
          exampleTestCase: {
            input: "A weighted, connected, undirected graph.",
            output: "The set of edges in the MST and their total weight.",
          },
          hints: [
            "Kruskal's algorithm builds a 'forest' of trees that gradually merge into one.",
            "The first step is to sort all edges in the graph by weight in non-decreasing order.",
            "You need a way to efficiently check if adding an edge will form a cycle. A Union-Find data structure is perfect for this.",
            "Iterate through the sorted edges. For each edge `(u, v)`, if `u` and `v` are not already in the same set (`find(u) != find(v)`), add this edge to your MST and perform a `union(u, v)`.",
          ],
          followUp: [
            "Explain the role of the Union-Find data structure in Kruskal's algorithm.",
          ],
          topicHints: [
            "Kruskal's Algorithm",
            "MST (Minimum Spanning Tree)",
            "Greedy",
            "Union-Find",
            "Sorting",
          ],
          tags: ["Graph Theory", "Greedy", "Sorting", "Implementation"],
          questionLink: {
            questionName: "Minimum Spanning Tree",
            url: "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
          },
          similarQuestions: [
            {
              questionName: "Connecting Cities with Minimum Cost",
              url: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Minimum Spanning Tree",
          description:
            "Find the minimum weight subset of edges that connects all vertices.",
          exampleTestCase: {
            input: "n = 3, connections = [[1,2,5],[1,3,6],[2,3,1]]",
            output: "6",
          },
          hints: [
            "This problem asks for the minimum cost to connect a graph. This is the definition of an MST.",
            "You can use either Prim's or Kruskal's algorithm.",
            "Consider the constraints. If the number of edges is much larger than the number of vertices (dense graph), Prim's is often better. If the graph is sparse, Kruskal's is often better.",
          ],
          followUp: [
            "Is the Minimum Spanning Tree of a graph always unique? If not, under what condition is it unique?",
          ],
          topicHints: [
            "MST (Minimum Spanning Tree)",
            "Kruskal's Algorithm",
            "Prim's Algorithm",
            "Greedy",
          ],
          tags: ["Graph Theory", "Greedy"],
          questionLink: {
            questionName: "Connecting Cities with Minimum Cost",
            url: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/",
          },
          similarQuestions: [
            {
              questionName: "Min Cost to Connect All Points",
              url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Connecting Cities with Minimum Cost",
          description:
            "Find the minimum cost to connect all cities such that every city is reachable.",
          exampleTestCase: {
            input: "n = 3, connections = [[1,2,5],[1,3,6],[2,3,1]]",
            output: "6",
          },
          hints: [
            "This is a classic Minimum Spanning Tree (MST) problem. You are given the edges and their costs and asked for the minimum cost to connect all nodes.",
            "Kruskal's algorithm is a very natural fit. Sort all the connections by cost.",
            "Use a Union-Find data structure to build the MST. Iterate through the sorted connections, adding an edge if it connects two previously disconnected components.",
            "Keep track of the number of edges added. If you successfully add `n-1` edges, the graph is connected. The sum of the costs of these edges is your answer. If you can't add `n-1` edges, the graph cannot be fully connected.",
          ],
          followUp: [
            "Explain how Kruskal's algorithm, using a Union-Find data structure, greedily builds the MST and ensures no cycles are formed.",
          ],
          topicHints: [
            "MST (Minimum Spanning Tree)",
            "Kruskal's Algorithm",
            "Prim's Algorithm",
            "Union-Find",
          ],
          tags: ["Graph Theory", "Greedy"],
          questionLink: {
            questionName: "Connecting Cities with Minimum Cost",
            url: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/",
          },
          similarQuestions: [
            {
              questionName: "Min Cost to Connect All Points",
              url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Min Cost to Connect All Points",
          description:
            "Connect all points with the minimum Manhattan distance cost.",
          exampleTestCase: {
            input: "points = [[0,0],[2,2],[3,10],[5,2],[7,0]]",
            output: "20",
          },
          hints: [
            "This is another MST problem. The nodes are the points. What are the edges?",
            "The graph is a complete graph: every point can be considered connected to every other point. The weight of the edge between any two points is their Manhattan distance.",
            "Since the graph is dense (O(n²) edges), Prim's algorithm is often more efficient than Kruskal's (which would require sorting all O(n²) edges).",
            "Start with one point. In each step, find the minimum cost edge connecting a point inside your MST to a point outside of it, and add that point to the MST. Repeat until all points are included. A priority queue can make this efficient.",
          ],
          followUp: [
            "Why is Prim's algorithm generally more efficient than Kruskal's algorithm for dense graphs?",
          ],
          topicHints: [
            "MST (Minimum Spanning Tree)",
            "Prim's Algorithm",
            "Kruskal's Algorithm",
            "Union-Find",
          ],
          tags: ["Graph Theory", "Greedy", "Computational Geometry"],
          questionLink: {
            questionName: "Min Cost to Connect All Points",
            url: "https://leetcode.com/problems/min-cost-to-connect-all-points/",
          },
          similarQuestions: [
            {
              questionName: "Connecting Cities With Minimum Cost",
              url: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Network Flow and Matching",
      problems: [
        {
          name: "Ford-Fulkerson Algorithm",
          description:
            "Find the maximum flow from a source to a sink in a capacity network.",
          exampleTestCase: {
            input: "A graph with capacities, a source s, and a sink t.",
            output: "The maximum flow value.",
          },
          hints: [
            "The core idea is to repeatedly find a path from the source to the sink that has available capacity (an 'augmenting path').",
            "You'll need to maintain a 'residual graph' which represents the remaining capacity of edges. When you push flow along an edge `u -> v`, its capacity decreases, and the capacity of its reverse edge `v -> u` increases.",
            "A simple way to find an augmenting path is to run a BFS or DFS on the residual graph to see if the sink is reachable from the source.",
            "The loop continues: find an augmenting path, calculate the max flow you can push through it (the 'bottleneck capacity'), add this flow to your total, and update the residual graph. Stop when no more augmenting paths can be found.",
          ],
          followUp: [
            "Explain what an 'augmenting path' and a 'residual graph' are in the context of Ford-Fulkerson.",
            "The runtime of Ford-Fulkerson depends on the capacities if they are integers. Explain why.",
          ],
          topicHints: [
            "Network Flow",
            "Max-Flow Min-Cut",
            "Ford-Fulkerson Algorithm",
            "Edmonds-Karp Algorithm",
            "DFS",
            "BFS",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Implementation"],
          questionLink: {
            questionName: "Find Maximum Flow",
            url: "https://www.geeksforgeeks.org/problems/find-maximum-flow/1",
          },
          similarQuestions: [
            {
              questionName: "Maximum Bipartite Matching",
              url: "https://www.geeksforgeeks.org/problems/maximum-bipartite-matching/1",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Edmonds-Karp Algorithm",
          description:
            "Implement Ford-Fulkerson using BFS for finding the shortest augmenting paths.",
          exampleTestCase: {
            input: "Same as Ford-Fulkerson",
            output: "Same as Ford-Fulkerson",
          },
          hints: [
            "This is a specific implementation of the Ford-Fulkerson method.",
            "The only difference is that when you search for an augmenting path in the residual graph, you *must* use Breadth-First Search (BFS).",
            "Using BFS guarantees that you always find the augmenting path with the fewest number of edges.",
          ],
          followUp: [
            "How does using BFS to find the augmenting path improve upon using DFS? What does it guarantee about the algorithm's runtime that the generic Ford-Fulkerson does not?",
          ],
          topicHints: [
            "Network Flow",
            "Max-Flow Min-Cut",
            "Ford-Fulkerson Algorithm",
            "Edmonds-Karp Algorithm",
            "BFS",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Implementation"],
          questionLink: {
            questionName: "Find Maximum Flow",
            url: "https://www.geeksforgeeks.org/problems/find-maximum-flow/1",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Network Flow (Max-Flow Min-Cut)",
          description:
            "Find the maximum possible flow from a source to a sink.",
          exampleTestCase: {
            input: "A graph with capacities, a source s, and a sink t.",
            output: "The maximum flow value.",
          },
          hints: [
            "This is a classic max-flow problem.",
            "You need to implement an algorithm like Ford-Fulkerson or Edmonds-Karp.",
            "The max-flow min-cut theorem states that the maximum flow from a source `s` to a sink `t` is equal to the minimum capacity of an `s-t` cut.",
          ],
          followUp: [
            "What is an s-t cut?",
            "Explain the intuition behind the max-flow min-cut theorem.",
          ],
          topicHints: [
            "Network Flow",
            "Max-Flow Min-Cut",
            "Ford-Fulkerson Algorithm",
            "Edmonds-Karp Algorithm",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Find Maximum Flow",
            url: "https://www.geeksforgeeks.org/problems/find-maximum-flow/1",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Min-Cut Max-Flow Theorem Applications",
          description:
            "Apply max-flow min-cut duality to solve optimization problems.",
          exampleTestCase: {
            input:
              "An image segmentation problem where pixels must be assigned to foreground or background with certain costs.",
            output: "The minimum cost segmentation.",
          },
          hints: [
            "Many problems that ask for a minimum-cost partition can be modeled as a min-cut problem.",
            "The key is to construct the graph correctly. Typically, you have a source `S` representing one choice (e.g., foreground) and a sink `T` representing the other (e.g., background).",
            "Nodes represent the items to be partitioned (e.g., pixels).",
            "Edge capacities represent the 'cost' of making a certain choice or the 'penalty' for separating two nodes that should be together. The min-cut will find the lowest-cost way to separate S from T.",
          ],
          followUp: [
            "How would you model a simple image segmentation problem as a min-cut problem?",
          ],
          topicHints: ["Max-Flow Min-Cut", "Network Flow", "Project Selection"],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Custom Conceptual Question",
            url: "",
          },
          similarQuestions: [
            {
              questionName: "Project Selection Problem",
              url: "https://www.geeksforgeeks.org/project-selection-problem/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Min-Cut Max-Flow Theorem",
          description:
            "Apply the max-flow min-cut theorem to solve optimization problems.",
          exampleTestCase: {
            input: "A flow network with a calculated max flow of 23.",
            output:
              "The minimum s-t cut in the network will also have a capacity of 23.",
          },
          hints: [
            "This is a theoretical concept. The key is understanding the duality.",
            "A cut is a partition of the vertices into two sets, one containing the source and one containing the sink. The capacity of the cut is the sum of capacities of edges going from the source's side to the sink's side.",
            "The theorem provides a proof of optimality for max-flow algorithms. When no more augmenting paths can be found, the set of reachable nodes from the source in the residual graph forms one side of a min-cut.",
          ],
          followUp: [
            "How can you find the edges that constitute a minimum cut after running a max-flow algorithm like Edmonds-Karp?",
          ],
          topicHints: ["Max-Flow Min-Cut", "Network Flow"],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Custom Conceptual Question",
            url: "",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Project Selection Problem",
          description:
            "Select projects to maximize profit given dependencies and costs.",
          exampleTestCase: {
            input:
              "Projects A (profit 10), B (profit 20), C (cost 15). Dependencies: A requires C.",
            output: "Max profit is 20 (select B only).",
          },
          hints: [
            "This can be modeled as a minimum cut problem in a flow network, which is equivalent to a maximum flow problem.",
            "Create a source `S` and a sink `T`. For every project with a positive profit `P`, create an edge from `S` to the project node with capacity `P`.",
            "For every project with a cost `C`, create an edge from the project node to `T` with capacity `C`.",
            "For a dependency 'A requires B', add an edge from node A to node B with infinite capacity.",
            "The maximum profit is `(Total Profit of all profitable projects) - (Max Flow / Min Cut)`.",
          ],
          followUp: [
            "Explain the intuition behind why `Total Profit - Min Cut` gives the maximum achievable profit.",
          ],
          topicHints: ["Project Selection", "Network Flow", "Max-Flow Min-Cut"],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Project Selection Problem",
            url: "https://www.geeksforgeeks.org/project-selection-problem/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Maximum Bipartite Matching",
          description:
            "Find the maximum matching in a bipartite graph using augmenting paths.",
          exampleTestCase: {
            input:
              "A bipartite graph with applicants {1,2,3} and jobs {A,B,C}. Edges: (1,A), (1,B), (2,B), (3,C).",
            output: "3. A valid matching is (1,A), (2,B), (3,C).",
          },
          hints: [
            "This can be solved with a Advanced Topic DFS approach. For each node on one side of the partition (e.g., applicants), try to find a match for it on the other side.",
            "The DFS function `can_match(applicant)` tries to find a job for that applicant. It iterates through the applicant's preferred jobs. If a job is available, take it.",
            "If a job is taken by another applicant, `applicant_B`, recursively see if `applicant_B` can find a *different* job. If so, you've found an 'augmenting path' and can increase the matching size.",
            "Alternatively, this problem can be converted to a max-flow problem.",
          ],
          followUp: [
            "Explain how this problem can be modeled as a maximum flow problem. What do the source, sink, capacities, and flow represent?",
          ],
          topicHints: [
            "Bipartite Matching",
            "Network Flow",
            "Max-Flow Min-Cut",
            "Ford-Fulkerson Algorithm",
            "Augmenting Path",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Maximum Bipartite Matching",
            url: "https://www.geeksforgeeks.org/problems/maximum-bipartite-matching/1",
          },
          similarQuestions: [
            {
              questionName: "Is Graph Bipartite?",
              url: "https://leetcode.com/problems/is-graph-bipartite/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Bipartite Matching",
          description: "Find the maximum matching in a bipartite graph.",
          exampleTestCase: {
            input: "V=6, Edges connecting {0,1,2} to {3,4,5}.",
            output: "The size of the maximum matching.",
          },
          hints: [
            "A matching is a subset of edges where no two edges share a vertex. The goal is to maximize the size of this subset.",
            "The core idea is finding 'augmenting paths' - paths that alternate between edges not in the matching and edges in the matching, starting and ending with unmatched vertices.",
            "Flipping the edges along an augmenting path increases the size of the matching by one.",
            "Algorithms like Hopcroft-Karp or simply using a DFS/BFS-based augmenting path search (or converting to max-flow) can solve this.",
          ],
          followUp: [
            "What is Konig's theorem and how does it relate the size of a maximum matching to the size of a minimum vertex cover in a bipartite graph?",
          ],
          topicHints: [
            "Bipartite Matching",
            "Network Flow",
            "Max-Flow Min-Cut",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Maximum Bipartite Matching",
            url: "https://www.geeksforgeeks.org/problems/maximum-bipartite-matching/1",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Hungarian Algorithm",
          description:
            "Solve the assignment problem with a minimum cost perfect matching.",
          exampleTestCase: {
            input:
              "A cost matrix where cost[i][j] is the cost of assigning worker i to job j.",
            output: "The minimum total cost and the corresponding assignment.",
          },
          hints: [
            "This is a classic but complex algorithm, not typically asked for full implementation in interviews, but the concept is good to know.",
            "The algorithm involves reducing the cost matrix by subtracting row and column minimums.",
            "It then tries to find the maximum number of independent zeros in the matrix.",
            "If the number of independent zeros equals the matrix size, an optimal assignment is found. Otherwise, it further modifies the matrix by covering zeros with lines and finding the minimum uncovered value to create more zeros, and repeats.",
          ],
          followUp: [
            "What is the difference between the maximum bipartite matching problem and the assignment problem that the Hungarian algorithm solves?",
          ],
          topicHints: [
            "Hungarian Algorithm",
            "Bipartite Matching",
            "Job Assignment",
          ],
          tags: ["Graph Theory", "Advanced Algorithms", "Math"],
          questionLink: {
            questionName: "Hungarian Algorithm for Assignment Problem",
            url: "https://www.geeksforgeeks.org/hungarian-algorithm-for-assignment-problem-set-1-introduction/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "2-SAT Problem",
          description:
            "Solve Boolean satisfiability with 2 literals per clause using graph algorithms.",
          exampleTestCase: {
            input: "Clauses (x₁ ∨ x₂), (¬x₁ ∨ ¬x₂), (x₁ ∨ ¬x₂)",
            output: "true (Assignment: x₁=true, x₂=false)",
          },
          hints: [
            "The key is to convert each clause into two implications. A clause `(a ∨ b)` is logically equivalent to `(¬a ⇒ b)` and `(¬b ⇒ a)`.",
            "Build an 'implication graph' with `2N` nodes, one for each variable and one for its negation (e.g., `x₁`, `¬x₁`, `x₂`, `¬x₂`, ...).",
            "For each implication `p ⇒ q`, add a directed edge from node `p` to node `q`.",
            "The formula is unsatisfiable if and only if there is some variable `x` such that `x` and `¬x` are in the same Strongly Connected Component (SCC) of the implication graph. You can find SCCs using Tarjan's or Kosaraju's algorithm.",
          ],
          followUp: [
            "Explain how finding SCCs in the implication graph helps solve the problem. What does it mean if x and ¬x are in the same SCC?",
          ],
          topicHints: [
            "2-SAT",
            "Strongly Connected Components",
            "Tarjan's Algorithm",
            "Kosaraju's Algorithm",
          ],
          tags: ["Graph Theory", "Advanced Algorithms"],
          questionLink: {
            questionName: "Giant Pizza",
            url: "https://codeforces.com/problemset/problem/1475/F",
          },
          similarQuestions: [
            {
              questionName: "Course Schedule",
              url: "https://leetcode.com/problems/course-schedule/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
