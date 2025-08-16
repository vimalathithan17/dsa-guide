export const sortingData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Sorting and Searching",
  description: "Fundamental algorithms for ordering and finding data.",
  tips: [
    "Know the time/space complexities of major sorting algorithms (Merge, Quick, Heap).",
    "Binary search is essential and applies to more than just sorted arrays.",
  ],

  problems: [],
  subcategories: [
    {
      name: "Core Searching Algorithms",
      problems: [
        {
          name: "Binary Search",
          description:
            "Implement binary search to find a target value in a sorted array. Return the index if the target is found, otherwise return -1. Your algorithm must have an O(log n) runtime complexity.",
          exampleTestCase: {
            input: "nums = [-1,0,3,5,9,12], target = 9",
            output: "4",
          },
          hints: [
            "Think about how you can eliminate half of the search space in each step.",
            "You'll need three pointers: `left`, `right`, and `mid`. How do you update `left` and `right` based on the comparison between the middle element and the target?",
            "What is the loop termination condition? Should it be `left < right` or `left <= right`? Consider edge cases like an empty array or an array with one element.",
          ],
          followUp: [
            "What happens if the array contains duplicate elements? How would you modify the algorithm to find the first or last occurrence of the target?",
            "Could you implement binary search recursively instead of iteratively? What are the trade-offs?",
          ],
          topicHints: ["Binary Search", "Divide and Conquer"],
          tags: ["Arrays", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Binary Search",
            url: "https://leetcode.com/problems/binary-search/",
          },
          similarQuestions: [
            {
              questionName: "Search Insert Position",
              url: "https://leetcode.com/problems/search-insert-position/",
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
          name: "Find First and Last Position of Element in Sorted Array",
          description:
            "Given a sorted array of integers, find the starting and ending position of a given target value. If the target is not found, return [-1, -1]. The algorithm's runtime complexity should be O(log n).",
          exampleTestCase: {
            input: "nums = [5,7,7,8,8,10], target = 8",
            output: "[3,4]",
          },
          hints: [
            "This problem requires finding the boundaries of the target value. A standard binary search finds *an* instance of the target, but not necessarily the first or last.",
            "Consider running two modified binary searches. One to find the leftmost index (the first position) and another to find the rightmost index (the last position).",
            "For the leftmost search, if `nums[mid] == target`, you've found a potential answer, but there might be another one to the left. So, you should try to continue searching in the left half (`right = mid - 1`). How would you adapt this logic for the rightmost search?",
          ],
          followUp: [
            "Can you solve this with a single modified binary search pass instead of two separate ones?",
            "How would you write a single function `search(target, findFirst)` that can find either boundary based on a boolean flag?",
          ],
          topicHints: ["Binary Search"],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName:
              "Find First and Last Position of Element in Sorted Array",
            url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Binary Search",
              url: "https://leetcode.com/problems/binary-search/",
            },
            {
              questionName: "Search Insert Position",
              url: "https://leetcode.com/problems/search-insert-position/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Search Insert Position",
          description:
            "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.",
          exampleTestCase: {
            input: "nums = [1,3,5,6], target = 2",
            output: "1",
          },
          hints: [
            "This is a variation of binary search. You are looking for the 'lower bound' of the target.",
            "The 'lower bound' is the index of the first element in the array that is greater than or equal to the target.",
            "During binary search, if `nums[mid] < target`, you know the insertion point must be to the right of `mid`. If `nums[mid] >= target`, `mid` could be the insertion point, but there might be one earlier, so you search to the left. The `left` pointer at the end of the loop will be your answer.",
          ],
          followUp: [
            "How would you modify the solution if the array could contain duplicates?",
            "Does the standard library of your preferred language have a function for this (e.g., `std::lower_bound` in C++, `bisect_left` in Python)? How does it work?",
          ],
          topicHints: ["Binary Search"],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "Search Insert Position",
            url: "https://leetcode.com/problems/search-insert-position/",
          },
          similarQuestions: [
            {
              questionName: "Binary Search",
              url: "https://leetcode.com/problems/binary-search/",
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
      ],
    },
    {
      name: "Sorting Algorithms & Implementations",
      problems: [
        {
          name: "Quick Sort Implementation",
          description:
            "Implement the quicksort algorithm to sort an array. Experiment with different pivot selection strategies (e.g., first element, last element, random, median of three).",
          exampleTestCase: {
            input: "[10, 7, 8, 9, 1, 5]",
            output: "[1, 5, 7, 8, 9, 10]",
          },
          hints: [
            "Quicksort is a recursive, divide-and-conquer algorithm. The main steps are: Pivot, Partition, Recurse.",
            "The core of the algorithm is the `partition` function. It takes a pivot element, rearranges the array such that all elements smaller than the pivot are to its left, and all elements greater are to its right. It then returns the final index of the pivot.",
            "After partitioning, you recursively call quicksort on the subarray to the left of the pivot and the subarray to the right.",
          ],
          followUp: [
            "What is the worst-case time complexity of Quicksort, and what kind of input triggers it? How can a randomized pivot help mitigate this?",
            "Quicksort is an in-place sorting algorithm. What does 'in-place' mean, and what is its space complexity (considering the recursion stack)?",
          ],
          topicHints: [
            "Quicksort",
            "Partitioning",
            "Divide and Conquer",
            "Recursion",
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
          name: "Merge Sort Implementation",
          description:
            "Implement the merge sort algorithm to sort an array. Analyze its time and space complexity.",
          exampleTestCase: {
            input: "[12, 11, 13, 5, 6, 7]",
            output: "[5, 6, 7, 11, 12, 13]",
          },
          hints: [
            "Merge sort is also a recursive, divide-and-conquer algorithm. The main steps are: Divide, Recurse, Conquer (Merge).",
            "The 'Divide' step is simple: split the array into two halves until you have arrays of size 1.",
            "The core of the algorithm is the `merge` function. It takes two *sorted* subarrays and merges them into a single sorted array. You'll likely need a temporary array to do this.",
          ],
          followUp: [
            "Can Merge Sort be implemented in-place? What are the challenges and trade-offs of an in-place implementation?",
            "Merge Sort's time complexity is always O(n log n), regardless of the input. Why is it stable and not adaptive?",
          ],
          topicHints: [
            "Merge Sort",
            "Divide and Conquer",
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
              questionName: "Merge Sorted Array",
              url: "https://leetcode.com/problems/merge-sorted-array/",
            },
            {
              questionName: "Merge Two Sorted Lists",
              url: "https://leetcode.com/problems/merge-two-sorted-lists/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Counting Sort",
          description:
            "Sort an array of integers using counting sort. The range of input integers is known and limited.",
          exampleTestCase: {
            input: "arr = [4, 2, 2, 8, 3, 3, 1], range = 1 to 8",
            output: "[1, 2, 2, 3, 3, 4, 8]",
          },
          hints: [
            "Counting sort is a non-comparison sort. It works by counting the occurrences of each distinct element.",
            "You will need an auxiliary `count` array. The size of this array depends on the range of the input values.",
            "First, iterate through the input array and populate the `count` array. `count[i]` will store the number of times `i` appears.",
            "To make the sort stable, modify the `count` array so that `count[i]` contains the actual position of that element in the output array. You can do this by accumulating the counts (`count[i] += count[i-1]`).",
          ],
          followUp: [
            "Why is Counting Sort not a comparison-based sort? What are its limitations regarding the range of input values?",
            "Why is it important to iterate the input array from right-to-left when building the final sorted array? (Hint: stability).",
          ],
          topicHints: [
            "Counting Sort",
            "Hashing",
            "Non-Comparison Sort",
            "Frequency Count",
          ],
          tags: ["Arrays", "Sorting", "Implementation"],
          questionLink: {
            questionName: "Counting Sort",
            url: "https://www.geeksforgeeks.org/problems/counting-sort/1",
          },
          similarQuestions: [
            {
              questionName: "Sort Colors",
              url: "https://leetcode.com/problems/sort-colors/",
            },
            {
              questionName: "H-Index",
              url: "https://leetcode.com/problems/h-index/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Radix Sort",
          description:
            "Implement the radix sort algorithm to sort an array of non-negative integers digit by digit.",
          exampleTestCase: {
            input: "[170, 45, 75, 90, 802, 24, 2, 66]",
            output: "[2, 24, 45, 66, 75, 90, 170, 802]",
          },
          hints: [
            "Radix sort sorts numbers by processing individual digits. It's a non-comparison sort.",
            "You need a stable sorting subroutine. Counting sort is a perfect choice for this.",
            "Starting from the least significant digit (LSD) to the most significant digit (MSD), sort the array using your stable sort (like counting sort) based on the current digit.",
          ],
          followUp: [
            "How would you adapt Radix Sort to handle negative numbers or strings?",
            "What is the time complexity of Radix Sort in terms of `n` (number of elements) and `d` (number of digits in the maximum number)?",
          ],
          topicHints: ["Radix Sort", "Counting Sort", "Non-Comparison Sort"],
          tags: ["Arrays", "Sorting", "Implementation"],
          questionLink: {
            questionName: "Radix Sort",
            url: "https://www.geeksforgeeks.org/problems/radix-sort/1",
          },
          similarQuestions: [
            {
              questionName: "Maximum Gap",
              url: "https://leetcode.com/problems/maximum-gap/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Searching on Rotated Arrays",
      problems: [
        {
          name: "Search in Rotated Sorted Array",
          description:
            "Search for a target value in a sorted array that has been rotated at an unknown pivot. The array contains distinct values.",
          exampleTestCase: {
            input: "nums = [4,5,6,7,0,1,2], target = 0",
            output: "4",
          },
          hints: [
            "The array is made of two sorted subarrays. The key is to figure out which half the `mid` pointer is in.",
            "Perform a binary search. In each step, calculate `mid`.",
            "Check if the left half (`nums[left]` to `nums[mid]`) is sorted by checking if `nums[left] <= nums[mid]`.",
            "If it is, check if the `target` lies within this sorted half. If yes, search there (`right = mid - 1`). Otherwise, search in the other half (`left = mid + 1`). If the left half isn't sorted, it means the right half must be. Apply the same logic.",
          ],
          followUp: [
            "How does the presence of duplicate elements affect the time complexity? (This leads to 'Search in Rotated Sorted Array II').",
            "Could you first find the pivot point (the minimum element) and then run a standard binary search on the correct subarray? Compare the complexity of this two-step approach versus the one-pass approach.",
          ],
          topicHints: ["Binary Search", "Array Traversal", "Pointers"],
          tags: ["Arrays", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Search in Rotated Sorted Array",
            url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Find Minimum in Rotated Sorted Array",
              url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
            },
            {
              questionName: "Search in Rotated Sorted Array II",
              url: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Find Minimum in Rotated Sorted Array",
          description:
            "Find the minimum element in a sorted array that has been rotated at an unknown pivot. The array contains unique elements.",
          exampleTestCase: {
            input: "nums = [3,4,5,1,2]",
            output: "1",
          },
          hints: [
            "The minimum element is the only element whose previous element is greater than it. This is the pivot point.",
            "Use binary search. Compare the middle element `nums[mid]` with the element at the right end `nums[right]`.",
            "If `nums[mid] > nums[right]`, the pivot (and thus the minimum element) must be in the right half (from `mid + 1` to `right`).",
            "If `nums[mid] <= nums[right]`, the minimum element is in the left half (including `mid`), so we can discard the right half.",
          ],
          followUp: [
            "How would you find the pivot index (the index of the minimum element) itself?",
            "Once you find the minimum, how does that help you search for an arbitrary target value in the array?",
          ],
          topicHints: ["Binary Search", "Array Traversal"],
          tags: ["Arrays", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Find Minimum in Rotated Sorted Array",
            url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Search in Rotated Sorted Array",
              url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
            },
            {
              questionName: "Find Minimum in Rotated Sorted Array II",
              url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Search in Rotated Sorted Array II",
          description:
            "Search for a target value in a sorted array that has been rotated at an unknown pivot, which may contain duplicates.",
          exampleTestCase: {
            input: "nums = [2,5,6,0,0,1,2], target = 0",
            output: "true",
          },
          hints: [
            "This is a follow-up to the original 'Search in Rotated Sorted Array'. The challenge is handling duplicates.",
            "The core logic is the same, but there's one tricky case: when `nums[left] == nums[mid] == nums[right]`.",
            "In this specific case, you can't determine which half is sorted. For example, `[3,1,3,3,3]` and `[3,3,3,1,3]`. The only safe move is to shrink the search space by one from both ends (`left++`, `right--`). This is why the worst-case complexity degrades to O(n).",
          ],
          followUp: [
            "How do duplicates affect the time complexity compared to the version without duplicates? Explain the worst-case scenario.",
            "Why does this problem only ask for a boolean `true/false` return, while the original asks for the index?",
          ],
          topicHints: ["Binary Search", "Array Traversal", "Edge Cases"],
          tags: ["Arrays", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Search in Rotated Sorted Array II",
            url: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
          },
          similarQuestions: [
            {
              questionName: "Search in Rotated Sorted Array",
              url: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Find Minimum in Rotated Sorted Array II",
          description:
            "Find the minimum element in a sorted array that has been rotated at an unknown pivot, which may contain duplicates.",
          exampleTestCase: {
            input: "nums = [2,2,2,0,1]",
            output: "0",
          },
          hints: [
            "This is similar to the original 'Find Minimum' problem, but with duplicates.",
            "The logic is mostly the same, comparing `nums[mid]` with `nums[right]`. If `nums[mid] < nums[right]`, the minimum is in the left half. If `nums[mid] > nums[right]`, the minimum is in the right half.",
            "The tricky case is when `nums[mid] == nums[right]`. In this situation, you can't be sure where the pivot lies. The safe move is to discard the rightmost element (`right--`) and continue.",
          ],
          followUp: [
            "What is the worst-case time complexity, and what kind of input causes it?",
            "Compare the logic here with 'Search in Rotated Sorted Array II'. How is the handling of duplicates similar or different?",
          ],
          topicHints: ["Binary Search", "Array Traversal", "Edge Cases"],
          tags: ["Arrays", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Find Minimum in Rotated Sorted Array II",
            url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
          },
          similarQuestions: [
            {
              questionName: "Find Minimum in Rotated Sorted Array",
              url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Binary Search on the Answer",
      problems: [
        {
          name: "Koko Eating Bananas",
          description:
            "Koko has n piles of bananas and h hours to eat them all. She can choose her eating speed k (bananas per hour). Find the minimum integer k such that she can eat all bananas within h hours.",
          exampleTestCase: {
            input: "piles = [3,6,7,11], h = 8",
            output: "4",
          },
          hints: [
            "The problem asks for the *minimum* speed `k`. This suggests that if a speed `k` works, any speed `k' > k` will also work. This monotonic property is a huge clue.",
            "This structure allows you to use binary search on the *answer* (the speed `k`).",
            "What's the possible range for `k`? The minimum possible speed is 1. What's the maximum possible speed? (Hint: The fastest she would ever need to eat is the size of the largest pile).",
            "For a given speed `k` (your `mid` value), write a helper function to calculate the total hours needed. If the hours are `≤ h`, it means `k` is a possible answer, so you can try for a smaller speed. Otherwise, you need a larger speed.",
          ],
          followUp: [
            "What is the search space for the eating speed `k`? How do you determine the lower and upper bounds for your binary search precisely?",
            "What is the time complexity of the helper function that calculates the hours for a given speed `k`? How does this affect the overall complexity?",
          ],
          topicHints: ["Binary Search on Answer"],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "Koko Eating Bananas",
            url: "https://leetcode.com/problems/koko-eating-bananas/",
          },
          similarQuestions: [
            {
              questionName: "Capacity To Ship Packages Within D Days",
              url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
            },
            {
              questionName: "Split Array Largest Sum",
              url: "https://leetcode.com/problems/split-array-largest-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Capacity To Ship Packages Within D Days",
          description:
            "A conveyor belt has n packages, with weights[i] being the weight of the i-th package. We need to ship these packages in D days. Find the least weight capacity of the ship that will result in all the packages being shipped within D days.",
          exampleTestCase: {
            input: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5",
            output: "15",
          },
          hints: [
            "The problem asks for the *least* capacity. If a capacity `C` works, any capacity `C' > C` will also work. This monotonic property suggests binary search on the answer.",
            "What is the search space for the capacity? The minimum possible capacity must be at least the weight of the heaviest single package. The maximum possible capacity could be the sum of all weights.",
            "For a given capacity `C` (your `mid` value), write a helper function to check if it's possible to ship all packages within `D` days.",
            "In the helper function, greedily load packages onto the ship for day 1 until the next package exceeds capacity `C`. Then move to day 2, and so on. Count how many days you need.",
          ],
          followUp: [
            "Explain the logic for setting the lower and upper bounds of the search space for the ship's capacity. Why can't the capacity be less than the max individual weight?",
            "This problem is structurally identical to 'Koko Eating Bananas' and 'Split Array Largest Sum'. What is the underlying pattern?",
          ],
          topicHints: ["Binary Search on Answer", "Greedy"],
          tags: ["Arrays", "Searching", "Greedy"],
          questionLink: {
            questionName: "Capacity To Ship Packages Within D Days",
            url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
          },
          similarQuestions: [
            {
              questionName: "Split Array Largest Sum",
              url: "https://leetcode.com/problems/split-array-largest-sum/",
            },
            {
              questionName: "Koko Eating Bananas",
              url: "https://leetcode.com/problems/koko-eating-bananas/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Aggressive Cows",
          description:
            "Given N stalls and C aggressive cows. The stalls are located at N different positions (coordinates given in an array). You need to place the C cows into the stalls such that the minimum distance between any two cows is as large as possible. Return this maximum possible minimum distance.",
          exampleTestCase: {
            input: "stalls = [1, 2, 8, 4, 9], C = 3",
            output: "3",
          },
          hints: [
            "The problem asks to *maximize* the *minimum* distance. This structure is a classic indicator for binary search on the answer.",
            "If we can place the cows with a minimum distance of `d`, we can also place them with any distance `d' < d`. This monotonicity allows binary search.",
            "The search space for the distance `d` is from 1 to (max_position - min_position).",
            "Write a helper function `canPlace(distance)` that checks if it's possible to place `C` cows with at least `distance` between them. Greedily place the first cow at the first stall, then iterate and place the next cow at the first stall that satisfies the minimum distance requirement.",
          ],
          followUp: [
            "Walk through how the `canPlace` helper function works. Why is the greedy placement strategy optimal for this check?",
            "Why is it necessary to sort the stall positions first?",
          ],
          topicHints: ["Binary Search on Answer", "Greedy", "Sorting"],
          tags: ["Arrays", "Searching", "Greedy", "Sorting"],
          questionLink: {
            questionName: "Aggressive Cows",
            url: "https://www.geeksforgeeks.org/problems/aggressive-cows/0",
          },
          similarQuestions: [
            {
              questionName: "Magnetic Force Between Two Balls",
              url: "https://leetcode.com/problems/magnetic-force-between-two-balls/",
            },
            {
              questionName: "Capacity To Ship Packages Within D Days",
              url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Split Array Largest Sum",
          description:
            "Given an array nums which consists of non-negative integers and an integer k, split the array into k non-empty subarrays. Find the minimum possible value of the largest sum among these k subarrays.",
          exampleTestCase: {
            input: "nums = [7,2,5,10,8], k = 2",
            output: "18",
          },
          hints: [
            "This problem asks to *minimize* the *largest* sum. This is another classic 'Binary Search on the Answer' problem.",
            "If we can achieve a largest-sum-of-a-subarray of `S`, we can also achieve any `S' > S`.",
            "The search space for the answer `S` is from `max(nums)` to `sum(nums)`.",
            "Write a helper function `canSplit(max_sum)` that checks if the array can be split into `k` or fewer subarrays, where no subarray has a sum greater than `max_sum`. Use a greedy approach similar to the 'Aggressive Cows' and 'Shipping Packages' problems.",
          ],
          followUp: [
            "This problem can also be solved with dynamic programming. Compare the DP approach with the binary search approach in terms of time and space complexity.",
            "Why does the helper function check for `k` *or fewer* subarrays, not exactly `k`?",
          ],
          topicHints: [
            "Binary Search on Answer",
            "Greedy",
            "Dynamic Programming",
            "Prefix Sums",
          ],
          tags: [
            "Arrays",
            "Searching",
            "Greedy",
            "Dynamic Programming",
            "Divide and Conquer",
          ],
          questionLink: {
            questionName: "Split Array Largest Sum",
            url: "https://leetcode.com/problems/split-array-largest-sum/",
          },
          similarQuestions: [
            {
              questionName: "Capacity To Ship Packages Within D Days",
              url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Other Applications & Variations",
      problems: [
        {
          name: "Median of Two Sorted Arrays",
          description:
            "Given two sorted arrays, nums₁ and nums₂, of sizes m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log(m+n)).",
          exampleTestCase: {
            input: "nums₁ = [1,3], nums₂ = [2]",
            output: "2.00000",
          },
          hints: [
            "The median is the element that partitions the combined, sorted array into two equal halves.",
            "Instead of merging the arrays, can you find the correct partition point in both arrays simultaneously?",
            "Try to apply binary search on the smaller of the two arrays to find its partition point (`partitionX`). The partition point in the other array (`partitionY`) is then determined by the total number of elements.",
            "The key condition to check is if the elements at the partition boundaries are in the correct order. Specifically, is `maxLeftX` ≤ `minRightY` AND `maxLeftY` ≤ `minRightX`?",
          ],
          followUp: [
            "How would you find the k-th smallest element in the combined sorted array?",
            "What are the edge cases to consider? (e.g., one array is empty, arrays have different lengths, even/odd total number of elements).",
          ],
          topicHints: ["Binary Search", "Partitioning", "Divide and Conquer"],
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
          prepPriority: "Advanced Topic",
        },
        {
          name: "Find Smallest Letter Greater Than Target",
          description:
            "Given a sorted array of characters `letters` and a character `target`, find the smallest character in the array that is lexicographically greater than the target. The letters wrap around.",
          exampleTestCase: {
            input: 'letters = ["c","f","j"], target = "a"',
            output: '"c"',
          },
          hints: [
            "This is a classic binary search problem with a slight twist.",
            "You are looking for the first element that is strictly greater than the target.",
            "What happens if no such element exists in the array? The 'wrap-around' rule gives you a clue for what to return in this case. (The first element of the array).",
          ],
          followUp: [
            "What is the one edge case that the 'wrap-around' rule specifically handles? How would the solution change if there was no wrap-around?",
            "Can you solve this with a single line of code in languages that have built-in functions for finding the upper bound?",
          ],
          topicHints: ["Binary Search"],
          tags: ["Arrays", "Searching", "Strings"],
          questionLink: {
            questionName: "Find Smallest Letter Greater Than Target",
            url: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/",
          },
          similarQuestions: [
            {
              questionName: "Binary Search",
              url: "https://leetcode.com/problems/binary-search/",
            },
            {
              questionName: "Search Insert Position",
              url: "https://leetcode.com/problems/search-insert-position/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Find Peak Element",
          description:
            "A peak element is an element that is strictly greater than its neighbors. Find a peak element and return its index. You may imagine that nums[-1] = nums[n] = -∞.",
          exampleTestCase: {
            input: "nums = [1,2,3,1]",
            output: "2",
          },
          hints: [
            "The problem guarantees a solution and asks for O(log n) time, which strongly suggests binary search.",
            "Compare the middle element `nums[mid]` with its right neighbor `nums[mid + 1]`.",
            "If `nums[mid] < nums[mid + 1]`, it means we are on an 'uphill' slope, so a peak must exist to the right. Search in the right half.",
            "If `nums[mid] > nums[mid + 1]`, we are on a 'downhill' slope, so a peak is either at `mid` or to its left. Search in the left half.",
          ],
          followUp: [
            "The problem guarantees a solution exists. Can you explain why a peak must always exist in any given array under these conditions?",
            "What if the array could contain multiple peaks? Does the algorithm need to change to find any one of them?",
          ],
          topicHints: ["Binary Search"],
          tags: ["Arrays", "Searching", "Divide and Conquer"],
          questionLink: {
            questionName: "Find Peak Element",
            url: "https://leetcode.com/problems/find-peak-element/",
          },
          similarQuestions: [
            {
              questionName: "Peak Index in a Mountain Array",
              url: "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
            },
            {
              questionName: "Find a Peak Element II",
              url: "https://leetcode.com/problems/find-a-peak-element-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Sqrt(x)",
          description:
            "Given a non-negative integer x, compute and return its square root. Since the return type is an integer, the decimal digits are truncated.",
          exampleTestCase: {
            input: "x = 8",
            output: "2",
          },
          hints: [
            "We are looking for the largest integer `k` such that `k * k <= x`.",
            "This can be solved with binary search. The search space for `k` is from 0 to `x`.",
            "In each step of the binary search, consider `mid`. If `mid * mid > x`, then `mid` is too large. Otherwise, `mid` could be our answer, so we store it and try to find a larger one.",
          ],
          followUp: [
            "Can you solve this using Newton's method? What are the advantages of that approach?",
            "Why is it important to use a 64-bit integer type (long long in C++) for `mid * mid` to avoid overflow?",
          ],
          topicHints: ["Binary Search", "Integer Division"],
          tags: ["Searching", "Math"],
          questionLink: {
            questionName: "Sqrt(x)",
            url: "https://leetcode.com/problems/sqrtx/",
          },
          similarQuestions: [
            {
              questionName: "Valid Perfect Square",
              url: "https://leetcode.com/problems/valid-perfect-square/",
            },
            {
              questionName: "Pow(x, n)",
              url: "https://leetcode.com/problems/powx-n/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Merge Sorted Array",
          description:
            "Given two sorted integer arrays nums₁ and nums₂, merge nums₂ into nums₁ as one sorted array. The merged array should be stored in nums₁. `nums₁` has enough space to hold both arrays.",
          exampleTestCase: {
            input: "nums₁ = [1,2,3,0,0,0], m = 3, nums₂ = [2,5,6], n = 3",
            output: "nums₁ becomes [1,2,2,3,5,6]",
          },
          hints: [
            "A naive approach would be to copy `nums₂` to the end of `nums₁` and then sort, but that's not O(m+n).",
            "If you try to merge from the beginning, you will have to shift elements in `nums₁` every time you place an element from `nums₂`. This is inefficient.",
            "Think about filling `nums₁` from the back. Use three pointers: one for the last element of the initial part of `nums₁` (`p1`), one for the last element of `nums₂` (`p2`), and one for the last position of the merged array in `nums₁` (`p_merged`).",
          ],
          followUp: [
            "The optimal solution involves filling `nums₁` from the end. Why is this more efficient than filling it from the beginning?",
            "What happens if one of the arrays is exhausted before the other? How do you handle the remaining elements?",
          ],
          topicHints: ["Two Pointers", "Merging", "In-place Modification"],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "Merge Sorted Array",
            url: "https://leetcode.com/problems/merge-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Merge Two Sorted Lists",
              url: "https://leetcode.com/problems/merge-two-sorted-lists/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Two Sum II - Input Array Is Sorted",
          description:
            "Given a 1-indexed sorted array of integers, find two numbers that add up to a specific target number. Your solution should use only constant extra space.",
          exampleTestCase: {
            input: "numbers = [2,7,11,15], target = 9",
            output: "[1,2]",
          },
          hints: [
            "The array is sorted. This is a major hint.",
            "Think about using two pointers, one starting at the beginning (`left`) and one at the end (`right`).",
            "Calculate the sum of the elements at the two pointers. If the sum is less than the target, you need a larger sum, so move the `left` pointer forward. If it's greater, you need a smaller sum, so move the `right` pointer backward.",
          ],
          followUp: [
            "Compare the two-pointer approach with a binary search approach for this problem. What are the time and space complexity trade-offs?",
            "Why wouldn't a hash map approach (common for the original Two Sum) be optimal here, considering the 'constant extra space' constraint?",
          ],
          topicHints: ["Two Pointers", "Binary Search"],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "Two Sum II - Input Array Is Sorted",
            url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
          },
          similarQuestions: [
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
            {
              questionName: "3Sum",
              url: "https://leetcode.com/problems/3sum/",
            },
            {
              questionName: "Container With Most Water",
              url: "https://leetcode.com/problems/container-with-most-water/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Kth Largest Element in an Array",
          description:
            "Find the k-th largest element in an unsorted array. Note that it is the k-th largest element in the sorted order, not the k-th distinct element.",
          exampleTestCase: {
            input: "nums = [3,2,1,5,6,4], k = 2",
            output: "5",
          },
          hints: [
            "An easy solution is to sort the array and pick the element at index `n-k`. What is the complexity of this? Can we do better?",
            "Consider using a min-heap (priority queue) of size `k`. Iterate through the array, and for each element, push it to the heap. If the heap size exceeds `k`, pop the smallest element. The top of the heap at the end is your answer.",
            "The most optimal average-case solution uses the partitioning logic from Quicksort. This is called the Quickselect algorithm. After partitioning, you know the index of the pivot. You can then decide to recursively search in just one of the two halves.",
          ],
          followUp: [
            "What is the average and worst-case time complexity of the Quickselect algorithm? How does it compare to a min-heap based solution?",
            "What's the difference between finding the 'k-th largest' and 'k-th distinct' element?",
          ],
          topicHints: [
            "Quickselect",
            "Heap",
            "Priority Queue",
            "Partitioning",
            "Sorting",
          ],
          tags: ["Arrays", "Sorting", "Heaps", "Divide and Conquer"],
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
              questionName: "Find K Closest Elements",
              url: "https://leetcode.com/problems/find-k-closest-elements/",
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
          name: "Path With Minimum Effort",
          description:
            "Given a 2D array of heights, find a path from the top-left to the bottom-right. The effort of a path is the maximum absolute difference in heights between any two consecutive cells. Find the path with the minimum possible effort.",
          exampleTestCase: {
            input: "heights = [[1,2,2],[3,8,2],[5,3,5]]",
            output: "2",
          },
          hints: [
            "This problem can be viewed in two ways: as a shortest path problem on a graph, or as a binary search on the answer.",
            "Binary Search Approach: The answer (minimum effort) is monotonic. If a path exists with a maximum effort of `E`, a path also exists for any `E' > E`. So, you can binary search for the minimum possible effort `E`. The search space is from 0 to 10^6.",
            "For a given `E` (your `mid` value), write a helper `pathExists(max_effort)` that checks if you can get from `(0,0)` to `(m-1, n-1)` using only moves where the height difference is `<= max_effort`. This check can be done with BFS or DFS.",
            "Graph Approach: Model the grid as a graph where each cell is a node. The weight of an edge between two adjacent cells is the absolute difference in their heights. The problem is now to find a path from the source to the destination such that the maximum edge weight along the path is minimized. This is a variation of Dijkstra's algorithm where the priority queue stores `(effort, row, col)`.",
          ],
          followUp: [
            "This problem can be modeled as finding the shortest path in a graph. What do the nodes, edges, and edge weights represent in this graph? Why is Dijkstra's a good fit?",
            "Compare the Binary Search + DFS/BFS approach with the Dijkstra's algorithm approach. What are their time and space complexities?",
          ],
          topicHints: [
            "Dijkstra's Algorithm",
            "Binary Search on Answer",
            "BFS",
            "DFS",
            "Union-Find",
            "Graph",
            "Shortest Path",
            "Priority Queue",
          ],
          tags: ["2D Arrays / Matrices", "Graph Theory", "Heaps", "Searching"],
          questionLink: {
            questionName: "Path With Minimum Effort",
            url: "https://leetcode.com/problems/path-with-minimum-effort/",
          },
          similarQuestions: [
            {
              questionName: "Path With Maximum Minimum Value",
              url: "https://leetcode.com/problems/path-with-maximum-minimum-value/",
            },
            {
              questionName: "Swim in Rising Water",
              url: "https://leetcode.com/problems/swim-in-rising-water/",
            },
            {
              questionName: "Cheapest Flights Within K Stops",
              url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
  ],
};
