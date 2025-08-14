export const rawData = [
  {
    supercategory: "Core Concepts",
    category: "Digit Manipulation",
    description: "Techniques for processing numbers digit by digit.",
    tips: [
      "Modulo (%) and division (/) are your best friends.",
      "Watch out for integer overflow with large numbers.",
      "Handle negative numbers and the zero case explicitly.",
    ],
    problems: [
      {
        name: "Extracting and Manipulating Digits",
        description:
          "Given a non-negative integer, write a function that returns the sum of its even digits and the count of its odd digits.",
        exampleTestCase: {
          input: "n = 12345",
          output:
            "A pair or tuple (6, 3), where 6 is the sum of even digits (2+4) and 3 is the count of odd digits (1, 3, 5).",
        },
        followUp: [
          "How would you modify the function to also handle negative numbers (e.g., by processing the absolute value)?",
          "What if the input number could be extremely large, exceeding standard integer types? How would you handle it?",
        ],
        topicHints: ["Modulo (%)", "Integer Division (//)", "Loops (while)"],
        tags: ["Implementation", "Math"],
        questionLink: {
          questionName: "Sum of odd and even digits",
          url: "https://www.geeksforgeeks.org/problems/sum-of-odd-and-even-digits3033/1",
        },
        similarQuestions: [
          {
            questionName: "Add Digits",
            url: "https://leetcode.com/problems/add-digits/",
          },
          {
            questionName: "Sum of Digits",
            url: "https://codeforces.com/problemset/problem/102/B",
          },
        ],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
    supercategory: "Core Concepts",
    category: "Bit Manipulation",
    description: "Directly manipulating the binary representation of numbers.",
    tips: [
      "Understand AND, OR, XOR, NOT, and bit shifts.",
      "Use XOR for finding unique elements or swapping without a temp variable.",
      "Left shift `<< 1` is equivalent to `* 2`, right shift `>> 1` is `/ 2`.",
    ],
    problems: [
      {
        name: "Bit Manipulation Intro",
        description: "Problems related to bit manipulation are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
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
        name: "Pattern Printing Intro",
        description: "Problems related to pattern printing are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
    supercategory: "Core Concepts",
    category: "Numerical Methods",
    description: "Algorithms for solving mathematical problems numerically.",
    tips: [
      "Understand concepts like root finding (Newton's method) and numerical integration.",
      "Be aware of precision errors in floating-point arithmetic.",
    ],
    problems: [
      {
        name: "Numerical Methods Intro",
        description: "Problems related to numerical methods are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Advanced Topic",
      },
    ],
  },
  {
    supercategory: "Core Concepts",
    category: "Computational Geometry",
    description: "Algorithms for geometric problems.",
    tips: [
      "Know how to represent points, lines, and polygons.",
      "The cross product is useful for determining orientation and calculating area.",
    ],
    problems: [
      {
        name: "Computational Geometry Intro",
        description:
          "Problems related to computational geometry are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Hard",
        prepPriority: "Advanced Topic",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Arrays",
    description: "The most fundamental data structure.",
    tips: [
      "Master two-pointer techniques.",
      "Sliding window is key for subarray/substring problems.",
      "Prefix sums can optimize range query problems.",
    ],
    problems: [
      {
        name: "Arrays Intro",
        description: "Problems related to arrays are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Linked List",
    description:
      "Linear data structures where elements are linked using pointers.",
    tips: [
      "Use a dummy head node to simplify edge cases (e.g., operations on the head).",
      "The fast and slow pointer technique is crucial for cycle detection and finding the middle element.",
    ],
    problems: [
      {
        name: "Linked List Intro",
        description: "Problems related to linked lists are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Strings",
    description: "Sequences of characters.",
    tips: [
      "Understand the time complexity of your language's string operations (some are O(n)).",
      "Hashing (Rabin-Karp) is powerful for substring search problems.",
    ],
    problems: [
      {
        name: "Strings Intro",
        description: "Problems related to strings are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Stacks and Queues",
    description:
      "Linear data structures with specific access patterns (LIFO and FIFO).",
    tips: [
      "Use stacks for problems involving matching parentheses, expression evaluation, or backtracking.",
      "Use queues for level-order traversals (BFS) and resource management.",
    ],
    problems: [
      {
        name: "Stacks and Queues Intro",
        description: "Problems related to stacks and queues are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Heap",
    description:
      "A tree-based data structure for priority queue implementation.",
    tips: [
      "Heaps are perfect for 'Top K' or 'Kth largest/smallest' problems.",
      "Understand the difference between min-heap and max-heap.",
    ],
    problems: [
      {
        name: "Heap Intro",
        description: "Problems related to heaps are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "2D Array and Matrices",
    description: "Grids of data.",
    tips: [
      "Practice in-place rotation and transposition.",
      "DFS and BFS are common for traversal and pathfinding problems on grids.",
    ],
    problems: [
      {
        name: "2D Array Intro",
        description:
          "Problems related to 2D arrays and matrices are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Interval Problems",
    description: "Problems involving ranges or intervals.",
    tips: [
      "Sorting intervals by their start or end points is almost always the first step.",
      "Master merging overlapping intervals.",
    ],
    problems: [
      {
        name: "Interval Problems Intro",
        description: "Problems related to intervals are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Greedy",
    description: "Making the locally optimal choice at each step.",
    tips: [
      "The main challenge is proving the greedy choice is globally optimal.",
      "Sorting the input is often a precursor to a greedy approach.",
    ],
    problems: [
      {
        name: "Greedy Algorithms Intro",
        description: "Problems related to greedy algorithms are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Recursion and Backtracking",
    description:
      "Solving problems by breaking them down into smaller instances.",
    tips: [
      "Clearly define your base case and recursive step.",
      "Backtracking is often used for permutation, combination, and subset problems.",
    ],
    problems: [
      {
        name: "Recursion Intro",
        description:
          "Problems related to recursion and backtracking are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Divide and Conquer",
    description: "Divide, solve subproblems, and combine results.",
    tips: [
      "Merge Sort and Quick Sort are classic examples.",
      "The Master Theorem can help analyze the time complexity of D&C algorithms.",
    ],
    problems: [
      {
        name: "Divide and Conquer Intro",
        description: "Problems related to divide and conquer are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Branch and Bound",
    description: "An optimization technique for finding optimal solutions.",
    tips: [
      "Often used for NP-hard problems like the Traveling Salesman Problem.",
      "It's a systematic search that prunes unpromising branches.",
    ],
    problems: [
      {
        name: "Branch and Bound Intro",
        description: "Problems related to branch and bound are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Hard",
        prepPriority: "Advanced Topic",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Sorting and Searching",
    description: "Fundamental algorithms for ordering and finding data.",
    tips: [
      "Know the time/space complexities of major sorting algorithms (Merge, Quick, Heap).",
      "Binary search is essential and applies to more than just sorted arrays.",
    ],
    problems: [
      {
        name: "Sorting and Searching Intro",
        description:
          "Problems related to sorting and searching are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Easy",
        prepPriority: "Core Concept",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Trees",
    description: "Hierarchical data structures.",
    tips: [
      "Master DFS (in-order, pre-order, post-order) and BFS (level-order) traversals.",
      "Understand the properties of different types of trees (BST, AVL, etc.).",
    ],
    problems: [
      {
        name: "Trees Intro",
        description: "Problems related to trees are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Data Structures",
    category: "Graphs",
    description: "Data structures representing networks of nodes and edges.",
    tips: [
      "Know how to represent a graph (adjacency list vs. matrix).",
      "Master BFS for shortest path in unweighted graphs and DFS for traversal and cycle detection.",
    ],
    problems: [
      {
        name: "Graphs Intro",
        description: "Problems related to graphs are coming soon.",
        exampleTestCase: { input: "N/A", output: "N/A" },
        followUp: [],
        topicHints: [],
        tags: [],
        difficultyLevel: "Medium",
        prepPriority: "Common Pattern",
      },
    ],
  },
  {
    supercategory: "Algorithmic Paradigms",
    category: "Dynamic Programming",
    description: "Breaking down problems into overlapping subproblems.",
    tips: [
      "Identify the optimal substructure and overlapping subproblems.",
      "Start with a top-down (memoization) approach, then try to convert it to bottom-up (tabulation).",
      "The state of your DP is the most important part to define correctly.",
    ],
    problems: [
      {
        name: "House Robber",
        description:
          "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money. The only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night. Given a list of non-negative integers representing the amount of money of each house, determine the maximum amount of money you can rob tonight without alerting the police.",
        exampleTestCase: {
          input: "nums = [1,2,3,1]",
          output: "4 (Rob house 1 and 3, which sums up to 1 + 3 = 4)",
        },
        followUp: [
          "What if the houses are arranged in a circle, meaning the first house is adjacent to the last one?",
          "How would you return the houses that were robbed, not just the maximum amount?",
        ],
        topicHints: ["DP on Arrays", "Greedy Approach"],
        tags: ["DP", "Arrays", "Greedy"],
        questionLink: {
          questionName: "House Robber",
          url: "https://leetcode.com/problems/house-robber/",
        },
        similarQuestions: [],
        difficultyLevel: "Easy",
        prepPriority: "Common Pattern",
      },
    ],
    subcategories: [
      {
        name: "DP on Strings",
        problems: [
          {
            name: "Longest Common Subsequence",
            description:
              "Given two strings `text1` and `text2`, return the length of their longest common subsequence. If there is no common subsequence, return 0.",
            exampleTestCase: {
              input: "text1 = 'abcde', text2 = 'ace'",
              output: "3 ('ace' is a common subsequence)",
            },
            followUp: [
              "How would you print the actual longest common subsequence, not just its length?",
              "What if you need to find the longest common substring (a contiguous sequence of characters) instead?",
            ],
            topicHints: ["DP on Strings", "2D Array DP"],
            tags: ["DP", "Strings"],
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
                questionName: "Longest Palindromic Subsequence",
                url: "https://leetcode.com/problems/longest-palindromic-subsequence/",
              },
            ],
            difficultyLevel: "Medium",
            prepPriority: "Common Pattern",
          },
        ],
      },
    ],
  },
];
