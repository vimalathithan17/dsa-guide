export const divideData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Divide and Conquer",
  description: "Divide, solve subproblems, and combine results.",
  tips: [
    "Merge Sort and Quick Sort are classic examples.",
    "The Master Theorem can help analyze the time complexity of D&C algorithms.",
  ],
  problems: [
    {
      name: "Binary Search",
      description:
        "Given a sorted array of integers `nums` and an integer `target`, return the index of `target` if it is in `nums`, or -1 otherwise. The algorithm must be O(log n) runtime complexity.",
      exampleTestCase: {
        input: "nums = [-1,0,3,5,9,12], target = 9",
        output: "4",
      },
      hints: [
        "The core idea is to repeatedly divide the search interval in half.",
        "Maintain two pointers, `left` and `right`, to define the current search space.",
        "Calculate the middle index `mid = left + (right - left) / 2`. Compare `nums[mid]` with the `target`.",
        "If `nums[mid]` is less than the target, you can discard the left half. If it's greater, discard the right half. Adjust the `left` or `right` pointer accordingly.",
      ],
      followUp: [
        "How would you modify binary search to find the *first* or *last* occurrence of a target if duplicates are present?",
        "What if the array is sorted but rotated (e.g., `[4,5,6,7,0,1,2]`)? How would you find an element in it?",
      ],
      topicHints: ["Binary Search", "Divide and Conquer", "Searching"],
      tags: ["Arrays", "Searching", "Divide and Conquer"],
      questionLink: {
        questionName: "Binary Search",
        url: "https://leetcode.com/problems/binary-search/",
      },
      similarQuestions: [
        {
          questionName: "Search in Rotated Sorted Array",
          url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
        },
        {
          questionName:
            "Find First and Last Position of Element in Sorted Array",
          url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
    },
    {
      name: "Pow(x, n)",
      description:
        "Implement `pow(x, n)`, which calculates x raised to the power n (xⁿ). Your solution should be efficient for large values of n, avoiding the O(n) complexity of a simple loop.",
      exampleTestCase: {
        input: "x = 2.00000, n = 10",
        output: "1024.00000",
      },
      hints: [
        "Think about the relationship between xⁿ and xⁿᐟ².",
        "If n is even, xⁿ = (xⁿᐟ²)². If n is odd, xⁿ = x * (xⁿᐟ²)².",
        "This structure suggests a recursive solution. What is the base case for the recursion?",
        "Remember to handle negative exponents. x⁻ⁿ = 1 / xⁿ.",
      ],
      followUp: [
        "How does your implementation handle negative exponents and edge cases like n = 0 or x = 1?",
        "Can you implement this iteratively instead of recursively? What are the trade-offs?",
      ],
      topicHints: [
        "Recursion",
        "Binary Exponentiation",
        "Divide and Conquer",
        "Math",
      ],
      tags: ["Math", "Recursion", "Divide and Conquer"],
      questionLink: {
        questionName: "Pow(x, n)",
        url: "https://leetcode.com/problems/powx-n/",
      },
      similarQuestions: [
        {
          questionName: "Sqrt(x)",
          url: "https://leetcode.com/problems/sqrtx/",
        },
        {
          questionName: "Modular Exponentiation for Large Numbers",
          url: "https://www.geeksforgeeks.org/problems/modular-exponentiation-for-large-numbers5537/1",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
    },
    {
      name: "Merge Sort",
      description:
        "Implement the Merge Sort algorithm to sort an array of integers. The algorithm should divide the array into two halves, recursively sort them, and then merge the two sorted halves.",
      exampleTestCase: {
        input: "nums = [5,2,3,1]",
        output: "[1,2,3,5]",
      },
      hints: [
        "This is a classic divide and conquer algorithm. The 'divide' step is to split the array into two halves.",
        "The 'conquer' step is to recursively call the sort function on the two halves. The base case for the recursion is an array with zero or one element.",
        "The 'combine' step is the most important: you need a `merge` function that takes two sorted arrays and combines them into a single sorted array.",
        "The `merge` function can be implemented by using two pointers, one for each sorted half, and comparing elements to build the new sorted array.",
      ],
      followUp: [
        "Can Merge Sort be implemented in-place? What are the space complexity implications?",
        "Merge Sort is a 'stable' sort. What does this mean, and why is this property useful?",
      ],
      topicHints: [
        "Merge Sort",
        "Divide and Conquer",
        "Sorting",
        "Recursion",
        "Merging",
      ],
      tags: [
        "Arrays",
        "Sorting",
        "Divide and Conquer",
        "Recursion",
        "Implementation",
      ],
      questionLink: {
        questionName: "Sort an Array",
        url: "https://leetcode.com/problems/sort-an-array/",
      },
      similarQuestions: [
        {
          questionName: "Merge Two Sorted Lists",
          url: "https://leetcode.com/problems/merge-two-sorted-lists/",
        },
        {
          questionName: "Sort List",
          url: "https://leetcode.com/problems/sort-list/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Core Concept",
    },
    {
      name: "Count Inversions",
      description:
        "Given an array, find the total number of inversions. An inversion is a pair of indices (i, j) such that i < j and arrᵢ > arrⱼ. A naive solution is O(n²), but this can be solved more efficiently.",
      exampleTestCase: {
        input: "arr = [8, 4, 2, 1]",
        output: "6 (Inversions: (8,4), (8,2), (8,1), (4,2), (4,1), (2,1))",
      },
      hints: [
        "Think about how Merge Sort works. When you merge two sorted halves, `left` and `right`, what can you say about the elements?",
        "During the merge step, if you take an element from the `right` subarray, say `right[j]`, and place it into the merged array before an element from the `left` subarray, say `left[i]`, what does this imply?",
        "It implies that `right[j]` is smaller than `left[i]`. Because the `left` subarray is sorted, `right[j]` is also smaller than all remaining elements in the `left` subarray.",
        "You can count these inversions during the merge step. The total number of inversions is the sum of inversions from the left half, the right half, and the inversions counted during the merge.",
      ],
      followUp: [
        "What is the maximum possible number of inversions for an array of size n?",
        "How does this problem relate to LeetCode's 'Reverse Pairs' problem? What is the key difference?",
      ],
      topicHints: ["Merge Sort", "Divide and Conquer", "Array", "Counting"],
      tags: ["Arrays", "Divide and Conquer", "Sorting", "Implementation"],
      questionLink: {
        questionName: "Inversion of Array",
        url: "https://www.geeksforgeeks.org/problems/inversion-of-array/1",
      },
      similarQuestions: [
        {
          questionName: "Reverse Pairs",
          url: "https://leetcode.com/problems/reverse-pairs/",
        },
        {
          questionName: "Count of Smaller Numbers After Self",
          url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Common Pattern",
    },
    {
      name: "Quick Sort",
      description:
        "Implement the Quick Sort algorithm to sort an array of integers. The algorithm should choose a pivot element, partition the array around the pivot, and then recursively sort the sub-arrays.",
      exampleTestCase: {
        input: "nums = [5,2,3,1]",
        output: "[1,2,3,5]",
      },
      hints: [
        "The key is the `partition` function. This function takes an array, picks a pivot (e.g., the last element), and rearranges the array so that all elements smaller than the pivot come before it, and all elements larger come after.",
        "The `partition` function should return the final index of the pivot element.",
        "After partitioning, you will have the pivot in its correct sorted position.",
        "Recursively call Quick Sort on the subarray to the left of the pivot and the subarray to the right of the pivot.",
      ],
      followUp: [
        "What is the worst-case time complexity, and what kind of input causes it? How can this be mitigated (e.g., randomized pivot, median-of-three)?",
        "Quick Sort is generally faster in practice than Merge Sort. Why might this be the case, despite them having the same average-case time complexity?",
      ],
      topicHints: [
        "Quicksort",
        "Divide and Conquer",
        "Sorting",
        "Partitioning",
      ],
      tags: [
        "Arrays",
        "Sorting",
        "Divide and Conquer",
        "Recursion",
        "Implementation",
      ],
      questionLink: {
        questionName: "Sort an Array",
        url: "https://leetcode.com/problems/sort-an-array/",
      },
      similarQuestions: [
        {
          questionName: "Kth Largest Element in an Array",
          url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Core Concept",
    },
    {
      name: "Median of Two Sorted Arrays",
      description:
        "Given two sorted arrays `nums1` and `nums2` of sizes m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log(m+n)).",
      exampleTestCase: {
        input: "nums1 = [1,3], nums2 = [2]",
        output: "2.0",
      },
      hints: [
        "The problem asks for a logarithmic time solution, which strongly suggests binary search.",
        "Instead of merging the arrays, think about partitioning them. The median divides a set into two equal halves. We need to find a partition in `nums1` and `nums2` such that all elements in the combined left partition are less than or equal to all elements in the combined right partition.",
        "Binary search on the smaller of the two arrays to find the correct partition point. Let's say you partition `nums1` at index `i`. Where must you partition `nums2` for the total number of elements in the left halves to be correct?",
        "Check if the partition is valid: `max(left_part_nums1) <= min(right_part_nums2)` and `max(left_part_nums2) <= min(right_part_nums1)`. If it is, you've found the median. If not, adjust your binary search range.",
      ],
      followUp: [
        "How would you generalize this approach to find the k-th smallest element in the union of the two sorted arrays?",
        "What are the edge cases to consider (e.g., one array is empty, arrays have very different lengths)?",
      ],
      topicHints: [
        "Binary Search",
        "Divide and Conquer",
        "Array",
        "Partitioning",
      ],
      tags: ["Arrays", "Searching", "Divide and Conquer"],
      questionLink: {
        questionName: "Median of Two Sorted Arrays",
        url: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
      },
      similarQuestions: [
        {
          questionName: "Kth Largest Element in an Array",
          url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Common Pattern",
    },
    {
      name: "Closest Pair of Points",
      description:
        "Given a set of n points in a 2D plane, find the minimum Euclidean distance between any two points. Solve this using a divide and conquer approach in O(n log n) time.",
      exampleTestCase: {
        input: "points = [[0,0],[1,1],[2,2],[3,3]]",
        output: "1.41421",
      },
      hints: [
        "First, sort the points based on their x-coordinates.",
        "Divide the set of points into two equal halves. Recursively find the minimum distance in the left half (`d_left`) and the right half (`d_right`). Let `d = min(d_left, d_right)`.",
        "The closest pair could be one where one point is in the left half and the other is in the right half. We only need to consider points within a 'strip' of width `2d` around the dividing line.",
        "For each point in the strip, you only need to check its distance against a few subsequent points (sorted by y-coordinate), not all other points in the strip. It can be proven that you only need to check the next 7 points.",
      ],
      followUp: [
        "Can you explain why we only need to check a constant number of points in the strip for each point?",
        "How would this algorithm be adapted for a 1D or 3D space?",
      ],
      topicHints: [
        "Divide and Conquer",
        "Geometric Algorithms",
        "Sorting",
        "Euclidean Distance",
      ],
      tags: [
        "Computational Geometry",
        "Divide and Conquer",
        "Sorting",
        "Implementation",
      ],
      questionLink: {
        questionName: "Closest Pair of Points",
        url: "https://www.geeksforgeeks.org/problems/closest-pair-of-points/1",
      },
      similarQuestions: [
        {
          questionName: "Closest Pair of Points (Codeforces)",
          url: "https://codeforces.com/problemset/problem/429/D",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
    {
      name: "The Skyline Problem",
      description:
        "Given a list of buildings, each represented by a triplet `[left, right, height]`, return the skyline as a list of key points that form the silhouette. 🏙️",
      exampleTestCase: {
        input: "buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]",
        output: "[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]",
      },
      hints: [
        "A divide and conquer approach works well here. Divide the buildings into two halves.",
        "Recursively find the skyline for the left half and the right half.",
        "Now, you need a function to `merge` two skylines. This is the main challenge.",
        "To merge two skylines, you can use a two-pointer approach, similar to merging sorted arrays. Iterate through both skylines, keeping track of the current height from each. The new key point will be at the current x-coordinate with a height of `max(current_height_left, current_height_right)`.",
      ],
      followUp: [
        "How does the divide and conquer approach compare to a sweep-line algorithm (using a max-heap) in terms of implementation and intuition?",
        "What is the time and space complexity of the merge step?",
      ],
      topicHints: [
        "Divide and Conquer",
        "Sweep Line",
        "Heap",
        "Priority Queue",
        "Merging",
      ],
      tags: [
        "Divide and Conquer",
        "Heaps",
        "Advanced Algorithms",
        "Implementation",
      ],
      questionLink: {
        questionName: "The Skyline Problem",
        url: "https://leetcode.com/problems/the-skyline-problem/",
      },
      similarQuestions: [
        {
          questionName: "Meeting Rooms II",
          url: "https://leetcode.com/problems/meeting-rooms-ii/",
        },
        {
          questionName: "Merge Intervals",
          url: "https://leetcode.com/problems/merge-intervals/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
    {
      name: "Karatsuba Multiplication",
      description:
        "Implement the Karatsuba algorithm to multiply two n-digit numbers represented as strings. A naive O(n²) multiplication is too slow for very large numbers. This algorithm reduces the complexity to O(nˡᵒᵍ²³).",
      exampleTestCase: {
        input: 'num1 = "123", num2 = "456"',
        output: '"56088"',
      },
      hints: [
        "Represent large numbers as strings. You will need helper functions for string addition and subtraction.",
        "Divide each n-digit number into two n/2-digit halves. `x = a * 10^(n/2) + b`, `y = c * 10^(n/2) + d`.",
        "The product `x*y` can be written as `ac*10^n + (ad+bc)*10^(n/2) + bd`. This requires 4 multiplications.",
        "Karatsuba's trick is to compute `(a+b)*(c+d)`. This equals `ac + ad + bc + bd`. Notice that `ad+bc` can be calculated as `(a+b)*(c+d) - ac - bd`. Now you only need 3 recursive multiplications: `ac`, `bd`, and `(a+b)*(c+d)`.",
      ],
      followUp: [
        "Can you explain the algebraic trick that reduces four multiplications to three?",
        "What is the base case for the recursion? When should you switch from Karatsuba to a standard multiplication algorithm?",
      ],
      topicHints: [
        "Divide and Conquer",
        "Big Integer Arithmetic",
        "Recursion",
        "String Manipulation",
      ],
      tags: [
        "Math",
        "Strings",
        "Divide and Conquer",
        "Recursion",
        "Advanced Algorithms",
        "Implementation",
      ],
      questionLink: {
        questionName: "Custom (Concept-based)",
        url: "",
      },
      similarQuestions: [
        {
          questionName: "Multiply Strings",
          url: "https://leetcode.com/problems/multiply-strings/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
    {
      name: "Strassen's Matrix Multiplication",
      description:
        "Implement Strassen's algorithm to multiply two square n x n matrices. A standard O(n³) algorithm is inefficient. Strassen's algorithm improves this to approximately O(n²·⁸⁰⁷).",
      exampleTestCase: {
        input: "A = [[1,2],[3,4]], B = [[5,6],[7,8]]",
        output: "[[19,22],[43,50]]",
      },
      hints: [
        "The core idea is to divide each n x n matrix into four n/2 x n/2 sub-matrices.",
        "A naive divide and conquer approach would require 8 recursive multiplications of n/2 x n/2 matrices, leading to no asymptotic improvement.",
        "Strassen's insight was to define 7 new matrices (P1 to P7), each the product of sums/differences of the sub-matrices from A and B.",
        "The four sub-matrices of the final result C can be computed by adding and subtracting these 7 product matrices. This reduces the number of recursive multiplications from 8 to 7.",
      ],
      followUp: [
        "Strassen's algorithm is often not used in practice for small matrices. Why, and at what approximate size does it become more efficient?",
        "What are the practical challenges in implementing Strassen's algorithm (e.g., memory usage, floating-point errors)?",
      ],
      topicHints: [
        "Divide and Conquer",
        "Matrix Manipulation",
        "Linear Algebra",
        "Strassen's Algorithm",
      ],
      tags: [
        "2D Arrays / Matrices",
        "Divide and Conquer",
        "Advanced Algorithms",
        "Implementation",
      ],
      questionLink: {
        questionName: "Custom (Concept-based)",
        url: "",
      },
      similarQuestions: [
        {
          questionName: "Spiral Matrix",
          url: "https://leetcode.com/problems/spiral-matrix/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
  ],
  subcategories: [],
};
