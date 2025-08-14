export const arrayData = {
  supercategory: "Data Structures",
  category: "Arrays",
  description: "The most fundamental data structure.",
  tips: [
    "Master two-pointer techniques.",
    "Sliding window is key for subarray/substring problems.",
    "Prefix sums can optimize range query problems.",
  ],
  problems: [],
  subcategories: [
    {
      name: "Core Manipulation & In-place Operations",
      problems: [
        {
          name: "Move Zeroes",
          description:
            "Given an integer array `nums`, move all `0`'s to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array.",
          exampleTestCase: {
            input: "nums = [0, 1, 0, 3, 12]",
            output: "[1, 3, 12, 0, 0]",
          },
          hints: [
            "This can be solved using a two-pointer approach. One pointer to iterate through the array, and another to keep track of the position for the next non-zero element.",
            "Let's call the second pointer `lastNonZeroFoundAt`. When the iterating pointer finds a non-zero element, you place it at the `lastNonZeroFoundAt` index and increment `lastNonZeroFoundAt`.",
            "After the first pass, all non-zero elements are at the beginning of the array in their original relative order. What should you fill the rest of the array with?",
          ],
          followUp: [
            "Can you minimize the total number of write operations to the array?",
            "What if the relative order of the non-zero elements did *not* matter? Could you solve it with even fewer operations?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "In-place Modification",
            "Single Pass",
          ],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "Move Zeroes",
            url: "https://leetcode.com/problems/move-zeroes/",
          },
          similarQuestions: [
            {
              questionName: "Remove Element",
              url: "https://leetcode.com/problems/remove-element/",
            },
            {
              questionName: "Sort Colors",
              url: "https://leetcode.com/problems/sort-colors/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Remove Duplicates from Sorted Array",
          description:
            "Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Return the number of unique elements in `nums`.",
          exampleTestCase: {
            input: "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]",
            output: "5, with nums becoming `[0, 1, 2, 3, 4, _, _, _, _, _]`",
          },
          hints: [
            "Since the array is sorted, all duplicate elements will be adjacent.",
            "Use two pointers. A 'slow' pointer `i` that keeps track of the position of the last unique element, and a 'fast' pointer `j` that iterates through the array.",
            "When `nums[j]` is different from `nums[i]`, it means we've found a new unique element.",
            "In that case, increment `i` and then copy the value of `nums[j]` to `nums[i]`. The final answer is `i + 1`.",
          ],
          followUp: [
            "How would you solve the problem if duplicates were allowed at most twice?",
            "What if the array was unsorted? What would be the time and space complexity?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "In-place Modification",
            "Fast & Slow Pointers",
          ],
          tags: ["Arrays", "Implementation"],
          questionLink: {
            questionName: "Remove Duplicates from Sorted Array",
            url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Remove Duplicates from Sorted Array II",
              url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
            },
            {
              questionName: "Remove Element",
              url: "https://leetcode.com/problems/remove-element/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Rotate Array",
          description:
            "Given an array, rotate the array to the right by `k` steps, where `k` is non-negative.",
          exampleTestCase: {
            input: "nums = [1, 2, 3, 4, 5, 6, 7], k = 3",
            output: "[5, 6, 7, 1, 2, 3, 4]",
          },
          hints: [
            "First, consider the case where `k` might be larger than the array's length. The effective rotation is `k % length`.",
            "One approach is to use an extra array. Copy the last `k` elements to the new array, then the first `n-k` elements. This uses O(n) space.",
            "A clever O(1) space solution exists using reversals.",
            "Try this: 1. Reverse the entire array. 2. Reverse the first `k` elements. 3. Reverse the remaining `n-k` elements.",
          ],
          followUp: [
            "Can you do this in-place with O(1) extra space using the reversal algorithm?",
            "Can you solve this using a cyclic replacement approach?",
          ],
          topicHints: [
            "Array",
            "Math",
            "Two Pointers",
            "Reversal",
            "In-place Modification",
            "Modulo Operator",
          ],
          tags: ["Arrays", "Implementation"],
          questionLink: {
            questionName: "Rotate Array",
            url: "https://leetcode.com/problems/rotate-array/",
          },
          similarQuestions: [
            {
              questionName: "Rotate Image",
              url: "https://leetcode.com/problems/rotate-image/",
            },
            {
              questionName: "Reverse Words in a String",
              url: "https://leetcode.com/problems/reverse-words-in-a-string/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Find All Numbers Disappeared in an Array",
          description:
            "Given an array `nums` of `n` integers where `nums[i]` is in the range `[1, n]`, return an array of all the integers in the range `[1, n]` that do not appear in `nums`.",
          exampleTestCase: {
            input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
            output: "[5, 6]",
          },
          hints: [
            "A hash set could store all numbers from `nums`, then you could iterate from 1 to `n` and check for absence. This uses O(n) space.",
            "To solve it in O(1) space, we must use the input array itself to store information.",
            "Iterate through the array. For each number `x`, treat it as an index (`abs(x)-1`) and mark that index as 'visited'. A good way to mark it is to negate the number at that index.",
            "After the first pass, iterate through the array again. If `nums[i]` is positive, it means the number `i+1` was never seen.",
          ],
          followUp: [
            "Can you do it without extra space and in O(n) runtime? You may assume the returned list does not count as extra space.",
            "What if the numbers could be outside the range `[1, n]`? How would that change your approach?",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "In-place Hashing",
            "Array as Hash Map",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Find All Numbers Disappeared in an Array",
            url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
          },
          similarQuestions: [
            {
              questionName: "Find the Duplicate Number",
              url: "https://leetcode.com/problems/find-the-duplicate-number/",
            },
            {
              questionName: "Missing Number",
              url: "https://leetcode.com/problems/missing-number/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "First Missing Positive",
          description:
            "Given an unsorted integer array `nums`, return the smallest missing positive integer. You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space.",
          exampleTestCase: {
            input: "nums = [3, 4, -1, 1]",
            output: "2",
          },
          hints: [
            "The answer must be in the range `[1, n+1]`. We can ignore all numbers outside this range (negatives, zeros, and numbers > n).",
            "The key idea is to use the array itself as a hash map. We want to place the number `x` at index `x-1`.",
            "Iterate through the array. For each number `nums[i]`, if it's in the valid range `[1, n]` and it's not in its correct position (`nums[i] != nums[nums[i] - 1]`), swap it to its correct position. This is called Cyclic Sort.",
            "After rearranging the array, iterate through it one more time. The first index `i` where `nums[i] != i + 1` tells you that `i + 1` is the smallest missing positive.",
          ],
          followUp: [
            "What if the array could contain duplicates? Does the provided solution still work?",
            "Why does the cyclic sort not result in an infinite loop, and why is its time complexity O(n)?",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "In-place Hashing",
            "Cyclic Sort",
            "Array as Hash Map",
          ],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "First Missing Positive",
            url: "https://leetcode.com/problems/first-missing-positive/",
          },
          similarQuestions: [
            {
              questionName: "Missing Number",
              url: "https://leetcode.com/problems/missing-number/",
            },
            {
              questionName: "Find All Numbers Disappeared in an Array",
              url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Searching, Sorting & Ordering",
      problems: [
        {
          name: "Two Sum",
          description:
            "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
          exampleTestCase: {
            input: "nums = [2, 7, 11, 15], target = 9",
            output: "[0, 1]",
          },
          hints: [
            "A brute-force approach would involve checking every pair of numbers, but that is O(n²). How can we do better?",
            "To improve, we need a way to quickly find the 'complement' for each number (`target - current_number`).",
            "A hash map is excellent for fast lookups. You can store numbers you've already seen and their indices.",
            "Iterate through the array. For each element `x`, check if `target - x` exists in your hash map. If it does, you've found a solution. If not, add `x` and its index to the map.",
          ],
          followUp: [
            "Can you write an algorithm that is better than O(n²) time complexity?",
            "What if the input array is sorted? How can you solve it in O(n) time and O(1) space?",
          ],
          topicHints: ["Array", "Hash Map", "Two Pointers", "Brute Force"],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "Two Sum",
            url: "https://leetcode.com/problems/two-sum/",
          },
          similarQuestions: [
            {
              questionName: "3Sum",
              url: "https://leetcode.com/problems/3sum/",
            },
            {
              questionName: "4Sum",
              url: "https://leetcode.com/problems/4sum/",
            },
            {
              questionName: "Subarray Sum Equals K",
              url: "https://leetcode.com/problems/subarray-sum-equals-k/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Sort Colors (Dutch National Flag Problem)",
          description:
            "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the order red, white, and blue. We will use the integers `0`, `1`, and `2` to represent the color red, white, and blue, respectively. You must solve this problem without using the library's sort function and in a single pass.",
          exampleTestCase: {
            input: "nums = [2, 0, 2, 1, 1, 0]",
            output: "[0, 0, 1, 1, 2, 2]",
          },
          hints: [
            "This is a classic sorting problem that can be solved in one pass with three pointers.",
            "Use a pointer `low` for the boundary of `0`s, `high` for the boundary of `2`s, and `mid` to iterate through the array.",
            "If `nums[mid]` is `0`, swap it with `nums[low]` and increment both `low` and `mid`.",
            "If `nums[mid]` is `2`, swap it with `nums[high]` and decrement `high`. If `nums[mid]` is `1`, just increment `mid`.",
          ],
          followUp: [
            "What if the array contained four different values (e.g., 0, 1, 2, 3)? How would you adapt the one-pass algorithm?",
            "Can you explain the loop invariant for your three pointers?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "Sorting",
            "In-place Sorting",
            "Single Pass",
            "Partitioning",
          ],
          tags: ["Arrays", "Sorting", "Divide and Conquer"],
          questionLink: {
            questionName: "Sort Colors (Dutch National Flag Problem)",
            url: "https://leetcode.com/problems/sort-colors/",
          },
          similarQuestions: [
            {
              questionName: "Sort List",
              url: "https://leetcode.com/problems/sort-list/",
            },
            {
              questionName: "Wiggle Sort II",
              url: "https://leetcode.com/problems/wiggle-sort-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Squares of a Sorted Array",
          description:
            "Given an integer array `nums` sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
          exampleTestCase: {
            input: "nums = [-4, -1, 0, 3, 10]",
            output: "[0, 1, 9, 16, 100]",
          },
          hints: [
            "Simply squaring each element and then sorting would work, but it's not the most efficient approach since the input is already sorted. This would be O(n log n). Can we do it in O(n)?",
            "The largest squared values will come from the numbers with the largest absolute values, which are at the ends of the sorted array.",
            "Use two pointers, one at the beginning (`left`) and one at the end (`right`). Compare `abs(nums[left])` and `abs(nums[right])` to decide which square is larger.",
            "Place the larger square at the end of your result array and move the corresponding pointer inward. Repeat until the pointers meet.",
          ],
          followUp: [
            "How would the solution change if the input array was not sorted? What would be the most efficient approach then?",
            "Can you modify the two-pointer solution to work in-place (assuming the result can overwrite the input)?",
          ],
          topicHints: ["Array", "Two Pointers", "Sorting", "Merging"],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "Squares of a Sorted Array",
            url: "https://leetcode.com/problems/squares-of-a-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Merge Sorted Array",
              url: "https://leetcode.com/problems/merge-sorted-array/",
            },
            {
              questionName: "Sort Transformed Array",
              url: "https://leetcode.com/problems/sort-transformed-array/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Next Permutation",
          description:
            "Implement next permutation, which rearranges numbers into the lexicographically next greater permutation of numbers. If such an arrangement is not possible, it must rearrange it as the lowest possible order (i.e., sorted in ascending order). The replacement must be in-place and use only constant extra memory.",
          exampleTestCase: {
            input: "nums = [1, 2, 3]",
            output: "[1, 3, 2]",
          },
          hints: [
            "To find the next permutation, we need to make the number 'just a little bit bigger'. This means we should change the rightmost part of the number.",
            "Scan the array from right to left. Find the first element `nums[i]` that is smaller than the element to its right, `nums[i+1]`. This is the 'pivot'.",
            "Scan from right to left again. Find the first element `nums[j]` that is larger than the pivot `nums[i]`.",
            "Swap `nums[i]` and `nums[j]`. Then, reverse the subarray to the right of the pivot's original position (`i+1` to the end).",
          ],
          followUp: [
            "Can you implement the 'previous permutation' algorithm?",
            "What is the time complexity of your algorithm in the worst case?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "Lexicographic Sorting",
            "Single Pass",
          ],
          tags: ["Arrays", "Implementation"],
          questionLink: {
            questionName: "Next Permutation",
            url: "https://leetcode.com/problems/next-permutation/",
          },
          similarQuestions: [
            {
              questionName: "Permutations",
              url: "https://leetcode.com/problems/permutations/",
            },
            {
              questionName: "Permutation Sequence",
              url: "https://leetcode.com/problems/permutation-sequence/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Single Element in a Sorted Array",
          description:
            "You are given a sorted array consisting of only integers where every element appears exactly twice, except for one element which appears exactly once. Find this single element that appears only once. Your solution should run in O(log n) time and O(1) space.",
          exampleTestCase: {
            input: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]",
            output: "2",
          },
          hints: [
            "The O(log n) time complexity strongly suggests using binary search.",
            "In a 'correct' array where all elements appear twice, the first instance of a pair is at an even index (`0, 2, 4, ...`) and the second is at an odd index (`1, 3, 5, ...`).",
            "The single element disrupts this pattern. Check the middle index `mid`. If `mid` is even, `nums[mid]` should equal `nums[mid+1]`. If it doesn't, the single element is in the left half. If it does, the single element is in the right half.",
            "Handle the case where `mid` is odd carefully. The logic is similar but compares `nums[mid]` with `nums[mid-1]`.",
          ],
          followUp: [
            "What if the array was not sorted? How would your approach change, and what would be the time/space complexity? (Hint: XOR)",
            "What if every element appears three times except for one? How would you solve that in linear time and constant space?",
          ],
          topicHints: [
            "Binary Search",
            "Bit Manipulation",
            "XOR",
            "Array",
            "Logarithmic Complexity",
            "Odd-Even Rule",
          ],
          tags: ["Arrays", "Searching", "Bit Manipulation"],
          questionLink: {
            questionName: "Single Element in a Sorted Array",
            url: "https://leetcode.com/problems/single-element-in-a-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Single Number",
              url: "https://leetcode.com/problems/single-number/",
            },
            {
              questionName: "Single Number II",
              url: "https://leetcode.com/problems/single-number-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Majority Element",
          description:
            "Given an array `nums` of size `n`, return the majority element. The majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.",
          exampleTestCase: {
            input: "nums = [2, 2, 1, 1, 1, 2, 2]",
            output: "2",
          },
          hints: [
            "A hash map can solve this by counting frequencies, but it uses O(n) space. Sorting the array and picking the middle element also works (O(n log n) time). Can we do better?",
            "This problem can be solved in O(n) time and O(1) space with the Boyer-Moore Voting Algorithm.",
            "Initialize a `candidate` and a `count`. Iterate through the array. If `count` is 0, set the current element as the new `candidate`.",
            "If the current element is the same as the `candidate`, increment `count`. Otherwise, decrement `count`. The `candidate` at the end will be the majority element.",
          ],
          followUp: [
            "Can you find the majority element in O(n) time and O(1) space?",
            "What if you need to find all elements that appear more than `⌊n / 3⌋` times?",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Sorting",
            "Boyer-Moore Majority Vote",
            "Divide and Conquer",
            "Counting",
          ],
          tags: ["Arrays", "Searching", "Sorting", "Divide and Conquer"],
          questionLink: {
            questionName: "Majority Element",
            url: "https://leetcode.com/problems/majority-element/",
          },
          similarQuestions: [
            {
              questionName: "Majority Element II",
              url: "https://leetcode.com/problems/majority-element-ii/",
            },
            {
              questionName:
                "Check If a Number Is Majority Element in a Sorted Array",
              url: "https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Missing Number",
          description:
            "Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.",
          exampleTestCase: {
            input: "nums = [3, 0, 1]",
            output: "2",
          },
          hints: [
            "One way is to calculate the expected sum of numbers from `0` to `n` (using Gauss's formula) and subtract the actual sum of the numbers in the array.",
            "Another approach uses bit manipulation. The XOR operation has the property that `x ^ x = 0` and `x ^ 0 = x`.",
            "XOR all the numbers in the array together. Then, XOR that result with all the numbers from `0` to `n`.",
            "The final result will be the missing number, as all other numbers will have been XORed with themselves, canceling out.",
          ],
          followUp: [
            "Can you solve it using only O(1) extra space complexity and O(n) runtime complexity, without using the sum/Gauss's formula approach?",
            "What if two numbers were missing? How would you find them?",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "Math",
            "Summation",
            "Bit Manipulation",
            "XOR",
            "Sorting",
          ],
          tags: ["Arrays", "Searching", "Bit Manipulation", "Math"],
          questionLink: {
            questionName: "Missing Number",
            url: "https://leetcode.com/problems/missing-number/",
          },
          similarQuestions: [
            {
              questionName: "Find All Numbers Disappeared in an Array",
              url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
            },
            {
              questionName: "First Missing Positive",
              url: "https://leetcode.com/problems/first-missing-positive/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "3Sum",
          description:
            "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. Notice that the solution set must not contain duplicate triplets.",
          exampleTestCase: {
            input: "nums = [-1, 0, 1, 2, -1, -4]",
            output: "[[-1, -1, 2], [-1, 0, 1]]",
          },
          hints: [
            "A brute-force O(n³) solution is too slow. Sorting the array first is crucial for an optimized approach.",
            "After sorting, iterate through the array with a for loop for the first element `nums[i]`. This reduces the problem to finding two numbers in the rest of the array that sum to `-nums[i]`.",
            "This is now a 'Two Sum II' problem on the subarray to the right of `i`. Use a two-pointer approach (`left` and `right`) on this subarray to find pairs that sum to the target.",
            "Be careful to handle duplicates. Skip over identical elements for `i`, and also for `left` and `right` pointers once a valid triplet is found.",
          ],
          followUp: [
            "How would you solve the `k-Sum` problem? (Hint: Recursion).",
            "What is the time and space complexity of the two-pointer approach after sorting?",
          ],
          topicHints: ["Array", "Two Pointers", "Sorting", "Hashing"],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "3Sum",
            url: "https://leetcode.com/problems/3sum/",
          },
          similarQuestions: [
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
            {
              questionName: "3Sum Closest",
              url: "https://leetcode.com/problems/3sum-closest/",
            },
            {
              questionName: "4Sum",
              url: "https://leetcode.com/problems/4sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Subarray & Subsequence Problems",
      problems: [
        {
          name: "Best Time to Buy and Sell Stock",
          description:
            "You are given an array `prices` where `prices[i]` is the price of a given stock on the i-th day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
          exampleTestCase: {
            input: "prices = [7, 1, 5, 3, 6, 4]",
            output: "5",
          },
          hints: [
            "The goal is to find the maximum difference `prices[j] - prices[i]` where `j > i`.",
            "As you iterate through the array, you need to keep track of two things: the minimum price found so far and the maximum profit found so far.",
            "Initialize `min_price` to a very large number and `max_profit` to 0.",
            "For each price, update `min_price` if the current price is lower. Then, calculate the potential profit if you sold today (`current_price - min_price`) and update `max_profit` if it's higher.",
          ],
          followUp: [
            "What if you were permitted to complete at most `k` transactions?",
            "What if there's a cooldown period of one day after you sell before you can buy again?",
          ],
          topicHints: [
            "Array",
            "Dynamic Programming",
            "Single Pass",
            "Kadane's Algorithm",
          ],
          tags: ["Arrays", "Dynamic Programming", "Greedy"],
          questionLink: {
            questionName: "Best Time to Buy and Sell Stock",
            url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
          },
          similarQuestions: [
            {
              questionName: "Best Time to Buy and Sell Stock II",
              url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
            },
            {
              questionName: "Maximum Subarray",
              url: "https://leetcode.com/problems/maximum-subarray/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Subarray",
          description:
            "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
          exampleTestCase: {
            input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
            output: "6",
          },
          hints: [
            "This is a classic problem that can be solved with Kadane's Algorithm.",
            "Initialize two variables: `max_so_far` and `current_max`. Both start with the first element of the array.",
            "Iterate through the rest of the array. For each element, `current_max` is updated to be either the element itself or the element plus the `current_max`.",
            "This is because you have a choice at each step: either start a new subarray with the current element or extend the existing one. After updating `current_max`, update `max_so_far` if `current_max` is larger.",
          ],
          followUp: [
            "Can you also return the start and end indices of the maximum subarray?",
            "How would you solve this using a divide and conquer approach?",
          ],
          topicHints: [
            "Array",
            "Dynamic Programming",
            "Kadane's Algorithm",
            "Divide and Conquer",
          ],
          tags: ["Arrays", "Dynamic Programming", "Divide and Conquer"],
          questionLink: {
            questionName: "Maximum Subarray",
            url: "https://leetcode.com/problems/maximum-subarray/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
            {
              questionName: "Degree of an Array",
              url: "https://leetcode.com/problems/degree-of-an-array/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Subarray Sum Equals K",
          description:
            "Given an array of integers `nums` and an integer `k`, return the total number of continuous subarrays whose sum equals `k`.",
          exampleTestCase: {
            input: "nums = [1, 1, 1], k = 2",
            output: "2",
          },
          hints: [
            "A brute-force solution of checking every possible subarray is too slow (O(n²)).",
            "The key is to use prefix sums. If the sum from index 0 to `j` is `sum_j` and the sum from 0 to `i` (where `i < j`) is `sum_i`, then the sum of the subarray from `i+1` to `j` is `sum_j - sum_i`.",
            "We are looking for cases where `sum_j - sum_i = k`. This can be rearranged to `sum_i = sum_j - k`.",
            "Use a hash map to store the frequencies of prefix sums encountered so far. As you iterate and calculate the current prefix sum `current_sum`, check if `current_sum - k` exists in the map. If it does, add its frequency to your total count.",
          ],
          followUp: [
            "What if you need to find the longest such subarray instead of the count?",
            "How does the presence of negative numbers affect the problem? Does this solution handle them? (Yes, it does).",
          ],
          topicHints: ["Array", "Hash Map", "Prefix Sums", "Counting"],
          tags: ["Arrays", "Dynamic Programming"],
          questionLink: {
            questionName: "Subarray Sum Equals K",
            url: "https://leetcode.com/problems/subarray-sum-equals-k/",
          },
          similarQuestions: [
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
            {
              questionName: "Contiguous Array",
              url: "https://leetcode.com/problems/contiguous-array/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Product Subarray",
          description:
            "Given an integer array `nums`, find a contiguous non-empty subarray within the array that has the largest product, and return the product.",
          exampleTestCase: {
            input: "nums = [2, 3, -2, 4]",
            output: "6",
          },
          hints: [
            "This is similar to Maximum Subarray (Kadane's), but negative numbers complicate things. A large negative number multiplied by another negative number becomes a large positive number.",
            "This means you need to keep track of both the maximum product ending at the current position and the minimum product ending at the current position.",
            "Iterate through the array. At each step, the new max product can be `current_num`, `current_num * old_max`, or `current_num * old_min`. Same for the new min product.",
            "Be careful when `current_num` is negative, as it will swap the roles of `max` and `min`. Keep a global max variable to store the overall result.",
          ],
          followUp: [
            "How does the presence of zeros in the array affect the logic, and how must you handle them? (Hint: A zero resets the product chain).",
            "Can you also return the start and end indices of the maximum product subarray?",
          ],
          topicHints: ["Array", "Dynamic Programming"],
          tags: ["Arrays", "Dynamic Programming"],
          questionLink: {
            questionName: "Maximum Product Subarray",
            url: "https://leetcode.com/problems/maximum-product-subarray/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Subarray",
              url: "https://leetcode.com/problems/maximum-subarray/",
            },
            {
              questionName: "Product of Array Except Self",
              url: "https://leetcode.com/problems/product-of-array-except-self/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Sliding Window & Two Pointer Problems",
      problems: [
        {
          name: "Container With Most Water",
          description:
            "You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the i-th line are `(i, 0)` and `(i, height[i])`. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.",
          exampleTestCase: {
            input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
            output: "49",
          },
          hints: [
            "The amount of water is limited by the shorter of the two lines. The area is `min(height[i], height[j]) * (j - i)`.",
            "Start with the widest possible container by placing one pointer at the beginning and one at the end.",
            "Calculate the area. To potentially find a larger area, you must move one of the pointers. Which one should you move?",
            "If you move the pointer pointing to the taller line, the width decreases, and the height of the container can't increase. So, you should always move the pointer pointing to the shorter line inward.",
          ],
          followUp: [
            "Can you prove why the two-pointer approach works and guarantees finding the optimal solution?",
            "How would the problem change if the bars had varying widths?",
          ],
          topicHints: ["Array", "Two Pointers", "Greedy", "Linear Time"],
          tags: ["Arrays", "Greedy"],
          questionLink: {
            questionName: "Container With Most Water",
            url: "https://leetcode.com/problems/container-with-most-water/",
          },
          similarQuestions: [
            {
              questionName: "Trapping Rain Water",
              url: "https://leetcode.com/problems/trapping-rain-water/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Sum Subarray of Size K",
          description:
            "Given an array of positive numbers and a positive number `k`, find the maximum sum of any contiguous subarray of size `k`.",
          exampleTestCase: {
            input: "arr = [2, 1, 5, 1, 3, 2], k = 3",
            output: "9",
          },
          hints: [
            "This is a classic application of the fixed-size sliding window technique.",
            "Calculate the sum of the first `k` elements. This is your initial `max_sum` and `window_sum`.",
            "Slide the window one element at a time. In each step, subtract the element that is leaving the window from the left and add the new element entering from the right.",
            "After each slide, update `max_sum` with the new `window_sum` if it's larger.",
          ],
          followUp: [
            "How would you solve this if the array could contain negative numbers? (The approach remains the same).",
            "What if you needed to find the average of the subarray instead of the sum?",
          ],
          topicHints: ["Array", "Sliding Window", "Fixed-size Sliding Window"],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Maximum Average Subarray I",
            url: "https://leetcode.com/problems/maximum-average-subarray-i/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Size Subarray Sum",
              url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
            },
            {
              questionName: "Grumpy Bookstore Owner",
              url: "https://leetcode.com/problems/grumpy-bookstore-owner/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Max Consecutive Ones III",
          description:
            "Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`'s in the array if you can flip at most `k` `0`'s.",
          exampleTestCase: {
            input: "nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2",
            output: "6",
          },
          hints: [
            "This problem asks for the longest subarray containing at most `k` zeros. This is a perfect fit for a sliding window.",
            "Use two pointers, `left` and `right`, to define the window. Expand the window by moving `right`.",
            "Keep a count of the number of zeros inside your current window.",
            "If the zero count exceeds `k`, you must shrink the window from the `left` side until the zero count is valid again. Update the maximum length at each step.",
          ],
          followUp: [
            "What if you need to return the start and end indices of the longest such subarray?",
            "How would this problem change if instead of a binary array, you had an array of characters and could change at most `k` characters to any other character to form the longest repeating character substring? (See 'Longest Repeating Character Replacement').",
          ],
          topicHints: [
            "Array",
            "Binary Array",
            "Sliding Window",
            "Two Pointers",
            "Variable-size Sliding Window",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Max Consecutive Ones III",
            url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
          },
          similarQuestions: [
            {
              questionName: "Max Consecutive Ones",
              url: "https://leetcode.com/problems/max-consecutive-ones/",
            },
            {
              questionName: "Longest Repeating Character Replacement",
              url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Minimum Size Subarray Sum",
          description:
            "Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray of which the sum is greater than or equal to `target`. If there is no such subarray, return `0` instead.",
          exampleTestCase: {
            input: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
            output: "2",
          },
          hints: [
            "A sliding window approach is efficient here.",
            "Expand the window by moving a `right` pointer and adding elements to a `current_sum`.",
            "Once `current_sum` is greater than or equal to `target`, you have a valid window. Record its length and try to make it smaller.",
            "To make the window smaller, move the `left` pointer inward, subtracting elements from `current_sum`, until the window is no longer valid. Repeat the process.",
          ],
          followUp: [
            "What if the array could contain negative numbers? How does that complicate the sliding window approach? (Hint: It breaks the assumption that shrinking the window decreases the sum).",
            "How could you solve the version with negative numbers? (Hint: Prefix sums and a hash map).",
          ],
          topicHints: [
            "Array",
            "Sliding Window",
            "Two Pointers",
            "Prefix Sums",
            "Binary Search",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Minimum Size Subarray Sum",
            url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Size Subarray Sum Equals k",
              url: "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/",
            },
            {
              questionName: "Subarray Product Less Than K",
              url: "https://leetcode.com/problems/subarray-product-less-than-k/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Subarray Product Less Than K",
          description:
            "Given an array of integers `nums` and an integer `k`, return the number of contiguous subarrays where the product of all the elements in the subarray is strictly less than `k`.",
          exampleTestCase: {
            input: "nums = [10, 5, 2, 6], k = 100",
            output: "8",
          },
          hints: [
            "A sliding window is a good fit. The challenge is counting the subarrays.",
            "Maintain a window with a product less than `k`. Expand the window by moving the `right` pointer.",
            "If the product becomes `>= k`, shrink the window from the `left` until the product is valid again.",
            "When the window from `left` to `right` is valid, all subarrays ending at `right` within this window are also valid. The number of such subarrays is `right - left + 1`. Add this to your total count at each step.",
          ],
          followUp: [
            "How would you handle cases with `0`s in the array?",
            "What if the problem asked for the product to be less than or equal to `k`?",
          ],
          topicHints: ["Array", "Sliding Window", "Two Pointers"],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Subarray Product Less Than K",
            url: "https://leetcode.com/problems/subarray-product-less-than-k/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
            {
              questionName: "Subarray Sum Equals K",
              url: "https://leetcode.com/problems/subarray-sum-equals-k/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Find All Anagrams in a String",
          description:
            "Given two strings `s` and `p`, return an array of all the start indices of `p`'s anagrams in `s`. You may return the answer in any order.",
          exampleTestCase: {
            input: 's = "cbaebabacd", p = "abc"',
            output: "[0, 6]",
          },
          hints: [
            "This is a sliding window problem where the window size is fixed to the length of `p`.",
            "The core of the problem is to efficiently check if the characters in the current window of `s` form an anagram of `p`.",
            "Use two frequency maps (arrays of size 26 work well), one for `p` and one for the current window in `s`.",
            "Slide the window one character at a time. Update the window's frequency map by decrementing the count of the character leaving and incrementing the count of the character entering. Compare the maps at each step.",
          ],
          followUp: [
            "How can you optimize the comparison of character frequency maps to be O(1)? (Hint: maintain a count of matching characters).",
            "What if the character set was Unicode instead of just lowercase English letters?",
          ],
          topicHints: [
            "Hash Map",
            "String",
            "Sliding Window",
            "Frequency Count",
            "Fixed-size Sliding Window",
          ],
          tags: ["Strings", "Arrays"],
          questionLink: {
            questionName: "Find All Anagrams in a String",
            url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Permutation in String",
              url: "https://leetcode.com/problems/permutation-in-string/",
            },
            {
              questionName: "Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Fruit Into Baskets",
          description:
            "You are visiting a farm that has a single row of fruit trees arranged from left to right. The trees are represented by an integer array `fruits` where `fruits[i]` is the type of fruit the i-th tree produces. You want to collect as much fruit as possible. You have two baskets, and each basket can only hold a single type of fruit.",
          exampleTestCase: {
            input: "fruits = [1, 2, 1]",
            output: "3",
          },
          hints: [
            "This problem is equivalent to finding the 'longest subarray with at most 2 distinct elements'.",
            "This is a classic sliding window problem. Use two pointers, `left` and `right`.",
            "Use a hash map to keep track of the frequency of fruit types within your window (`left` to `right`).",
            "Expand the window by moving `right`. If the number of distinct fruit types in your map exceeds 2, shrink the window from the `left` until the map has at most 2 distinct types again.",
          ],
          followUp: [
            "Can you generalize the problem to `k` baskets?",
            "Can you solve it without a hash map, using only a few variables to track the two fruit types and their last seen positions?",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Sliding Window",
            "Two Pointers",
            "Variable-size Sliding Window",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Fruit Into Baskets",
            url: "https://leetcode.com/problems/fruit-into-baskets/",
          },
          similarQuestions: [
            {
              questionName:
                "Longest Substring with At Most Two Distinct Characters",
              url: "https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/",
            },
            {
              questionName: "Longest Substring Without Repeating Characters",
              url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Contains Duplicate II",
          description:
            "Given an integer array `nums` and an integer `k`, return `true` if there are two distinct indices `i` and `j` in the array such that `nums[i] == nums[j]` and `abs(i - j) <= k`.",
          exampleTestCase: {
            input: "nums = [1, 2, 3, 1], k = 3",
            output: "true",
          },
          hints: [
            "We need to check for duplicates within a 'window' of indices.",
            "A hash map can store the most recent index seen for each number. When you encounter a number again, check if the difference between the current index and its stored index is `<= k`.",
            "Alternatively, use a sliding window approach with a hash set. The set will contain the elements within the current window of size `k+1`.",
            "As you iterate, try to add the current element to the set. If the add operation fails, you've found a duplicate within the window. If the window size exceeds `k`, remove the leftmost element from the set.",
          ],
          followUp: [
            "How would you solve this if `k` was very large, approaching the size of the array? Would your approach still be efficient?",
            "What is the time and space complexity of the hash map vs. the sliding window hash set approach?",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Hash Set",
            "Sliding Window",
            "Fixed-size Sliding Window",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Contains Duplicate II",
            url: "https://leetcode.com/problems/contains-duplicate-ii/",
          },
          similarQuestions: [
            {
              questionName: "Contains Duplicate",
              url: "https://leetcode.com/problems/contains-duplicate/",
            },
            {
              questionName: "Contains Duplicate III",
              url: "https://leetcode.com/problems/contains-duplicate-iii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Prefix Sum & DP Techniques",
      problems: [
        {
          name: "Product of Array Except Self",
          description:
            "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. The product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.",
          exampleTestCase: {
            input: "nums = [1, 2, 3, 4]",
            output: "[24, 12, 8, 6]",
          },
          hints: [
            "The product for `answer[i]` is `(product of all numbers to the left of i) * (product of all numbers to the right of i)`.",
            "You can solve this by creating two arrays: one for the prefix products and one for the suffix products.",
            "`prefix[i]` would be the product of all numbers from `nums[0]` to `nums[i-1]`. `suffix[i]` would be the product of all numbers from `nums[i+1]` to the end. Then `answer[i] = prefix[i] * suffix[i]`.",
            "To achieve O(1) space, you can use the output array itself to store the prefix products in a first pass, and then use a single variable to keep track of the suffix product in a second pass (iterating backwards).",
          ],
          followUp: [
            "Can you solve this problem with O(1) extra space complexity? (The output array does not count as extra space).",
            "How would you handle the case where the input array contains zeros?",
          ],
          topicHints: [
            "Array",
            "Prefix Sums",
            "Prefix/Suffix Products",
            "Dynamic Programming",
          ],
          tags: ["Arrays", "Dynamic Programming"],
          questionLink: {
            questionName: "Product of Array Except Self",
            url: "https://leetcode.com/problems/product-of-array-except-self/",
          },
          similarQuestions: [
            {
              questionName: "Trapping Rain Water",
              url: "https://leetcode.com/problems/trapping-rain-water/",
            },
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Range Sum Query - Immutable",
          description:
            "Given an integer array `nums`, handle multiple queries of the following type: Calculate the sum of the elements of `nums` between indices `left` and `right` inclusive where `left <= right`.",
          exampleTestCase: {
            input: "NumArray([-2, 0, 3, -5, 2, -1]), sumRange(0, 2)",
            output: "1",
          },
          hints: [
            "Calculating the sum for each query naively will be too slow if there are many queries.",
            "We can pre-process the data to make each query faster.",
            "Create a prefix sum array, let's call it `prefix`. `prefix[i]` will store the sum of all elements from `nums[0]` to `nums[i-1]`.",
            "The sum of elements from `left` to `right` can then be calculated in O(1) time as `prefix[right + 1] - prefix[left]`.",
          ],
          followUp: [
            "How would you handle this if the array elements could be updated (i.e., Range Sum Query - Mutable)? (Hint: Segment Tree or Fenwick Tree)",
            "What is the time complexity for initialization and for each query using the prefix sum approach?",
          ],
          topicHints: ["Array", "Prefix Sums", "Preprocessing", "Caching"],
          tags: ["Arrays", "Design", "Dynamic Programming"],
          questionLink: {
            questionName: "Range Sum Query - Immutable",
            url: "https://leetcode.com/problems/range-sum-query-immutable/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query 2D - Immutable",
              url: "https://leetcode.com/problems/range-sum-query-2d-immutable/",
            },
            {
              questionName: "Range Sum Query - Mutable",
              url: "https://leetcode.com/problems/range-sum-query-mutable/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Trapping Rain Water",
          description:
            "Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.",
          exampleTestCase: {
            input: "height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
            output: "6",
          },
          hints: [
            "The water trapped above any bar `i` is determined by the height of the walls to its left and right.",
            "Specifically, the water level is `min(max_height_to_the_left, max_height_to_the_right)`. The trapped water at `i` is this level minus `height[i]`.",
            "A straightforward approach is to pre-compute the maximum height to the left of every index and the maximum height to the right of every index in two separate arrays. This uses O(n) space.",
            "An optimal O(1) space solution is possible using a two-pointer approach. Maintain `left_max` and `right_max` as you move pointers from both ends of the array inward.",
          ],
          followUp: [
            "Can you solve it in O(1) space using a two-pointer approach?",
            "How would this problem change if it were a 2D height map instead of a 1D elevation map?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "Dynamic Programming",
            "Stack",
            "Monotonic Stack",
          ],
          tags: ["Arrays", "Dynamic Programming", "Stacks & Queues"],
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
      ],
    },
  ],
  problems: [],
  subcategories: [
    {
      name: "Core Manipulation & In-place Operations",
      problems: [
        {
          name: "Move Zeroes",
          description:
            "Given an integer array `nums`, move all `0`'s to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array.",
          exampleTestCase: {
            input: "nums = [0, 1, 0, 3, 12]",
            output: "[1, 3, 12, 0, 0]",
          },
          hints: [
            "This can be solved using a two-pointer approach. One pointer to iterate through the array, and another to keep track of the position for the next non-zero element.",
            "Let's call the second pointer `lastNonZeroFoundAt`. When the iterating pointer finds a non-zero element, you place it at the `lastNonZeroFoundAt` index and increment `lastNonZeroFoundAt`.",
            "After the first pass, all non-zero elements are at the beginning of the array in their original relative order. What should you fill the rest of the array with?",
          ],
          followUp: [
            "Can you minimize the total number of write operations to the array?",
            "What if the relative order of the non-zero elements did *not* matter? Could you solve it with even fewer operations?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "In-place Modification",
            "Single Pass",
          ],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "Move Zeroes",
            url: "https://leetcode.com/problems/move-zeroes/",
          },
          similarQuestions: [
            {
              questionName: "Remove Element",
              url: "https://leetcode.com/problems/remove-element/",
            },
            {
              questionName: "Sort Colors",
              url: "https://leetcode.com/problems/sort-colors/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Remove Duplicates from Sorted Array",
          description:
            "Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Return the number of unique elements in `nums`.",
          exampleTestCase: {
            input: "nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]",
            output: "5, with nums becoming `[0, 1, 2, 3, 4, _, _, _, _, _]`",
          },
          hints: [
            "Since the array is sorted, all duplicate elements will be adjacent.",
            "Use two pointers. A 'slow' pointer `i` that keeps track of the position of the last unique element, and a 'fast' pointer `j` that iterates through the array.",
            "When `nums[j]` is different from `nums[i]`, it means we've found a new unique element.",
            "In that case, increment `i` and then copy the value of `nums[j]` to `nums[i]`. The final answer is `i + 1`.",
          ],
          followUp: [
            "How would you solve the problem if duplicates were allowed at most twice?",
            "What if the array was unsorted? What would be the time and space complexity?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "In-place Modification",
            "Fast & Slow Pointers",
          ],
          tags: ["Arrays", "Implementation"],
          questionLink: {
            questionName: "Remove Duplicates from Sorted Array",
            url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Remove Duplicates from Sorted Array II",
              url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/",
            },
            {
              questionName: "Remove Element",
              url: "https://leetcode.com/problems/remove-element/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Rotate Array",
          description:
            "Given an array, rotate the array to the right by `k` steps, where `k` is non-negative.",
          exampleTestCase: {
            input: "nums = [1, 2, 3, 4, 5, 6, 7], k = 3",
            output: "[5, 6, 7, 1, 2, 3, 4]",
          },
          hints: [
            "First, consider the case where `k` might be larger than the array's length. The effective rotation is `k % length`.",
            "One approach is to use an extra array. Copy the last `k` elements to the new array, then the first `n-k` elements. This uses O(n) space.",
            "A clever O(1) space solution exists using reversals.",
            "Try this: 1. Reverse the entire array. 2. Reverse the first `k` elements. 3. Reverse the remaining `n-k` elements.",
          ],
          followUp: [
            "Can you do this in-place with O(1) extra space using the reversal algorithm?",
            "Can you solve this using a cyclic replacement approach?",
          ],
          topicHints: [
            "Array",
            "Math",
            "Two Pointers",
            "Reversal",
            "In-place Modification",
            "Modulo Operator",
          ],
          tags: ["Arrays", "Implementation"],
          questionLink: {
            questionName: "Rotate Array",
            url: "https://leetcode.com/problems/rotate-array/",
          },
          similarQuestions: [
            {
              questionName: "Rotate Image",
              url: "https://leetcode.com/problems/rotate-image/",
            },
            {
              questionName: "Reverse Words in a String",
              url: "https://leetcode.com/problems/reverse-words-in-a-string/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Find All Numbers Disappeared in an Array",
          description:
            "Given an array `nums` of `n` integers where `nums[i]` is in the range `[1, n]`, return an array of all the integers in the range `[1, n]` that do not appear in `nums`.",
          exampleTestCase: {
            input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
            output: "[5, 6]",
          },
          hints: [
            "A hash set could store all numbers from `nums`, then you could iterate from 1 to `n` and check for absence. This uses O(n) space.",
            "To solve it in O(1) space, we must use the input array itself to store information.",
            "Iterate through the array. For each number `x`, treat it as an index (`abs(x)-1`) and mark that index as 'visited'. A good way to mark it is to negate the number at that index.",
            "After the first pass, iterate through the array again. If `nums[i]` is positive, it means the number `i+1` was never seen.",
          ],
          followUp: [
            "Can you do it without extra space and in O(n) runtime? You may assume the returned list does not count as extra space.",
            "What if the numbers could be outside the range `[1, n]`? How would that change your approach?",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "In-place Hashing",
            "Array as Hash Map",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Find All Numbers Disappeared in an Array",
            url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
          },
          similarQuestions: [
            {
              questionName: "Find the Duplicate Number",
              url: "https://leetcode.com/problems/find-the-duplicate-number/",
            },
            {
              questionName: "Missing Number",
              url: "https://leetcode.com/problems/missing-number/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "First Missing Positive",
          description:
            "Given an unsorted integer array `nums`, return the smallest missing positive integer. You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space.",
          exampleTestCase: {
            input: "nums = [3, 4, -1, 1]",
            output: "2",
          },
          hints: [
            "The answer must be in the range `[1, n+1]`. We can ignore all numbers outside this range (negatives, zeros, and numbers > n).",
            "The key idea is to use the array itself as a hash map. We want to place the number `x` at index `x-1`.",
            "Iterate through the array. For each number `nums[i]`, if it's in the valid range `[1, n]` and it's not in its correct position (`nums[i] != nums[nums[i] - 1]`), swap it to its correct position. This is called Cyclic Sort.",
            "After rearranging the array, iterate through it one more time. The first index `i` where `nums[i] != i + 1` tells you that `i + 1` is the smallest missing positive.",
          ],
          followUp: [
            "What if the array could contain duplicates? Does the provided solution still work?",
            "Why does the cyclic sort not result in an infinite loop, and why is its time complexity O(n)?",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "In-place Hashing",
            "Cyclic Sort",
            "Array as Hash Map",
          ],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "First Missing Positive",
            url: "https://leetcode.com/problems/first-missing-positive/",
          },
          similarQuestions: [
            {
              questionName: "Missing Number",
              url: "https://leetcode.com/problems/missing-number/",
            },
            {
              questionName: "Find All Numbers Disappeared in an Array",
              url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Searching, Sorting & Ordering",
      problems: [
        {
          name: "Two Sum",
          description:
            "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
          exampleTestCase: {
            input: "nums = [2, 7, 11, 15], target = 9",
            output: "[0, 1]",
          },
          hints: [
            "A brute-force approach would involve checking every pair of numbers, but that is O(n²). How can we do better?",
            "To improve, we need a way to quickly find the 'complement' for each number (`target - current_number`).",
            "A hash map is excellent for fast lookups. You can store numbers you've already seen and their indices.",
            "Iterate through the array. For each element `x`, check if `target - x` exists in your hash map. If it does, you've found a solution. If not, add `x` and its index to the map.",
          ],
          followUp: [
            "Can you write an algorithm that is better than O(n²) time complexity?",
            "What if the input array is sorted? How can you solve it in O(n) time and O(1) space?",
          ],
          topicHints: ["Array", "Hash Map", "Two Pointers", "Brute Force"],
          tags: ["Arrays", "Searching"],
          questionLink: {
            questionName: "Two Sum",
            url: "https://leetcode.com/problems/two-sum/",
          },
          similarQuestions: [
            {
              questionName: "3Sum",
              url: "https://leetcode.com/problems/3sum/",
            },
            {
              questionName: "4Sum",
              url: "https://leetcode.com/problems/4sum/",
            },
            {
              questionName: "Subarray Sum Equals K",
              url: "https://leetcode.com/problems/subarray-sum-equals-k/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Sort Colors (Dutch National Flag Problem)",
          description:
            "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the order red, white, and blue. We will use the integers `0`, `1`, and `2` to represent the color red, white, and blue, respectively. You must solve this problem without using the library's sort function and in a single pass.",
          exampleTestCase: {
            input: "nums = [2, 0, 2, 1, 1, 0]",
            output: "[0, 0, 1, 1, 2, 2]",
          },
          hints: [
            "This is a classic sorting problem that can be solved in one pass with three pointers.",
            "Use a pointer `low` for the boundary of `0`s, `high` for the boundary of `2`s, and `mid` to iterate through the array.",
            "If `nums[mid]` is `0`, swap it with `nums[low]` and increment both `low` and `mid`.",
            "If `nums[mid]` is `2`, swap it with `nums[high]` and decrement `high`. If `nums[mid]` is `1`, just increment `mid`.",
          ],
          followUp: [
            "What if the array contained four different values (e.g., 0, 1, 2, 3)? How would you adapt the one-pass algorithm?",
            "Can you explain the loop invariant for your three pointers?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "Sorting",
            "In-place Sorting",
            "Single Pass",
            "Partitioning",
          ],
          tags: ["Arrays", "Sorting", "Divide and Conquer"],
          questionLink: {
            questionName: "Sort Colors (Dutch National Flag Problem)",
            url: "https://leetcode.com/problems/sort-colors/",
          },
          similarQuestions: [
            {
              questionName: "Sort List",
              url: "https://leetcode.com/problems/sort-list/",
            },
            {
              questionName: "Wiggle Sort II",
              url: "https://leetcode.com/problems/wiggle-sort-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Squares of a Sorted Array",
          description:
            "Given an integer array `nums` sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.",
          exampleTestCase: {
            input: "nums = [-4, -1, 0, 3, 10]",
            output: "[0, 1, 9, 16, 100]",
          },
          hints: [
            "Simply squaring each element and then sorting would work, but it's not the most efficient approach since the input is already sorted. This would be O(n log n). Can we do it in O(n)?",
            "The largest squared values will come from the numbers with the largest absolute values, which are at the ends of the sorted array.",
            "Use two pointers, one at the beginning (`left`) and one at the end (`right`). Compare `abs(nums[left])` and `abs(nums[right])` to decide which square is larger.",
            "Place the larger square at the end of your result array and move the corresponding pointer inward. Repeat until the pointers meet.",
          ],
          followUp: [
            "How would the solution change if the input array was not sorted? What would be the most efficient approach then?",
            "Can you modify the two-pointer solution to work in-place (assuming the result can overwrite the input)?",
          ],
          topicHints: ["Array", "Two Pointers", "Sorting", "Merging"],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "Squares of a Sorted Array",
            url: "https://leetcode.com/problems/squares-of-a-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Merge Sorted Array",
              url: "https://leetcode.com/problems/merge-sorted-array/",
            },
            {
              questionName: "Sort Transformed Array",
              url: "https://leetcode.com/problems/sort-transformed-array/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Next Permutation",
          description:
            "Implement next permutation, which rearranges numbers into the lexicographically next greater permutation of numbers. If such an arrangement is not possible, it must rearrange it as the lowest possible order (i.e., sorted in ascending order). The replacement must be in-place and use only constant extra memory.",
          exampleTestCase: {
            input: "nums = [1, 2, 3]",
            output: "[1, 3, 2]",
          },
          hints: [
            "To find the next permutation, we need to make the number 'just a little bit bigger'. This means we should change the rightmost part of the number.",
            "Scan the array from right to left. Find the first element `nums[i]` that is smaller than the element to its right, `nums[i+1]`. This is the 'pivot'.",
            "Scan from right to left again. Find the first element `nums[j]` that is larger than the pivot `nums[i]`.",
            "Swap `nums[i]` and `nums[j]`. Then, reverse the subarray to the right of the pivot's original position (`i+1` to the end).",
          ],
          followUp: [
            "Can you implement the 'previous permutation' algorithm?",
            "What is the time complexity of your algorithm in the worst case?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "Lexicographic Sorting",
            "Single Pass",
          ],
          tags: ["Arrays", "Implementation"],
          questionLink: {
            questionName: "Next Permutation",
            url: "https://leetcode.com/problems/next-permutation/",
          },
          similarQuestions: [
            {
              questionName: "Permutations",
              url: "https://leetcode.com/problems/permutations/",
            },
            {
              questionName: "Permutation Sequence",
              url: "https://leetcode.com/problems/permutation-sequence/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Single Element in a Sorted Array",
          description:
            "You are given a sorted array consisting of only integers where every element appears exactly twice, except for one element which appears exactly once. Find this single element that appears only once. Your solution should run in O(log n) time and O(1) space.",
          exampleTestCase: {
            input: "nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]",
            output: "2",
          },
          hints: [
            "The O(log n) time complexity strongly suggests using binary search.",
            "In a 'correct' array where all elements appear twice, the first instance of a pair is at an even index (`0, 2, 4, ...`) and the second is at an odd index (`1, 3, 5, ...`).",
            "The single element disrupts this pattern. Check the middle index `mid`. If `mid` is even, `nums[mid]` should equal `nums[mid+1]`. If it doesn't, the single element is in the left half. If it does, the single element is in the right half.",
            "Handle the case where `mid` is odd carefully. The logic is similar but compares `nums[mid]` with `nums[mid-1]`.",
          ],
          followUp: [
            "What if the array was not sorted? How would your approach change, and what would be the time/space complexity? (Hint: XOR)",
            "What if every element appears three times except for one? How would you solve that in linear time and constant space?",
          ],
          topicHints: [
            "Binary Search",
            "Bit Manipulation",
            "XOR",
            "Array",
            "Logarithmic Complexity",
            "Odd-Even Rule",
          ],
          tags: ["Arrays", "Searching", "Bit Manipulation"],
          questionLink: {
            questionName: "Single Element in a Sorted Array",
            url: "https://leetcode.com/problems/single-element-in-a-sorted-array/",
          },
          similarQuestions: [
            {
              questionName: "Single Number",
              url: "https://leetcode.com/problems/single-number/",
            },
            {
              questionName: "Single Number II",
              url: "https://leetcode.com/problems/single-number-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Majority Element",
          description:
            "Given an array `nums` of size `n`, return the majority element. The majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.",
          exampleTestCase: {
            input: "nums = [2, 2, 1, 1, 1, 2, 2]",
            output: "2",
          },
          hints: [
            "A hash map can solve this by counting frequencies, but it uses O(n) space. Sorting the array and picking the middle element also works (O(n log n) time). Can we do better?",
            "This problem can be solved in O(n) time and O(1) space with the Boyer-Moore Voting Algorithm.",
            "Initialize a `candidate` and a `count`. Iterate through the array. If `count` is 0, set the current element as the new `candidate`.",
            "If the current element is the same as the `candidate`, increment `count`. Otherwise, decrement `count`. The `candidate` at the end will be the majority element.",
          ],
          followUp: [
            "Can you find the majority element in O(n) time and O(1) space?",
            "What if you need to find all elements that appear more than `⌊n / 3⌋` times?",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Sorting",
            "Boyer-Moore Majority Vote",
            "Divide and Conquer",
            "Counting",
          ],
          tags: ["Arrays", "Searching", "Sorting", "Divide and Conquer"],
          questionLink: {
            questionName: "Majority Element",
            url: "https://leetcode.com/problems/majority-element/",
          },
          similarQuestions: [
            {
              questionName: "Majority Element II",
              url: "https://leetcode.com/problems/majority-element-ii/",
            },
            {
              questionName:
                "Check If a Number Is Majority Element in a Sorted Array",
              url: "https://leetcode.com/problems/check-if-a-number-is-majority-element-in-a-sorted-array/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Missing Number",
          description:
            "Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.",
          exampleTestCase: {
            input: "nums = [3, 0, 1]",
            output: "2",
          },
          hints: [
            "One way is to calculate the expected sum of numbers from `0` to `n` (using Gauss's formula) and subtract the actual sum of the numbers in the array.",
            "Another approach uses bit manipulation. The XOR operation has the property that `x ^ x = 0` and `x ^ 0 = x`.",
            "XOR all the numbers in the array together. Then, XOR that result with all the numbers from `0` to `n`.",
            "The final result will be the missing number, as all other numbers will have been XORed with themselves, canceling out.",
          ],
          followUp: [
            "Can you solve it using only O(1) extra space complexity and O(n) runtime complexity, without using the sum/Gauss's formula approach?",
            "What if two numbers were missing? How would you find them?",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "Math",
            "Summation",
            "Bit Manipulation",
            "XOR",
            "Sorting",
          ],
          tags: ["Arrays", "Searching", "Bit Manipulation", "Math"],
          questionLink: {
            questionName: "Missing Number",
            url: "https://leetcode.com/problems/missing-number/",
          },
          similarQuestions: [
            {
              questionName: "Find All Numbers Disappeared in an Array",
              url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
            },
            {
              questionName: "First Missing Positive",
              url: "https://leetcode.com/problems/first-missing-positive/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "3Sum",
          description:
            "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. Notice that the solution set must not contain duplicate triplets.",
          exampleTestCase: {
            input: "nums = [-1, 0, 1, 2, -1, -4]",
            output: "[[-1, -1, 2], [-1, 0, 1]]",
          },
          hints: [
            "A brute-force O(n³) solution is too slow. Sorting the array first is crucial for an optimized approach.",
            "After sorting, iterate through the array with a for loop for the first element `nums[i]`. This reduces the problem to finding two numbers in the rest of the array that sum to `-nums[i]`.",
            "This is now a 'Two Sum II' problem on the subarray to the right of `i`. Use a two-pointer approach (`left` and `right`) on this subarray to find pairs that sum to the target.",
            "Be careful to handle duplicates. Skip over identical elements for `i`, and also for `left` and `right` pointers once a valid triplet is found.",
          ],
          followUp: [
            "How would you solve the `k-Sum` problem? (Hint: Recursion).",
            "What is the time and space complexity of the two-pointer approach after sorting?",
          ],
          topicHints: ["Array", "Two Pointers", "Sorting", "Hashing"],
          tags: ["Arrays", "Sorting"],
          questionLink: {
            questionName: "3Sum",
            url: "https://leetcode.com/problems/3sum/",
          },
          similarQuestions: [
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
            {
              questionName: "3Sum Closest",
              url: "https://leetcode.com/problems/3sum-closest/",
            },
            {
              questionName: "4Sum",
              url: "https://leetcode.com/problems/4sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Subarray & Subsequence Problems",
      problems: [
        {
          name: "Best Time to Buy and Sell Stock",
          description:
            "You are given an array `prices` where `prices[i]` is the price of a given stock on the i-th day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
          exampleTestCase: {
            input: "prices = [7, 1, 5, 3, 6, 4]",
            output: "5",
          },
          hints: [
            "The goal is to find the maximum difference `prices[j] - prices[i]` where `j > i`.",
            "As you iterate through the array, you need to keep track of two things: the minimum price found so far and the maximum profit found so far.",
            "Initialize `min_price` to a very large number and `max_profit` to 0.",
            "For each price, update `min_price` if the current price is lower. Then, calculate the potential profit if you sold today (`current_price - min_price`) and update `max_profit` if it's higher.",
          ],
          followUp: [
            "What if you were permitted to complete at most `k` transactions?",
            "What if there's a cooldown period of one day after you sell before you can buy again?",
          ],
          topicHints: [
            "Array",
            "Dynamic Programming",
            "Single Pass",
            "Kadane's Algorithm",
          ],
          tags: ["Arrays", "Dynamic Programming", "Greedy"],
          questionLink: {
            questionName: "Best Time to Buy and Sell Stock",
            url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
          },
          similarQuestions: [
            {
              questionName: "Best Time to Buy and Sell Stock II",
              url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
            },
            {
              questionName: "Maximum Subarray",
              url: "https://leetcode.com/problems/maximum-subarray/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Subarray",
          description:
            "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
          exampleTestCase: {
            input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
            output: "6",
          },
          hints: [
            "This is a classic problem that can be solved with Kadane's Algorithm.",
            "Initialize two variables: `max_so_far` and `current_max`. Both start with the first element of the array.",
            "Iterate through the rest of the array. For each element, `current_max` is updated to be either the element itself or the element plus the `current_max`.",
            "This is because you have a choice at each step: either start a new subarray with the current element or extend the existing one. After updating `current_max`, update `max_so_far` if `current_max` is larger.",
          ],
          followUp: [
            "Can you also return the start and end indices of the maximum subarray?",
            "How would you solve this using a divide and conquer approach?",
          ],
          topicHints: [
            "Array",
            "Dynamic Programming",
            "Kadane's Algorithm",
            "Divide and Conquer",
          ],
          tags: ["Arrays", "Dynamic Programming", "Divide and Conquer"],
          questionLink: {
            questionName: "Maximum Subarray",
            url: "https://leetcode.com/problems/maximum-subarray/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
            {
              questionName: "Degree of an Array",
              url: "https://leetcode.com/problems/degree-of-an-array/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Subarray Sum Equals K",
          description:
            "Given an array of integers `nums` and an integer `k`, return the total number of continuous subarrays whose sum equals `k`.",
          exampleTestCase: {
            input: "nums = [1, 1, 1], k = 2",
            output: "2",
          },
          hints: [
            "A brute-force solution of checking every possible subarray is too slow (O(n²)).",
            "The key is to use prefix sums. If the sum from index 0 to `j` is `sum_j` and the sum from 0 to `i` (where `i < j`) is `sum_i`, then the sum of the subarray from `i+1` to `j` is `sum_j - sum_i`.",
            "We are looking for cases where `sum_j - sum_i = k`. This can be rearranged to `sum_i = sum_j - k`.",
            "Use a hash map to store the frequencies of prefix sums encountered so far. As you iterate and calculate the current prefix sum `current_sum`, check if `current_sum - k` exists in the map. If it does, add its frequency to your total count.",
          ],
          followUp: [
            "What if you need to find the longest such subarray instead of the count?",
            "How does the presence of negative numbers affect the problem? Does this solution handle them? (Yes, it does).",
          ],
          topicHints: ["Array", "Hash Map", "Prefix Sums", "Counting"],
          tags: ["Arrays", "Dynamic Programming"],
          questionLink: {
            questionName: "Subarray Sum Equals K",
            url: "https://leetcode.com/problems/subarray-sum-equals-k/",
          },
          similarQuestions: [
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
            {
              questionName: "Contiguous Array",
              url: "https://leetcode.com/problems/contiguous-array/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Product Subarray",
          description:
            "Given an integer array `nums`, find a contiguous non-empty subarray within the array that has the largest product, and return the product.",
          exampleTestCase: {
            input: "nums = [2, 3, -2, 4]",
            output: "6",
          },
          hints: [
            "This is similar to Maximum Subarray (Kadane's), but negative numbers complicate things. A large negative number multiplied by another negative number becomes a large positive number.",
            "This means you need to keep track of both the maximum product ending at the current position and the minimum product ending at the current position.",
            "Iterate through the array. At each step, the new max product can be `current_num`, `current_num * old_max`, or `current_num * old_min`. Same for the new min product.",
            "Be careful when `current_num` is negative, as it will swap the roles of `max` and `min`. Keep a global max variable to store the overall result.",
          ],
          followUp: [
            "How does the presence of zeros in the array affect the logic, and how must you handle them? (Hint: A zero resets the product chain).",
            "Can you also return the start and end indices of the maximum product subarray?",
          ],
          topicHints: ["Array", "Dynamic Programming"],
          tags: ["Arrays", "Dynamic Programming"],
          questionLink: {
            questionName: "Maximum Product Subarray",
            url: "https://leetcode.com/problems/maximum-product-subarray/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Subarray",
              url: "https://leetcode.com/problems/maximum-subarray/",
            },
            {
              questionName: "Product of Array Except Self",
              url: "https://leetcode.com/problems/product-of-array-except-self/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Sliding Window & Two Pointer Problems",
      problems: [
        {
          name: "Container With Most Water",
          description:
            "You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the i-th line are `(i, 0)` and `(i, height[i])`. Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.",
          exampleTestCase: {
            input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
            output: "49",
          },
          hints: [
            "The amount of water is limited by the shorter of the two lines. The area is `min(height[i], height[j]) * (j - i)`.",
            "Start with the widest possible container by placing one pointer at the beginning and one at the end.",
            "Calculate the area. To potentially find a larger area, you must move one of the pointers. Which one should you move?",
            "If you move the pointer pointing to the taller line, the width decreases, and the height of the container can't increase. So, you should always move the pointer pointing to the shorter line inward.",
          ],
          followUp: [
            "Can you prove why the two-pointer approach works and guarantees finding the optimal solution?",
            "How would the problem change if the bars had varying widths?",
          ],
          topicHints: ["Array", "Two Pointers", "Greedy", "Linear Time"],
          tags: ["Arrays", "Greedy"],
          questionLink: {
            questionName: "Container With Most Water",
            url: "https://leetcode.com/problems/container-with-most-water/",
          },
          similarQuestions: [
            {
              questionName: "Trapping Rain Water",
              url: "https://leetcode.com/problems/trapping-rain-water/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Sum Subarray of Size K",
          description:
            "Given an array of positive numbers and a positive number `k`, find the maximum sum of any contiguous subarray of size `k`.",
          exampleTestCase: {
            input: "arr = [2, 1, 5, 1, 3, 2], k = 3",
            output: "9",
          },
          hints: [
            "This is a classic application of the fixed-size sliding window technique.",
            "Calculate the sum of the first `k` elements. This is your initial `max_sum` and `window_sum`.",
            "Slide the window one element at a time. In each step, subtract the element that is leaving the window from the left and add the new element entering from the right.",
            "After each slide, update `max_sum` with the new `window_sum` if it's larger.",
          ],
          followUp: [
            "How would you solve this if the array could contain negative numbers? (The approach remains the same).",
            "What if you needed to find the average of the subarray instead of the sum?",
          ],
          topicHints: ["Array", "Sliding Window", "Fixed-size Sliding Window"],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Maximum Average Subarray I",
            url: "https://leetcode.com/problems/maximum-average-subarray-i/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Size Subarray Sum",
              url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
            },
            {
              questionName: "Grumpy Bookstore Owner",
              url: "https://leetcode.com/problems/grumpy-bookstore-owner/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Max Consecutive Ones III",
          description:
            "Given a binary array `nums` and an integer `k`, return the maximum number of consecutive `1`'s in the array if you can flip at most `k` `0`'s.",
          exampleTestCase: {
            input: "nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2",
            output: "6",
          },
          hints: [
            "This problem asks for the longest subarray containing at most `k` zeros. This is a perfect fit for a sliding window.",
            "Use two pointers, `left` and `right`, to define the window. Expand the window by moving `right`.",
            "Keep a count of the number of zeros inside your current window.",
            "If the zero count exceeds `k`, you must shrink the window from the `left` side until the zero count is valid again. Update the maximum length at each step.",
          ],
          followUp: [
            "What if you need to return the start and end indices of the longest such subarray?",
            "How would this problem change if instead of a binary array, you had an array of characters and could change at most `k` characters to any other character to form the longest repeating character substring? (See 'Longest Repeating Character Replacement').",
          ],
          topicHints: [
            "Array",
            "Binary Array",
            "Sliding Window",
            "Two Pointers",
            "Variable-size Sliding Window",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Max Consecutive Ones III",
            url: "https://leetcode.com/problems/max-consecutive-ones-iii/",
          },
          similarQuestions: [
            {
              questionName: "Max Consecutive Ones",
              url: "https://leetcode.com/problems/max-consecutive-ones/",
            },
            {
              questionName: "Longest Repeating Character Replacement",
              url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Minimum Size Subarray Sum",
          description:
            "Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray of which the sum is greater than or equal to `target`. If there is no such subarray, return `0` instead.",
          exampleTestCase: {
            input: "target = 7, nums = [2, 3, 1, 2, 4, 3]",
            output: "2",
          },
          hints: [
            "A sliding window approach is efficient here.",
            "Expand the window by moving a `right` pointer and adding elements to a `current_sum`.",
            "Once `current_sum` is greater than or equal to `target`, you have a valid window. Record its length and try to make it smaller.",
            "To make the window smaller, move the `left` pointer inward, subtracting elements from `current_sum`, until the window is no longer valid. Repeat the process.",
          ],
          followUp: [
            "What if the array could contain negative numbers? How does that complicate the sliding window approach? (Hint: It breaks the assumption that shrinking the window decreases the sum).",
            "How could you solve the version with negative numbers? (Hint: Prefix sums and a hash map).",
          ],
          topicHints: [
            "Array",
            "Sliding Window",
            "Two Pointers",
            "Prefix Sums",
            "Binary Search",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Minimum Size Subarray Sum",
            url: "https://leetcode.com/problems/minimum-size-subarray-sum/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Size Subarray Sum Equals k",
              url: "https://leetcode.com/problems/maximum-size-subarray-sum-equals-k/",
            },
            {
              questionName: "Subarray Product Less Than K",
              url: "https://leetcode.com/problems/subarray-product-less-than-k/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Subarray Product Less Than K",
          description:
            "Given an array of integers `nums` and an integer `k`, return the number of contiguous subarrays where the product of all the elements in the subarray is strictly less than `k`.",
          exampleTestCase: {
            input: "nums = [10, 5, 2, 6], k = 100",
            output: "8",
          },
          hints: [
            "A sliding window is a good fit. The challenge is counting the subarrays.",
            "Maintain a window with a product less than `k`. Expand the window by moving the `right` pointer.",
            "If the product becomes `>= k`, shrink the window from the `left` until the product is valid again.",
            "When the window from `left` to `right` is valid, all subarrays ending at `right` within this window are also valid. The number of such subarrays is `right - left + 1`. Add this to your total count at each step.",
          ],
          followUp: [
            "How would you handle cases with `0`s in the array?",
            "What if the problem asked for the product to be less than or equal to `k`?",
          ],
          topicHints: ["Array", "Sliding Window", "Two Pointers"],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Subarray Product Less Than K",
            url: "https://leetcode.com/problems/subarray-product-less-than-k/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
            {
              questionName: "Subarray Sum Equals K",
              url: "https://leetcode.com/problems/subarray-sum-equals-k/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Find All Anagrams in a String",
          description:
            "Given two strings `s` and `p`, return an array of all the start indices of `p`'s anagrams in `s`. You may return the answer in any order.",
          exampleTestCase: {
            input: 's = "cbaebabacd", p = "abc"',
            output: "[0, 6]",
          },
          hints: [
            "This is a sliding window problem where the window size is fixed to the length of `p`.",
            "The core of the problem is to efficiently check if the characters in the current window of `s` form an anagram of `p`.",
            "Use two frequency maps (arrays of size 26 work well), one for `p` and one for the current window in `s`.",
            "Slide the window one character at a time. Update the window's frequency map by decrementing the count of the character leaving and incrementing the count of the character entering. Compare the maps at each step.",
          ],
          followUp: [
            "How can you optimize the comparison of character frequency maps to be O(1)? (Hint: maintain a count of matching characters).",
            "What if the character set was Unicode instead of just lowercase English letters?",
          ],
          topicHints: [
            "Hash Map",
            "String",
            "Sliding Window",
            "Frequency Count",
            "Fixed-size Sliding Window",
          ],
          tags: ["Strings", "Arrays"],
          questionLink: {
            questionName: "Find All Anagrams in a String",
            url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Permutation in String",
              url: "https://leetcode.com/problems/permutation-in-string/",
            },
            {
              questionName: "Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Fruit Into Baskets",
          description:
            "You are visiting a farm that has a single row of fruit trees arranged from left to right. The trees are represented by an integer array `fruits` where `fruits[i]` is the type of fruit the i-th tree produces. You want to collect as much fruit as possible. You have two baskets, and each basket can only hold a single type of fruit.",
          exampleTestCase: {
            input: "fruits = [1, 2, 1]",
            output: "3",
          },
          hints: [
            "This problem is equivalent to finding the 'longest subarray with at most 2 distinct elements'.",
            "This is a classic sliding window problem. Use two pointers, `left` and `right`.",
            "Use a hash map to keep track of the frequency of fruit types within your window (`left` to `right`).",
            "Expand the window by moving `right`. If the number of distinct fruit types in your map exceeds 2, shrink the window from the `left` until the map has at most 2 distinct types again.",
          ],
          followUp: [
            "Can you generalize the problem to `k` baskets?",
            "Can you solve it without a hash map, using only a few variables to track the two fruit types and their last seen positions?",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Sliding Window",
            "Two Pointers",
            "Variable-size Sliding Window",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Fruit Into Baskets",
            url: "https://leetcode.com/problems/fruit-into-baskets/",
          },
          similarQuestions: [
            {
              questionName:
                "Longest Substring with At Most Two Distinct Characters",
              url: "https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/",
            },
            {
              questionName: "Longest Substring Without Repeating Characters",
              url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Contains Duplicate II",
          description:
            "Given an integer array `nums` and an integer `k`, return `true` if there are two distinct indices `i` and `j` in the array such that `nums[i] == nums[j]` and `abs(i - j) <= k`.",
          exampleTestCase: {
            input: "nums = [1, 2, 3, 1], k = 3",
            output: "true",
          },
          hints: [
            "We need to check for duplicates within a 'window' of indices.",
            "A hash map can store the most recent index seen for each number. When you encounter a number again, check if the difference between the current index and its stored index is `<= k`.",
            "Alternatively, use a sliding window approach with a hash set. The set will contain the elements within the current window of size `k+1`.",
            "As you iterate, try to add the current element to the set. If the add operation fails, you've found a duplicate within the window. If the window size exceeds `k`, remove the leftmost element from the set.",
          ],
          followUp: [
            "How would you solve this if `k` was very large, approaching the size of the array? Would your approach still be efficient?",
            "What is the time and space complexity of the hash map vs. the sliding window hash set approach?",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Hash Set",
            "Sliding Window",
            "Fixed-size Sliding Window",
          ],
          tags: ["Arrays"],
          questionLink: {
            questionName: "Contains Duplicate II",
            url: "https://leetcode.com/problems/contains-duplicate-ii/",
          },
          similarQuestions: [
            {
              questionName: "Contains Duplicate",
              url: "https://leetcode.com/problems/contains-duplicate/",
            },
            {
              questionName: "Contains Duplicate III",
              url: "https://leetcode.com/problems/contains-duplicate-iii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Prefix Sum & DP Techniques",
      problems: [
        {
          name: "Product of Array Except Self",
          description:
            "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`. The product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer. You must write an algorithm that runs in O(n) time and without using the division operation.",
          exampleTestCase: {
            input: "nums = [1, 2, 3, 4]",
            output: "[24, 12, 8, 6]",
          },
          hints: [
            "The product for `answer[i]` is `(product of all numbers to the left of i) * (product of all numbers to the right of i)`.",
            "You can solve this by creating two arrays: one for the prefix products and one for the suffix products.",
            "`prefix[i]` would be the product of all numbers from `nums[0]` to `nums[i-1]`. `suffix[i]` would be the product of all numbers from `nums[i+1]` to the end. Then `answer[i] = prefix[i] * suffix[i]`.",
            "To achieve O(1) space, you can use the output array itself to store the prefix products in a first pass, and then use a single variable to keep track of the suffix product in a second pass (iterating backwards).",
          ],
          followUp: [
            "Can you solve this problem with O(1) extra space complexity? (The output array does not count as extra space).",
            "How would you handle the case where the input array contains zeros?",
          ],
          topicHints: [
            "Array",
            "Prefix Sums",
            "Prefix/Suffix Products",
            "Dynamic Programming",
          ],
          tags: ["Arrays", "Dynamic Programming"],
          questionLink: {
            questionName: "Product of Array Except Self",
            url: "https://leetcode.com/problems/product-of-array-except-self/",
          },
          similarQuestions: [
            {
              questionName: "Trapping Rain Water",
              url: "https://leetcode.com/problems/trapping-rain-water/",
            },
            {
              questionName: "Maximum Product Subarray",
              url: "https://leetcode.com/problems/maximum-product-subarray/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Range Sum Query - Immutable",
          description:
            "Given an integer array `nums`, handle multiple queries of the following type: Calculate the sum of the elements of `nums` between indices `left` and `right` inclusive where `left <= right`.",
          exampleTestCase: {
            input: "NumArray([-2, 0, 3, -5, 2, -1]), sumRange(0, 2)",
            output: "1",
          },
          hints: [
            "Calculating the sum for each query naively will be too slow if there are many queries.",
            "We can pre-process the data to make each query faster.",
            "Create a prefix sum array, let's call it `prefix`. `prefix[i]` will store the sum of all elements from `nums[0]` to `nums[i-1]`.",
            "The sum of elements from `left` to `right` can then be calculated in O(1) time as `prefix[right + 1] - prefix[left]`.",
          ],
          followUp: [
            "How would you handle this if the array elements could be updated (i.e., Range Sum Query - Mutable)? (Hint: Segment Tree or Fenwick Tree)",
            "What is the time complexity for initialization and for each query using the prefix sum approach?",
          ],
          topicHints: ["Array", "Prefix Sums", "Preprocessing", "Caching"],
          tags: ["Arrays", "Design", "Dynamic Programming"],
          questionLink: {
            questionName: "Range Sum Query - Immutable",
            url: "https://leetcode.com/problems/range-sum-query-immutable/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query 2D - Immutable",
              url: "https://leetcode.com/problems/range-sum-query-2d-immutable/",
            },
            {
              questionName: "Range Sum Query - Mutable",
              url: "https://leetcode.com/problems/range-sum-query-mutable/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Trapping Rain Water",
          description:
            "Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.",
          exampleTestCase: {
            input: "height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
            output: "6",
          },
          hints: [
            "The water trapped above any bar `i` is determined by the height of the walls to its left and right.",
            "Specifically, the water level is `min(max_height_to_the_left, max_height_to_the_right)`. The trapped water at `i` is this level minus `height[i]`.",
            "A straightforward approach is to pre-compute the maximum height to the left of every index and the maximum height to the right of every index in two separate arrays. This uses O(n) space.",
            "An optimal O(1) space solution is possible using a two-pointer approach. Maintain `left_max` and `right_max` as you move pointers from both ends of the array inward.",
          ],
          followUp: [
            "Can you solve it in O(1) space using a two-pointer approach?",
            "How would this problem change if it were a 2D height map instead of a 1D elevation map?",
          ],
          topicHints: [
            "Array",
            "Two Pointers",
            "Dynamic Programming",
            "Stack",
            "Monotonic Stack",
          ],
          tags: ["Arrays", "Dynamic Programming", "Stacks & Queues"],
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
      ],
    },
  ],
};
