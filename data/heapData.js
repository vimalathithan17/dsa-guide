export const heapData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Heap",
  description: "A tree-based data structure for priority queue implementation.",
  tips: [
    "Heaps are perfect for 'Top K' or 'Kth largest/smallest' problems.",
    "Understand the difference between min-heap and max-heap.",
  ],
  subcategories: [
    {
      name: "Foundational",
      problems: [
        {
          name: "Kth Largest Element in an Array",
          description:
            "Find the k-th largest element in an unsorted array. Note that it is the k-th largest element in the sorted order, not the k-th distinct element.",
          exampleTestCase: {
            input: "nums = [3,2,1,5,6,4], k = 2",
            output: "5",
          },
          followUp: [
            "What if the array is extremely large and cannot fit into memory? How would you solve it if you receive the elements as a stream?",
            "Discuss the trade-offs between the heap-based solution and the Quickselect algorithm in terms of average-case and worst-case time complexity.",
          ],
          hints: [
            "Think about how you could maintain a collection of the k largest elements seen so far.",
            "A min-heap of size k is a perfect data structure for this. As you iterate through the array, if the current element is larger than the smallest element in the heap (the heap's root), you remove the root and insert the current element.",
            "Why a min-heap and not a max-heap? A min-heap of size k stores the k largest elements, and its root is the k-th largest. A max-heap would require processing the whole array first.",
            "Alternatively, can you adapt the partitioning logic from quicksort? This approach, known as Quickselect, has an average time complexity of O(n).",
          ],
          topicHints: [
            "Array",
            "Sorting",
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Quickselect",
            "Partitioning",
            "Divide and Conquer",
          ],
          tags: [
            "Arrays",
            "Sorting",
            "Searching",
            "Heaps",
            "Divide and Conquer",
          ],
          questionLink: {
            questionName: "Kth Largest Element in an Array",
            url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
          },
          similarQuestions: [
            {
              questionName: "Kth Smallest Element in a Sorted Matrix",
              url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
            },
            {
              questionName: "Find K Pairs with Smallest Sums",
              url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Top K Frequent Elements",
          description:
            "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.",
          exampleTestCase: {
            input: "nums = [1,1,1,2,2,3], k = 2",
            output: "[1,2]",
          },
          followUp: [
            "Can you solve this in a time complexity better than O(n log n), where n is the array's size?",
            "What if two numbers have the same frequency? The problem says 'in any order,' but how would you modify your solution to break ties by returning the larger number first?",
          ],
          hints: [
            "First, you need to count the frequency of each number in the array. A hash map is a great tool for this.",
            "Once you have the frequencies, how can you find the k elements with the highest frequencies? This is similar to finding the 'k-th largest' frequency.",
            "You can use a min-heap to keep track of the k most frequent elements. The heap should store pairs of (frequency, element). When the heap size exceeds k, remove the element with the smallest frequency.",
            "For an alternative with better than O(n log k) complexity, consider using bucket sort. You can create an array of lists (buckets), where the index represents the frequency.",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Frequency Count",
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Bucket Sort",
            "Sorting",
          ],
          tags: ["Arrays", "Sorting", "Heaps", "Design"],
          questionLink: {
            questionName: "Top K Frequent Elements",
            url: "https://leetcode.com/problems/top-k-frequent-elements/",
          },
          similarQuestions: [
            {
              questionName: "Sort Characters By Frequency",
              url: "https://leetcode.com/problems/sort-characters-by-frequency/",
            },
            {
              questionName: "K Closest Points to Origin",
              url: "https://leetcode.com/problems/k-closest-points-to-origin/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "K Closest Points to Origin",
          description:
            "Given an array of points where points[i] = [xᵢ, yᵢ] represents a point on the X-Y plane and an integer k, return the k closest points to the origin (0, 0). The distance is the Euclidean distance, √(x₁ - x₂)² + (y₁ - y₂)²).",
          exampleTestCase: {
            input: "points = [[1,3],[-2,2]], k = 1",
            output: "[[-2,2]]",
          },
          followUp: [
            "How would you modify your solution if the coordinates were 3-dimensional?",
            "What if the distance metric was Manhattan distance (|x₁ - x₂| + |y₁ - y₂|) instead of Euclidean? Does this change the core logic?",
          ],
          hints: [
            "To find the closest points, you need to calculate the distance of each point from the origin. Do you need to calculate the actual square root, or can you compare the squared distances?",
            "The problem is now reduced to finding the k smallest distances. This is a classic 'Top K' problem.",
            "A max-heap of size k is ideal. Iterate through the points. For each point, calculate its squared distance and push it to the heap. If the heap's size exceeds k, pop the element with the largest distance.",
            "By the end, the max-heap will contain the k points with the smallest distances from the origin.",
          ],
          topicHints: [
            "Array",
            "Sorting",
            "Heap",
            "Priority Queue",
            "Max-Heap",
            "Euclidean Distance",
            "Geometric Algorithms",
          ],
          tags: [
            "Arrays",
            "2D Arrays / Matrices",
            "Sorting",
            "Heaps",
            "Computational Geometry",
          ],
          questionLink: {
            questionName: "K Closest Points to Origin",
            url: "https://leetcode.com/problems/k-closest-points-to-origin/",
          },
          similarQuestions: [
            {
              questionName: "Kth Largest Element in an Array",
              url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
            },
            {
              questionName: "Top K Frequent Elements",
              url: "https://leetcode.com/problems/top-k-frequent-elements/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Sort Characters By Frequency",
          description:
            "Given a string s, sort it in decreasing order based on the frequency of its characters. The frequency of a character is the number of times it appears in the string.",
          exampleTestCase: {
            input: 's = "tree"',
            output: "eert",
          },
          followUp: [
            "Compare the performance of a heap-based solution versus a bucket sort-based solution. When would one be preferable over the other?",
            "What if you need to maintain the original relative order for characters with the same frequency (a stable sort)? How would you modify your approach?",
          ],
          hints: [
            "First, you'll need to determine the frequency of each character. A hash map is suitable for this.",
            "Once you have the character frequencies, you need to sort the characters based on these frequencies.",
            "A max-heap can be used to store pairs of (frequency, character). By repeatedly extracting the max element from the heap, you can build the result string in the correct order.",
            "After extracting a character, append it to your result string a number of times equal to its frequency.",
          ],
          topicHints: [
            "String",
            "Hash Map",
            "Frequency Count",
            "Sorting",
            "Heap",
            "Priority Queue",
            "Max-Heap",
            "Bucket Sort",
          ],
          tags: ["Strings", "Sorting", "Heaps"],
          questionLink: {
            questionName: "Sort Characters By Frequency",
            url: "https://leetcode.com/problems/sort-characters-by-frequency/",
          },
          similarQuestions: [
            {
              questionName: "Top K Frequent Elements",
              url: "https://leetcode.com/problems/top-k-frequent-elements/",
            },
            {
              questionName: "Reorganize String",
              url: "https://leetcode.com/problems/reorganize-string/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Last Stone Weight",
          description:
            "We have a collection of stones, each with a positive integer weight. In each turn, we choose the two heaviest stones and smash them together. If x == y, both are destroyed. If x != y, the stone with weight y-x is left (where y >= x). We repeat this until at most one stone is left. Return the weight of the last remaining stone, or 0 if none are left.",
          exampleTestCase: {
            input: "stones = [2,7,4,1,8,1]",
            output: "1",
          },
          followUp: [
            "What if you could choose any two stones to smash? Would a greedy strategy of always picking the two heaviest still be optimal for minimizing the final stone's weight?",
            "Can you prove why the greedy approach of always taking the two heaviest stones leads to the optimal solution for this specific problem?",
          ],
          hints: [
            "The problem is about repeatedly finding the two largest elements in a collection. A data structure that efficiently finds the maximum is a max-heap (or priority queue).",
            "Put all the stone weights into a max-heap. The heap's top element will always be the heaviest stone.",
            "In a loop, while the heap has more than one stone, extract the top two stones. Calculate the new weight (y - x).",
            "If the new weight is not zero, insert it back into the heap. When the loop finishes, the remaining stone's weight (or 0 if the heap is empty) is the answer.",
          ],
          topicHints: [
            "Array",
            "Heap",
            "Priority Queue",
            "Max-Heap",
            "Greedy",
            "Simulation",
          ],
          tags: ["Arrays", "Heaps", "Greedy"],
          questionLink: {
            questionName: "Last Stone Weight",
            url: "https://leetcode.com/problems/last-stone-weight/",
          },
          similarQuestions: [
            {
              questionName: "Reduce Array Size to The Half",
              url: "https://leetcode.com/problems/reduce-array-size-to-the-half/",
            },
            {
              questionName: "Last Stone Weight II",
              url: "https://leetcode.com/problems/last-stone-weight-ii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Ugly Number II",
          description:
            "An ugly number is a positive integer whose prime factors are limited to 2, 3, and 5. Find the n-th ugly number.",
          exampleTestCase: {
            input: "n = 10",
            output: "12",
          },
          followUp: [
            "Can you solve this with dynamic programming, without using a heap? Discuss the time and space complexity trade-offs of the two approaches.",
            "What if the prime factors were different? For example, 3, 5, and 7.",
          ],
          hints: [
            "Every ugly number is a previous ugly number multiplied by 2, 3, or 5.",
            "This suggests a greedy approach: at each step, the next ugly number must be the smallest among the potential candidates (the current ugly numbers multiplied by 2, 3, and 5).",
            "A min-heap is an excellent data structure to efficiently find the minimum candidate.",
            "Start the heap with 1. Repeatedly extract the minimum element from the heap and push its multiples (by 2, 3, and 5) back into the heap. Use a hash set to avoid adding duplicates to the heap.",
          ],
          topicHints: [
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Dynamic Programming",
            "Greedy",
            "Math",
          ],
          tags: ["Math", "Heaps", "Dynamic Programming"],
          questionLink: {
            questionName: "Ugly Number II",
            url: "https://leetcode.com/problems/ugly-number-ii/",
          },
          similarQuestions: [
            {
              questionName: "Ugly Number III",
              url: "https://leetcode.com/problems/ugly-number-iii/",
            },
            {
              questionName: "Super Ugly Number",
              url: "https://leetcode.com/problems/super-ugly-number/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Two Heaps Pattern",
      problems: [
        {
          name: "Find Median from Data Stream",
          description:
            "Design a data structure that supports two operations: addNum(num) which adds an integer from a data stream, and findMedian() which returns the median of all elements seen so far.",
          exampleTestCase: {
            input:
              "addNum(1), addNum(2), findMedian(), addNum(3), findMedian()",
            output: "null, null, 1.5, null, 2.0",
          },
          followUp: [
            "If all integer numbers from the stream are between 0 and 100, how would you optimize your solution?",
            "What if 99% of all integers from the stream are within a known small range, but 1% are outliers? How would you adapt?",
          ],
          hints: [
            "The median divides a sorted set of numbers into two equal halves. How can you maintain two sets representing the smaller and larger halves of the numbers seen so far?",
            "Use two heaps: a max-heap to store the smaller half of the numbers and a min-heap to store the larger half.",
            "The max-heap allows you to find the largest element in the smaller half in O(1) time. The min-heap allows you to find the smallest element in the larger half in O(1) time. These are the two potential middle elements.",
            "Keep the heaps balanced. After each insertion, ensure that the sizes of the heaps differ by at most 1. If one heap becomes too large, move its root element to the other heap.",
          ],
          topicHints: [
            "Heap",
            "Priority Queue",
            "Two Heaps",
            "Min-Heap",
            "Max-Heap",
            "Data Structure Design",
          ],
          tags: ["Design", "Heaps"],
          questionLink: {
            questionName: "Find Median from Data Stream",
            url: "https://leetcode.com/problems/find-median-from-data-stream/",
          },
          similarQuestions: [
            {
              questionName: "Sliding Window Median",
              url: "https://leetcode.com/problems/sliding-window-median/",
            },
            {
              questionName: "IPO",
              url: "https://leetcode.com/problems/ipo/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Sliding Window Median",
          description:
            "Given an array nums and an integer k, a sliding window of size k moves from the left to the right of the array. Find the median of the numbers in the window at each step.",
          exampleTestCase: {
            input: "nums = [1,3,-1,-3,5,3,6,7], k = 3",
            output: "[1.0, -1.0, -1.0, 3.0, 5.0, 6.0]",
          },
          followUp: [
            "Besides lazy deletion, what other data structures could support efficient addition, removal, and finding the median? (Hint: Balanced Binary Search Trees or Order-Statistic Trees).",
            "Analyze the complexity of the lazy-deletion heap approach.",
          ],
          hints: [
            "This problem combines the 'Find Median from Data Stream' pattern with the 'Sliding Window' pattern.",
            "You can use the two-heap approach to maintain the median of the current window.",
            "The main challenge is efficiently removing the element that slides out of the window. Standard heaps don't support efficient removal of arbitrary elements (it's an O(k) operation).",
            "To optimize removal, you can use 'lazy deletion.' Instead of actually removing the element from the heap, store it in a hash map of elements to be removed. When you access the top of a heap, check if it's in the removal map. If it is, pop it and repeat until the top is a valid element.",
          ],
          topicHints: [
            "Array",
            "Sliding Window",
            "Fixed-size Sliding Window",
            "Heap",
            "Priority Queue",
            "Two Heaps",
            "Min-Heap",
            "Max-Heap",
            "Hash Map",
          ],
          tags: ["Arrays", "Heaps", "Design", "Sliding Window"],
          questionLink: {
            questionName: "Sliding Window Median",
            url: "https://leetcode.com/problems/sliding-window-median/",
          },
          similarQuestions: [
            {
              questionName: "Find Median from Data Stream",
              url: "https://leetcode.com/problems/find-median-from-data-stream/",
            },
            {
              questionName: "Sliding Window Maximum",
              url: "https://leetcode.com/problems/sliding-window-maximum/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Greedy & Other Patterns",
      problems: [
        {
          name: "Merge K Sorted Lists",
          description:
            "You are given an array of k linked-lists lists, where each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
          exampleTestCase: {
            input: "lists = [[1,4,5],[1,3,4],[2,6]]",
            output: "[1,1,2,3,4,4,5,6]",
          },
          followUp: [
            "Analyze the time and space complexity of your solution. Can you compare the heap-based approach with a divide-and-conquer approach where you merge lists pairwise?",
            "How would your solution change if you were merging k sorted arrays instead of linked lists?",
          ],
          hints: [
            "A naive approach is to collect all nodes into a single list and then sort it. What is the time complexity? Can we do better?",
            "At each step of building the final sorted list, you need to find the smallest node among the current heads of all k lists.",
            "A min-heap is perfect for efficiently finding the minimum element among k candidates.",
            "Initialize the min-heap with the head node of each of the k lists. Then, repeatedly extract the minimum node from the heap, add it to your result list, and insert the next node from the same list into the heap.",
          ],
          topicHints: [
            "Linked List",
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Divide and Conquer",
            "Merging",
          ],
          tags: ["Linked Lists", "Heaps", "Divide and Conquer", "Sorting"],
          questionLink: {
            questionName: "Merge K Sorted Lists",
            url: "https://leetcode.com/problems/merge-k-sorted-lists/",
          },
          similarQuestions: [
            {
              questionName: "Merge Two Sorted Lists",
              url: "https://leetcode.com/problems/merge-two-sorted-lists/",
            },
            {
              questionName: "Ugly Number II",
              url: "https://leetcode.com/problems/ugly-number-ii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Task Scheduler",
          description:
            "Given a character array tasks and a cooldown period n between identical tasks, find the minimum number of time intervals required to complete all tasks. The CPU can either execute a task or be idle in one interval.",
          exampleTestCase: {
            input: 'tasks = ["A","A","A","B","B","B"], n = 2',
            output: "8",
          },
          followUp: [
            "Can you derive a mathematical formula to solve this problem in O(1) time (after an initial O(N) frequency count), without simulating the process?",
            "How would the problem change if different tasks had different cooldown periods?",
          ],
          hints: [
            "This is a scheduling problem. At each time step, what is the best task to execute? A greedy approach seems promising.",
            "The best task to execute is the one with the highest remaining frequency, as this is the most constrained task.",
            "A max-heap is a great way to keep track of the frequencies of available tasks.",
            "Simulate the process. In each cycle of n+1 time units, pick up to n+1 of the most frequent tasks from the heap. Decrease their counts and add them back if their count is still greater than zero. Add n+1 to your total time, or if it's the last cycle, add the number of tasks you actually processed.",
          ],
          topicHints: [
            "Array",
            "Greedy",
            "Heap",
            "Priority Queue",
            "Max-Heap",
            "Hash Map",
            "Frequency Count",
          ],
          tags: ["Arrays", "Greedy", "Heaps"],
          questionLink: {
            questionName: "Task Scheduler",
            url: "https://leetcode.com/problems/task-scheduler/",
          },
          similarQuestions: [
            {
              questionName: "Reorganize String",
              url: "https://leetcode.com/problems/reorganize-string/",
            },
            {
              questionName: "Rearrange String k Distance Apart",
              url: "https://leetcode.com/problems/rearrange-string-k-distance-apart/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Meeting Rooms II",
          description:
            "Given an array of meeting time intervals, return the minimum number of conference rooms required.",
          exampleTestCase: {
            input: "intervals = [[0, 30],[5, 10],[15, 20]]",
            output: "2",
          },
          followUp: [
            "What if the meetings have different priorities and you want to schedule the highest-priority meetings first?",
            "How would you modify your solution to find which rooms each meeting is assigned to?",
          ],
          hints: [
            "Sort the meeting intervals by their start times.",
            "Use a min-heap to keep track of the end times of the meetings. The size of the heap at any point will be the number of rooms currently in use.",
            "Iterate through the sorted intervals. For each meeting, check if the earliest ending meeting (the root of the min-heap) has already finished. If so, a room is free, and you can 'replace' that meeting's end time with the current meeting's end time.",
            "If no room is free, a new room is needed. In this case, simply add the current meeting's end time to the heap. The final size of the heap is the minimum number of rooms required.",
          ],
          topicHints: [
            "Array",
            "Sorting",
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Interval Problems",
            "Greedy",
          ],
          tags: ["Arrays", "Greedy", "Heaps", "Interval Problems"],
          questionLink: {
            questionName: "Meeting Rooms II",
            url: "https://leetcode.com/problems/meeting-rooms-ii/",
          },
          similarQuestions: [
            {
              questionName: "Merge Intervals",
              url: "https://leetcode.com/problems/merge-intervals/",
            },
            {
              questionName: "Minimum Number of Arrows to Burst Balloons",
              url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "The Skyline Problem",
          description:
            "Given a list of buildings, return the skyline in the form of a list of key points.",
          exampleTestCase: {
            input:
              "buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]",
            output: "[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]",
          },
          followUp: [
            "How would you adapt the solution for a 3D skyline?",
            "What if the buildings could be non-rectangular?",
          ],
          hints: [
            "This problem can be solved using a sweep-line algorithm. The key points of the skyline only occur at the start or end of a building.",
            "Create a list of 'events' from the buildings, where each event is a pair (x-coordinate, height). Start events are positive heights, and end events are negative heights. Sort these events by x-coordinate.",
            "Use a max-heap to keep track of the heights of all buildings that are currently active (i.e., the sweep-line is currently passing through them).",
            "Iterate through the sorted events. For each event, update the max-heap. If the current highest height in the heap changes, a new key point is found.",
          ],
          topicHints: [
            "Advanced Algorithms",
            "Heap",
            "Priority Queue",
            "Max-Heap",
            "Sweep Line",
            "Computational Geometry",
          ],
          tags: ["Advanced Algorithms", "Heaps", "Computational Geometry"],
          questionLink: {
            questionName: "The Skyline Problem",
            url: "https://leetcode.com/problems/the-skyline-problem/",
          },
          similarQuestions: [
            {
              questionName:
                "The City with the Smallest Number of Neighbors at a Threshold Distance",
              url: "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
            },
            {
              questionName:
                "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit",
              url: "https://leetcode.com/problems/longest-continuous-subarray-with-absolute-diff-less-than-or-equal-to-limit/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Interview Prep",
        },
        {
          name: "Maximum Subsequence Score",
          description:
            "Given two integer arrays nums1 and nums2 of equal length n and an integer k, find the maximum possible score. The score is defined as the sum of a chosen subsequence of k elements from nums1 multiplied by the minimum element in the corresponding subsequence of nums2.",
          exampleTestCase: {
            input: "nums1 = [1,3,3,2], nums2 = [2,1,3,4], k = 3",
            output: "12",
          },
          followUp: [
            "Can you generalize this approach to find the maximum score for any k from 1 to n?",
            "How would the solution change if you had more than two arrays?",
          ],
          hints: [
            "This is a greedy problem. To maximize the product (sum * minimum), you should try to maximize both terms.",
            "Sort the pairs (nums1[i], nums2[i]) in descending order based on nums2 values. This allows you to fix the 'minimum' of the score and iterate through all possible candidates.",
            "As you iterate, use a min-heap to keep track of the k largest elements from nums1 so far. This allows you to efficiently maintain the sum of the k largest elements.",
            "For each element, add its nums1 value to the sum and to the min-heap. If the heap size exceeds k, remove the smallest element (the root) and subtract it from the sum. The current score is the current sum multiplied by the current nums2 value.",
          ],
          topicHints: [
            "Array",
            "Sorting",
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Greedy",
          ],
          tags: ["Arrays", "Greedy", "Heaps", "Sorting"],
          questionLink: {
            questionName: "Maximum Subsequence Score",
            url: "https://leetcode.com/problems/maximum-subsequence-score/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Cost to Hire K Workers",
              url: "https://leetcode.com/problems/minimum-cost-to-hire-k-workers/",
            },
            {
              questionName: "Find Kth Smallest Pair Distance",
              url: "https://leetcode.com/problems/find-k-th-smallest-pair-distance/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Find K Pairs with Smallest Sums",
          description:
            "Given two sorted integer arrays nums1 and nums2 and an integer k, return the k pairs with the smallest sums.",
          exampleTestCase: {
            input: "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
            output: "[[1,2], [1,4], [1,6]]",
          },
          followUp: [
            "What if the arrays were not sorted? How would that change the solution?",
            "What if you had more than two arrays?",
          ],
          hints: [
            "The problem is to find the k smallest sums. This is a classic 'Top K' problem on a stream of sums.",
            "A brute-force approach would generate all pairs and then sort them, which is inefficient. A more efficient approach is to use a min-heap to keep track of the smallest possible sums.",
            "Initialize the min-heap with the first k pairs, specifically (nums1[i] + nums2[0], i, 0) for i < k. The heap should store the sum and the indices of the elements.",
            "Repeatedly extract the minimum sum from the heap. For a pair (sum, i, j), add the next possible pair (nums1[i] + nums2[j+1], i, j+1) to the heap if j+1 is within bounds. This ensures you explore the smallest sums first.",
          ],
          topicHints: [
            "Array",
            "Sorting",
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Searching",
          ],
          tags: ["Arrays", "Searching", "Heaps"],
          questionLink: {
            questionName: "Find K Pairs with Smallest Sums",
            url: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/",
          },
          similarQuestions: [
            {
              questionName: "Kth Smallest Element in a Sorted Matrix",
              url: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
            },
            {
              questionName: "Merge K Sorted Lists",
              url: "https://leetcode.com/problems/merge-k-sorted-lists/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Design & Implementation",
      problems: [
        {
          name: "Design a Priority Queue",
          description:
            "Design and implement a Priority Queue (or Heap) data structure from scratch. It should support insert (or push) and extract_max (or extract_min) operations. The underlying structure should be an array or list.",
          exampleTestCase: {
            input:
              "pq = PriorityQueue(); pq.insert(3); pq.insert(5); pq.insert(1); pq.extract_max(); pq.extract_max()",
            output: "null, null, null, 5, 3",
          },
          followUp: [
            "Implement the heapify operation, which can build a heap from an unsorted array in O(n) time. Explain why it's more efficient than inserting n elements one by one.",
            "How would you implement a delete(index) operation that removes an element at an arbitrary index in the heap array? What is its time complexity?",
          ],
          hints: [
            "A binary heap is a complete binary tree that can be efficiently represented using an array.",
            "For a node at index i, its left child is at 2*i + 1, its right child is at 2*i + 2, and its parent is at floor((i-1)/2).",
            "For insertion, add the new element to the end of the array and then 'bubble it up' (or 'sift up') by swapping it with its parent until the heap property is restored.",
            "For extraction, swap the root with the last element, remove the last element, and then 'bubble down' (or 'sift down') the new root by swapping it with its smallest (for a min-heap) or largest (for a max-heap) child until the heap property is restored.",
          ],
          topicHints: [
            "Data Structure Design",
            "Heap",
            "Tree Data Structure",
            "Array",
            "Heapify",
            "Sift-up/Sift-down",
          ],
          tags: ["Design", "Implementation", "Heaps", "Trees"],
          questionLink: {
            questionName: "Design a Priority Queue",
            url: "https://www.geeksforgeeks.org/problems/operations-on-binary-min-heap/1",
          },
          similarQuestions: [
            {
              questionName: "Kth Largest Element in an Array",
              url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
            },
            {
              questionName: "Find Median from Data Stream",
              url: "https://leetcode.com/problems/find-median-from-data-stream/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
      ],
    },
  ],
};
