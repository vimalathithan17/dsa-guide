export const stackQueueData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Stacks and Queues",
  description:
    "Linear data structures with specific access patterns (LIFO and FIFO).",
  tips: [
    "Use stacks for problems involving matching parentheses, expression evaluation, or backtracking.",
    "Use queues for level-order traversals (BFS) and resource management.",
  ],
  problems: [],
  subcategories: [
    {
      name: "Foundational Stack Problems (LIFO)",
      problems: [
        {
          name: "Valid Parentheses",
          description:
            "Check if a string of parentheses (), brackets [], and braces {} is valid. An input string is valid if open brackets are closed by the same type of brackets and in the correct order.",
          exampleTestCase: {
            input: 's = "()[]{}"',
            output: "true",
          },
          followUp: [
            "How would you modify your solution to also check for the validity of angle brackets < and >?",
            "What if the input could also contain other characters (e.g., a, b, 1, 2) that should be ignored?",
          ],
          hints: [
            "Think about the order of closing brackets. The last opened bracket must be the first one to be closed.",
            "This Last-In-First-Out (LIFO) behavior suggests a particular data structure is very suitable.",
            "Use a stack. When you see an opening bracket, push it onto the stack. When you see a closing bracket, check if the top of the stack is the corresponding opening bracket. If it is, pop the stack. If it isn't, or if the stack is empty, the string is invalid.",
            "After iterating through the string, what must be true about the stack for the string to be valid? It must be empty.",
          ],
          topicHints: ["Stack", "Hash Map", "String Manipulation"],
          tags: ["Stacks & Queues", "Strings"],
          questionLink: {
            questionName: "Valid Parentheses",
            url: "https://leetcode.com/problems/valid-parentheses/",
          },
          similarQuestions: [
            {
              questionName: "Generate Parentheses",
              url: "https://leetcode.com/problems/generate-parentheses/",
            },
            {
              questionName: "Longest Valid Parentheses",
              url: "https://leetcode.com/problems/longest-valid-parentheses/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Min Stack",
          description:
            "Design a stack that supports push, pop, top, and retrieving the minimum element in constant time, O(1).",
          exampleTestCase: {
            input:
              "minStack.push(-2); minStack.push(0); minStack.push(-3); minStack.getMin(); → returns -3. minStack.pop(); minStack.top(); → returns 0. minStack.getMin();",
            output: "-2",
          },
          followUp: [
            "How would you design a Max Stack with the same constant-time performance guarantees?",
            "What are the space complexity trade-offs between the two-stack approach and the approach of storing (value, current_minimum) pairs?",
          ],
          hints: [
            "A standard stack gives you push, pop, and top in O(1). The challenge is getMin in O(1).",
            "Simply storing a single min variable won't work. What happens when the current minimum element is popped from the stack? You would lose track of the *next* minimum.",
            "Consider storing extra information with each element you push. For every element, what if you also stored the minimum value seen *up to that point*?",
            "A classic solution uses two stacks. One is the main stack. The second stack keeps track of the minimums. When you push a value x to the main stack, you push min(x, min_stack.top()) to the min-stack.",
          ],
          topicHints: ["Stack", "Data Structure Design", "Auxiliary Stack"],
          tags: ["Stacks & Queues", "Design", "Implementation"],
          questionLink: {
            questionName: "Min Stack",
            url: "https://leetcode.com/problems/min-stack/",
          },
          similarQuestions: [
            {
              questionName: "Max Stack",
              url: "https://leetcode.com/problems/max-stack/",
            },
            {
              questionName: "Sliding Window Maximum",
              url: "https://leetcode.com/problems/sliding-window-maximum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Evaluate Reverse Polish Notation",
          description:
            "Evaluate the value of an arithmetic expression given in Reverse Polish Notation (RPN). Valid operators are +, -, *, /. Each operand may be an integer or another expression.",
          exampleTestCase: {
            input: 'tokens = ["2","1","+","3","*"]',
            output: "9 (since (2 + 1) * 3 = 9)",
          },
          followUp: [
            "How would you handle potential errors, like division by zero or an invalid token list (e.g., not enough operands for an operator)?",
            "What are the advantages of RPN over standard infix notation for evaluation by computer programs?",
          ],
          hints: [
            "RPN is designed to be evaluated sequentially without needing to worry about operator precedence or parentheses.",
            "When you encounter a number, you need to store it somewhere until you find an operator that can use it. A stack seems appropriate.",
            "Iterate through the tokens. If a token is a number, push it onto the stack.",
            "If a token is an operator, pop the top two numbers from the stack, perform the operation (be careful with the order for - and /), and push the result back onto the stack. The final answer is the only element left.",
          ],
          topicHints: ["Stack", "Array", "Math", "Array Traversal"],
          tags: ["Stacks & Queues", "Math", "Arrays"],
          questionLink: {
            questionName: "Evaluate Reverse Polish Notation",
            url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
          },
          similarQuestions: [
            {
              questionName: "Basic Calculator",
              url: "https://leetcode.com/problems/basic-calculator/",
            },
            {
              questionName: "Infix to Postfix Conversion",
              url: "https://www.google.com/search?q=%234-infix-to-postfix-conversion",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Infix to Postfix Conversion",
          description:
            "Convert an infix expression (e.g., a + b * c) to its equivalent postfix expression (e.g., abc*+). The solution should handle operator precedence and parentheses.",
          exampleTestCase: {
            input: "a+b*(c^d-e)^(f+g*h)-i",
            output: "abcd^e-fgh*+^*+i-",
          },
          followUp: [
            "How would you modify the algorithm to convert an infix expression to a prefix (Polish Notation) expression?",
            "How would you handle unary operators, like the negative sign in -5 or a + -b?",
          ],
          hints: [
            "You'll need a stack to temporarily hold operators and a result string/list to build the postfix expression.",
            "When you encounter an operand (like 'a', 'b'), append it directly to your result.",
            "When you encounter an operator, you must compare its precedence with the operator at the top of the stack. If the incoming operator has lower or equal precedence, pop from the stack and append to the result until this condition is no longer true. Then, push the incoming operator.",
            "Parentheses have special rules. An opening parenthesis ( is always pushed onto the stack. A closing parenthesis ) causes you to pop from the stack and append to the result until you find the matching (.",
          ],
          topicHints: ["Stack", "Operator Precedence", "String Manipulation"],
          tags: ["Stacks & Queues", "Strings"],
          questionLink: {
            questionName: "Infix to Postfix Conversion",
            url: "https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1",
          },
          similarQuestions: [
            {
              questionName: "Evaluate Reverse Polish Notation",
              url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
            },
            {
              questionName: "Basic Calculator II",
              url: "https://leetcode.com/problems/basic-calculator-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Stack & Queue Implementations",
      problems: [
        {
          name: "Implement Queue using Stacks",
          description:
            "Implement a First-In-First-Out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).",
          exampleTestCase: {
            input:
              "queue.push(1); queue.push(2); queue.peek(); → returns 1. queue.pop(); → returns 1. queue.empty();",
            output: "false",
          },
          followUp: [
            "Analyze the time complexity of each operation in the amortized case. Why is it more efficient than the worst-case scenario?",
            "Is it possible to implement a queue with just one stack and a recursive helper function? What would the complexity be?",
          ],
          hints: [
            "Stacks are LIFO, but queues are FIFO. You need to use the stacks to reverse the order of elements.",
            "Use one stack for push operations (let's call it inStack).",
            "When you need to pop or peek, the element you want is at the bottom of inStack. How can you get to it?",
            "Use a second stack (outStack). When outStack is empty and a pop or peek is requested, move all elements from inStack to outStack. This reverses their order, making the oldest element available at the top of outStack.",
          ],
          topicHints: [
            "Stack",
            "Queue",
            "Data Structure Design",
            "Amortized Analysis",
          ],
          tags: ["Stacks & Queues", "Design", "Implementation"],
          questionLink: {
            questionName: "Implement Queue using Stacks",
            url: "https://leetcode.com/problems/implement-queue-using-stacks/",
          },
          similarQuestions: [
            {
              questionName: "Implement Stack using Queues",
              url: "https://www.google.com/search?q=%236-implement-stack-using-queues",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Implement Stack using Queues",
          description:
            "Implement a Last-In-First-Out (LIFO) stack using only two queues. The implemented stack should support all the functions of a normal stack (push, top, pop, and empty).",
          exampleTestCase: {
            input:
              "stack.push(1); stack.push(2); stack.top(); → returns 2. stack.pop(); → returns 2. stack.empty();",
            output: "false",
          },
          followUp: [
            "Can you implement a stack using only one queue? (Hint: you'll need to rotate the queue's elements after each push).",
            "Compare the time complexities of the one-queue vs. two-queue implementations for stack operations.",
          ],
          hints: [
            "Queues are FIFO. To simulate LIFO, the most recently added element must be at the front of the queue for the pop operation.",
            "Consider using two queues, q1 and q2. When you push a new element, say to q1, it goes to the back.",
            'To make the new element the "top", you need to move all the *old* elements from q1 to be behind it. A second queue can help.',
            "A common approach: to push(x), add x to an empty queue (q2), then move all elements from the main queue (q1) over to q2. Finally, swap the names of q1 and q2. Now the new element is at the front of q1.",
          ],
          topicHints: ["Stack", "Queue", "Data Structure Design"],
          tags: ["Stacks & Queues", "Design", "Implementation"],
          questionLink: {
            questionName: "Implement Stack using Queues",
            url: "https://leetcode.com/problems/implement-stack-using-queues/",
          },
          similarQuestions: [
            {
              questionName: "Implement Queue using Stacks",
              url: "https://www.google.com/search?q=%235-implement-queue-using-stacks",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Design Circular Queue",
          description:
            "Design your implementation of the circular queue. It is a linear data structure where operations are FIFO, and the last position connects back to the first, creating a circle. It should not use a built-in library.",
          exampleTestCase: {
            input:
              "circularQueue(3); circularQueue.enQueue(1); circularQueue.enQueue(2); circularQueue.enQueue(3); circularQueue.enQueue(4); → returns false (queue is full). circularQueue.Rear();",
            output: "3",
          },
          followUp: [
            "What are the main advantages of a circular queue over a standard queue implemented with an array that requires shifting elements?",
            "How would you implement a resize operation for a circular queue if it needed to become dynamic?",
          ],
          hints: [
            "Use a fixed-size array and two pointers, head and tail, to mark the start and end of the queue.",
            "When you enqueue or dequeue, you move the pointers. What happens when a pointer reaches the end of the array? It should wrap around to the beginning. The modulo operator (%) is perfect for this.",
            "How do you know if the queue is full or empty? If head and tail are at the same index, is it empty or full?",
            "To resolve the ambiguity, you can either store the current size of the queue as a separate variable, or design it such that the queue is considered full when there is one empty slot left.",
          ],
          topicHints: [
            "Queue",
            "Array",
            "Pointers",
            "Data Structure Design",
            "Modulo Operator",
          ],
          tags: ["Stacks & Queues", "Design", "Arrays", "Implementation"],
          questionLink: {
            questionName: "Design Circular Queue",
            url: "https://leetcode.com/problems/design-circular-queue/",
          },
          similarQuestions: [
            {
              questionName: "Design Circular Deque",
              url: "https://leetcode.com/problems/design-circular-deque/",
            },
            {
              questionName: "Implement Queue using Array",
              url: "https://www.google.com/search?q=%2320-implement-queue-using-array",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Monotonic Stack & Deque Problems",
      problems: [
        {
          name: "Daily Temperatures",
          description:
            "Given a list of daily temperatures T, produce a list where, for each day, you are told how many days you would have to wait until a warmer temperature. If there is no future day for which this is possible, put 0 instead.",
          exampleTestCase: {
            input: "temperatures = [73,74,75,71,69,72,76,73]",
            output: "[1,1,4,2,1,1,0,0]",
          },
          followUp: [
            "How would you solve this problem if you needed to find the next *cooler* day instead of warmer?",
            "Could you solve this by iterating from left to right? How would the logic change?",
          ],
          hints: [
            "A brute-force approach would be O(n²). We can do better.",
            "Think about processing the temperatures from right to left. For a given day i, you are looking for the first day j > i where T[j] > T[i].",
            "Use a stack to store the *indices* of the days you've seen so far. The key is to maintain a certain property in the stack.",
            "Keep the stack monotonically decreasing. As you iterate from right to left, if the current temperature is warmer than the temperature at the index on top of the stack, pop from the stack. Keep popping until the stack is empty or you find a day that was warmer. The index at the top of the stack is now your answer.",
          ],
          topicHints: ["Monotonic Stack", "Array", "Stack"],
          tags: ["Stacks & Queues", "Arrays"],
          questionLink: {
            questionName: "Daily Temperatures",
            url: "https://leetcode.com/problems/daily-temperatures/",
          },
          similarQuestions: [
            {
              questionName: "Next Greater Element I",
              url: "https://www.google.com/search?q=%239-next-greater-element-i",
            },
            {
              questionName: "Online Stock Span",
              url: "https://leetcode.com/problems/online-stock-span/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Next Greater Element I",
          description:
            "You are given two distinct 0-indexed integer arrays nums1 and nums2, where nums1 is a subset of nums2. For each 0 ≤ i < nums1.length, find the index j such that nums1[i] == nums2[j] and determine the next greater element of nums2[j] in nums2. If one does not exist, the answer is -1.",
          exampleTestCase: {
            input: "nums1 = [4,1,2], nums2 = [1,3,4,2]",
            output: "[-1,3,-1]",
          },
          followUp: [
            "What is the time complexity of your solution? How does the monotonic stack help optimize it compared to a brute-force O(n*m) approach?",
            'How would you solve "Next Smaller Element"?',
          ],
          hints: [
            'Instead of solving the problem for each element of nums1 individually, can you pre-calculate the "next greater element" for *every* element in nums2?',
            "A hash map would be perfect for storing the results of this pre-calculation ({element: next_greater_element}).",
            "To do the pre-calculation efficiently, use a monotonic stack on the nums2 array. Iterate through nums2, and for each element, pop from the stack while the top element is smaller. For every element you pop, you've just found its next greater element.",
            "After populating the hash map, simply iterate through nums1 and look up the answers.",
          ],
          topicHints: ["Monotonic Stack", "Hash Map", "Array", "Stack"],
          tags: ["Stacks & Queues", "Arrays"],
          questionLink: {
            questionName: "Next Greater Element I",
            url: "https://leetcode.com/problems/next-greater-element-i/",
          },
          similarQuestions: [
            {
              questionName: "Next Greater Element II",
              url: "https://leetcode.com/problems/next-greater-element-ii/",
            },
            {
              questionName: "Daily Temperatures",
              url: "https://www.google.com/search?q=%238-daily-temperatures",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Largest Rectangle in Histogram",
          description:
            "Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, find the area of the largest rectangle in the histogram.",
          exampleTestCase: {
            input: "heights = [2,1,5,6,2,3]",
            output: "10",
          },
          followUp: [
            "This problem can also be solved with a divide-and-conquer approach. Can you outline that algorithm and compare its complexity to the stack-based solution?",
            "How does the solution change if the histogram bars can have different widths?",
          ],
          hints: [
            "The area of a rectangle is height * width. For any bar i, the largest rectangle *using that bar as its height* is determined by how far left and right you can extend before hitting a shorter bar.",
            'The problem boils down to: for each bar i, find the index of the "previous smaller bar" and the "next smaller bar".',
            "This is a perfect application for a monotonic stack. You can find both the previous and next smaller elements for all bars in O(n) time.",
            "Use a monotonically increasing stack. When you encounter a bar that is shorter than the one at the stack's top, you know you've found the \"next smaller bar\" for the bar at the top. Pop it, calculate its potential area, and repeat.",
          ],
          topicHints: ["Monotonic Stack", "Array", "Stack"],
          tags: ["Stacks & Queues", "Arrays", "Divide and Conquer"],
          questionLink: {
            questionName: "Largest Rectangle in Histogram",
            url: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
          },
          similarQuestions: [
            {
              questionName: "Maximal Rectangle",
              url: "https://leetcode.com/problems/maximal-rectangle/",
            },
            {
              questionName: "Trapping Rain Water",
              url: "https://www.google.com/search?q=%2311-trapping-rain-water-stack-solution",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Trapping Rain Water",
          description:
            "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
          exampleTestCase: {
            input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
            output: "6",
          },
          followUp: [
            "This problem is famously solvable in O(n) time and O(1) space using a two-pointer approach. Can you explain that logic and its trade-offs compared to the stack solution?",
            "What if the input could contain negative numbers, representing trenches? How would that affect the problem?",
          ],
          hints: [
            'Water is trapped between two taller bars. The amount of water is determined by the shorter of the two "wall" bars.',
            "Consider using a stack to keep track of the bars in decreasing order of height (a monotonic stack).",
            "Iterate through the bars. When you find a bar current that is taller than the bar at the top of the stack (top), you've potentially found a right wall for a container.",
            "Pop top. The water trapped is determined by current (the right wall) and the new stack.top() (the left wall). The height of the water is min(height[current], height[stack.top()]) - height[top]. The width is current - stack.top() - 1.",
          ],
          topicHints: [
            "Monotonic Stack",
            "Array",
            "Two Pointers",
            "Stack",
            "Dynamic Programming",
          ],
          tags: ["Stacks & Queues", "Arrays", "Dynamic Programming", "Greedy"],
          questionLink: {
            questionName: "Trapping Rain Water",
            url: "https://leetcode.com/problems/trapping-rain-water/",
          },
          similarQuestions: [
            {
              questionName: "Container With Most Water",
              url: "https://leetcode.com/problems/container-with-most-water/",
            },
            {
              questionName: "Trapping Rain Water II",
              url: "https://leetcode.com/problems/trapping-rain-water-ii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Sliding Window Maximum",
          description:
            "You are given an array of integers nums and there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position, return the max sliding window.",
          exampleTestCase: {
            input: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
            output: "[3,3,5,5,6,7]",
          },
          followUp: [
            'How would you solve the "Sliding Window Minimum" problem?',
            "What if you needed to find the *average* of the sliding window? Would a deque still be the best tool?",
          ],
          hints: [
            "We need a way to find the maximum in the current window quickly. A max-heap could work, but removing elements that slide out of the window is inefficient.",
            "We need a data structure that supports adding to the back, removing from the front, and getting the max, all efficiently. This suggests a double-ended queue, or Deque.",
            "The key idea is to store *indices* in the deque and keep it monotonically decreasing. The index at the front of the deque will always correspond to the maximum element in the current window.",
            "As you slide the window, first, remove indices from the front of the deque that are no longer in the window. Then, remove indices from the back of the deque whose elements are smaller than the current element you're adding. Finally, add the current index to the back.",
          ],
          topicHints: [
            "Deque",
            "Sliding Window",
            "Array",
            "Monotonic Queue",
            "Priority Queue",
          ],
          tags: ["Stacks & Queues", "Heaps", "Arrays"],
          questionLink: {
            questionName: "Sliding Window Maximum",
            url: "https://leetcode.com/problems/sliding-window-maximum/",
          },
          similarQuestions: [
            {
              questionName: "Min Stack",
              url: "https://www.google.com/search?q=%232-min-stack",
            },
            {
              questionName:
                "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
              url: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Queue Applications (including BFS)",
      problems: [
        {
          name: "Number of Recent Calls",
          description:
            "Implement a RecentCounter class. Its ping(t) method adds a new event at time t (in milliseconds) and returns the number of events that have occurred in the past 3000 milliseconds (inclusive), i.e., in the time range [t - 3000, t].",
          exampleTestCase: {
            input:
              "recentCounter.ping(1); recentCounter.ping(100); recentCounter.ping(3001); → returns 3. recentCounter.ping(3002);",
            output: "3",
          },
          followUp: [
            "If the number of pings becomes extremely large, how could you optimize memory usage?",
            "What if the ping calls were not guaranteed to have increasing timestamps? How would you need to change your data structure?",
          ],
          hints: [
            "You need to store the timestamps of the pings in the order they arrive. A queue is a natural fit for this.",
            "When a new ping arrives at time t, add it to your queue.",
            "The pings at the front of the queue are the oldest. You need to remove any pings that are older than t - 3000.",
            "After removing the old pings, the size of the queue is your answer.",
          ],
          topicHints: ["Queue", "Data Stream", "Design", "Sliding Window"],
          tags: ["Stacks & Queues", "Design", "Implementation"],
          questionLink: {
            questionName: "Number of Recent Calls",
            url: "https://leetcode.com/problems/number-of-recent-calls/",
          },
          similarQuestions: [
            {
              questionName: "Moving Average from Data Stream",
              url: "https://leetcode.com/problems/moving-average-from-data-stream/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Number of Islands",
          description:
            "Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
          exampleTestCase: {
            input:
              'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
            output: "3",
          },
          followUp: [
            "This is a classic Breadth-First Search (BFS) problem. How would you solve it using Depth-First Search (DFS), and what are the trade-offs (e.g., space complexity in the worst case)?",
            "What if an island could also be formed by connecting lands diagonally?",
          ],
          hints: [
            "Iterate through every cell of the grid.",
            "If you find a cell containing '1' (land), you've found a new island. Increment your island count.",
            "Now, you must find all the connected parts of this island and mark them as visited so you don't count them again. A graph traversal algorithm like BFS or DFS is perfect for this.",
            "For a BFS approach, add the coordinates of the '1' to a queue. While the queue is not empty, dequeue a cell, mark it as visited (e.g., by changing it to '0' or '#'), and enqueue all its unvisited land neighbors.",
          ],
          topicHints: [
            "BFS",
            "DFS",
            "Queue",
            "Matrix",
            "Graph Traversal",
            "DFS on Grid",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices", "Recursion"],
          questionLink: {
            questionName: "Number of Islands",
            url: "https://leetcode.com/problems/number-of-islands/",
          },
          similarQuestions: [
            {
              questionName: "Max Area of Island",
              url: "https://leetcode.com/problems/max-area-of-island/",
            },
            {
              questionName: "Pacific Atlantic Water Flow",
              url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Rotting Oranges",
          description:
            "You are given an m x n grid where each cell can have one of three values: 0 (empty), 1 (fresh), or 2 (rotten). Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the minimum time that must elapse until no cell has a fresh orange. If this is impossible, return -1.",
          exampleTestCase: {
            input: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
            output: "4",
          },
          followUp: [
            "How would the problem change if oranges could also rot diagonally?",
            'What if different oranges had different "potencies" and could rot their neighbors in, say, 1 minute or 2 minutes? What algorithm would you use then? (Hint: Dijkstra\'s).',
          ],
          hints: [
            "The problem asks for the minimum time, which suggests a shortest path problem on a graph. BFS is the ideal algorithm for finding the shortest path in an unweighted graph.",
            "The rotting process happens simultaneously from all currently rotten oranges. This is a sign to use a multi-source BFS.",
            "Start by finding all initially rotten oranges (2s) and adding their coordinates to a queue. Also, count the number of fresh oranges.",
            "Perform BFS level by level. Each level of the BFS corresponds to one minute passing. Keep track of the minutes. After the BFS is done, check if the count of fresh oranges has become zero.",
          ],
          topicHints: [
            "BFS",
            "Multi-source BFS",
            "Queue",
            "Matrix",
            "Graph Traversal",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Rotting Oranges",
            url: "https://leetcode.com/problems/rotting-oranges/",
          },
          similarQuestions: [
            {
              questionName: "Walls and Gates",
              url: "https://www.google.com/search?q=%2316-walls-and-gates",
            },
            {
              questionName: "As Far from Land as Possible",
              url: "https://leetcode.com/problems/as-far-from-land-as-possible/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Walls and Gates",
          description:
            "You are given an m x n grid rooms initialized with three possible values: -1 (a wall), 0 (a gate), or INF (an empty room). Fill each empty room with the distance to its nearest gate. If it is impossible to reach a gate, it should be filled with INF.",
          exampleTestCase: {
            input:
              "rooms = [[INF,-1,0,INF],[INF,INF,INF,-1],[INF,-1,INF,-1],[0,-1,INF,INF]]",
            output: "[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]",
          },
          followUp: [
            "Compare the performance of a multi-source BFS starting from all gates simultaneously versus running a separate BFS from each gate.",
            'What if there were different "types" of gates, and you needed to find the distance to the nearest gate of a specific type?',
          ],
          hints: [
            "This is another shortest path problem. We want to find the distance from each room to the *nearest* gate.",
            "Instead of starting a BFS from every empty room to find a gate (which would be inefficient), start the BFS from all the gates simultaneously.",
            "This is a multi-source BFS. Initialize a queue with the coordinates of all the gates (0s).",
            "Proceed with a standard BFS. When you move from a cell with distance d to an empty neighbor, the neighbor's distance becomes d + 1. Because you started from all gates at once, the first time you reach an empty room, you are guaranteed it's via the shortest path.",
          ],
          topicHints: [
            "BFS",
            "Multi-source BFS",
            "Queue",
            "Matrix",
            "Graph Traversal",
          ],
          tags: ["Graph Theory", "2D Arrays / Matrices"],
          questionLink: {
            questionName: "Walls and Gates",
            url: "https://leetcode.com/problems/walls-and-gates/",
          },
          similarQuestions: [
            {
              questionName: "01 Matrix",
              url: "https://leetcode.com/problems/01-matrix/",
            },
            {
              questionName: "Rotting Oranges",
              url: "https://www.google.com/search?q=%2315-rotting-oranges",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Advanced & Custom Implementations",
      problems: [
        {
          name: "Remove Duplicate Letters",
          description:
            "Given a string s, remove duplicate letters so that every letter appears once and only once. You must make sure your result is the smallest in lexicographical order among all possible results.",
          exampleTestCase: {
            input: 's = "bcabc"',
            output: "abc",
          },
          followUp: [
            "Why does this greedy stack-based approach yield the optimal solution? Explain the invariant it maintains.",
            "How would the problem change if you had to remove duplicates to form the *largest* lexicographical string?",
          ],
          hints: [
            "This is a greedy problem. As you build your result string, you want to make the best possible choice at each step.",
            "The best choice is to use the smallest characters possible at the beginning of the result.",
            "Use a stack to build the result. You also need to know the last occurrence of each character in the input string to make greedy decisions.",
            "Iterate through the input string. For each character c, if it's not already in your result stack, you can consider adding it. Before adding, pop from the stack any character that is larger than c AND appears again later in the string. This ensures your result remains lexicographically small.",
          ],
          topicHints: [
            "Stack",
            "Greedy",
            "String",
            "Hash Map",
            "Lexicographic Sorting",
          ],
          tags: ["Strings", "Greedy", "Stacks & Queues"],
          questionLink: {
            questionName: "Remove Duplicate Letters",
            url: "https://leetcode.com/problems/remove-duplicate-letters/",
          },
          similarQuestions: [
            {
              questionName: "Smallest Subsequence of Distinct Characters",
              url: "https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Implement Stack using Array",
          description:
            "Create a Stack class that uses a fixed-size or dynamic array as its underlying storage. It should support standard stack operations like push, pop, peek (or top), isEmpty, and isFull (for fixed-size).",
          exampleTestCase: {
            input:
              "stack = Stack(5); stack.push(10); stack.push(20); stack.peek(); → returns 20. stack.pop(); → returns 20. stack.isEmpty();",
            output: "false",
          },
          followUp: [
            "Discuss the pros and cons of using a dynamic array versus a fixed-size array for a stack implementation.",
            "How would you make your array-based stack thread-safe?",
          ],
          hints: [
            "Use an array to store the elements.",
            "You'll need a pointer or index (often called top) to keep track of the position of the top element.",
            "push: Increment top and place the new element at array[top]. Check for overflow if the array is full.",
            "pop: Get the element at array[top], then decrement top. Check for underflow if the stack is empty. peek just returns the element at array[top].",
          ],
          topicHints: ["Data Structure Design", "Array", "Pointers", "Stack"],
          tags: ["Stacks & Queues", "Design", "Implementation"],
          questionLink: {
            questionName: "Implement Stack using Array",
            url: "Custom Question",
          },
          similarQuestions: [
            {
              questionName: "Implement Stack using Linked List",
              url: "https://www.google.com/search?q=%2319-implement-stack-using-linked-list",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement Stack using Linked List",
          description:
            "Create a Stack class that uses a singly linked list as its underlying storage. It should support push, pop, peek, and isEmpty operations, growing dynamically as needed.",
          exampleTestCase: {
            input:
              "stack = Stack(); stack.push(10); stack.push(20); stack.peek(); → returns 20. stack.pop(); → returns 20. stack.isEmpty();",
            output: "false",
          },
          followUp: [
            "Why is adding and removing from the head of the linked list the natural choice for a stack implementation? What would be the performance implication of using the tail?",
            "Compare the memory usage of a linked-list stack vs. a dynamic-array stack.",
          ],
          hints: [
            "A linked list node will contain a value and a next pointer. You'll need a head pointer for the stack itself.",
            'Where is the "top" of the stack in a linked list? The head is the most efficient choice.',
            "push: Create a new node. Set its next pointer to the current head. Update head to be the new node.",
            "pop: The value to return is head.value. Update head to be head.next.",
          ],
          topicHints: [
            "Data Structure Design",
            "Linked List",
            "Pointers",
            "Stack",
          ],
          tags: ["Stacks & Queues", "Design", "Linked Lists", "Implementation"],
          questionLink: {
            questionName: "Implement Stack using Linked List",
            url: "Custom Question",
          },
          similarQuestions: [
            {
              questionName: "Implement Stack using Array",
              url: "https://www.google.com/search?q=%2318-implement-stack-using-array",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement Queue using Array",
          description:
            "Create a Queue class using an array for storage. It should support standard FIFO operations like enqueue (add), dequeue (remove), peek (front), isEmpty, and isFull.",
          exampleTestCase: {
            input:
              "queue = Queue(5); queue.enqueue(10); queue.enqueue(20); queue.peek(); → returns 10. queue.dequeue();",
            output: "10",
          },
          followUp: [
            "A naive array-based queue can lead to O(n) dequeue operations if you shift elements. How does a circular array implementation solve this problem and achieve O(1) for both enqueue and dequeue?",
            "When would a simple (non-circular) array implementation of a queue be acceptable?",
          ],
          hints: [
            "A naive implementation might enqueue at the end and dequeue from the beginning.",
            "Dequeuing from the beginning of an array requires shifting all other elements, which is an O(n) operation. This is inefficient.",
            "To achieve O(1) operations, we need to avoid shifting. This leads to the idea of a circular array.",
            'See the hints for "Implement Circular Queue using Array" for the efficient approach.',
          ],
          topicHints: ["Data Structure Design", "Array", "Pointers", "Queue"],
          tags: ["Stacks & Queues", "Design", "Arrays", "Implementation"],
          questionLink: {
            questionName: "Implement Queue using Array",
            url: "Custom Question",
          },
          similarQuestions: [
            {
              questionName: "Implement Circular Queue using Array",
              url: "https://www.google.com/search?q=%2322-implement-circular-queue-using-array",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement Queue using Linked List",
          description:
            "Create a Queue class using a singly linked list for storage. It should support enqueue, dequeue, peek, and isEmpty operations, growing dynamically.",
          exampleTestCase: {
            input:
              "queue = Queue(); queue.enqueue(10); queue.enqueue(20); queue.peek(); → returns 10. queue.dequeue();",
            output: "10",
          },
          followUp: [
            "Why is it necessary to maintain pointers to both the head and tail of the linked list for an efficient queue implementation?",
            "What would happen if you only used a head pointer? What would the complexity of enqueue be?",
          ],
          hints: [
            "For FIFO, you need to add to one end and remove from the other.",
            "To do this efficiently (O(1)), you'll need pointers to both the head (front) and tail (back) of the list.",
            "enqueue: Create a new node. If the list is empty, set both head and tail to the new node. Otherwise, set tail.next to the new node, and then update tail to be the new node.",
            "dequeue: Get the value from head. Update head to be head.next. What special case do you need to handle if the list becomes empty after the dequeue?",
          ],
          topicHints: [
            "Data Structure Design",
            "Linked List",
            "Pointers",
            "Queue",
          ],
          tags: ["Stacks & Queues", "Design", "Linked Lists", "Implementation"],
          questionLink: {
            questionName: "Implement Queue using Linked List",
            url: "Custom Question",
          },
          similarQuestions: [
            {
              questionName: "Implement Queue using Array",
              url: "https://www.google.com/search?q=%2320-implement-queue-using-array",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement Circular Queue using Array",
          description:
            "Create a Circular Queue class using an array. This implementation should efficiently use the array space by wrapping around from the end to the beginning, supporting all standard queue operations in O(1) time.",
          exampleTestCase: {
            input:
              "cq = CircularQueue(3); cq.enqueue(1); cq.enqueue(2); cq.enqueue(3); cq.enqueue(4); → returns false (full). cq.dequeue(); → returns true. cq.enqueue(4); cq.rear();",
            output: "4",
          },
          followUp: [
            "How do you differentiate between a full queue and an empty queue when head == tail without using an extra size variable? (Hint: sacrifice one slot in the array).",
            "Explain the formula for calculating the current size of the queue using only the head, tail, and capacity pointers.",
          ],
          hints: [
            "Use a fixed-size array, a head pointer, a tail pointer, and a capacity.",
            "The key to wrapping around is the modulo operator. The next position after i is (i + 1) % capacity.",
            "enqueue: Add the element at the tail index and advance tail.",
            "dequeue: Take the element from the head index and advance head.",
            "The trickiest part is distinguishing a full queue from an empty one. A common way is to use a size variable that you increment on enqueue and decrement on dequeue. The queue is empty if size == 0 and full if size == capacity.",
          ],
          topicHints: [
            "Data Structure Design",
            "Array",
            "Modulo Operator",
            "Pointers",
            "Queue",
          ],
          tags: ["Stacks & Queues", "Design", "Arrays", "Implementation"],
          questionLink: {
            questionName: "Design Circular Queue",
            url: "https://leetcode.com/problems/design-circular-queue/",
          },
          similarQuestions: [
            {
              questionName: "Implement Queue using Array",
              url: "https://www.google.com/search?q=%2320-implement-queue-using-array",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement Circular Queue using Linked List",
          description:
            "Create a Circular Queue class using a linked list where the next pointer of the tail node points back to the head node. It should support all standard queue operations.",
          exampleTestCase: {
            input:
              "cq = CircularQueue(); cq.enqueue(1); cq.enqueue(2); cq.rear(); → returns 2. cq.tail.next == cq.head;",
            output: "true",
          },
          followUp: [
            "What are the primary benefits and drawbacks of implementing a circular queue with a linked list compared to an array?",
            "Is there a significant performance advantage to making the linked list circular for a queue implementation, compared to a standard linked list with head and tail pointers?",
          ],
          hints: [
            'This is more of a conceptual problem. A standard linked list queue with head and tail pointers is already dynamically sized and doesn\'t suffer from the "shifting" problem of a naive array.',
            "A true circular linked list implementation would only need one pointer, typically tail.",
            "From tail, you can access the head because tail.next points to the head.",
            "enqueue: Create a new node. Insert it between the current tail and head. Update tail to be the new node. dequeue: Remove the node that tail.next points to.",
          ],
          topicHints: [
            "Data Structure Design",
            "Linked List",
            "Circular Linked List",
            "Pointers",
            "Queue",
          ],
          tags: ["Stacks & Queues", "Design", "Linked Lists", "Implementation"],
          questionLink: {
            questionName: "Implement Circular Queue using Linked List",
            url: "Custom Question",
          },
          similarQuestions: [
            {
              questionName: "Design Circular Queue",
              url: "https://www.google.com/search?q=%237-design-circular-queue",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
