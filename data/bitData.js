export const bitData = {
  section: "dsa",
  supercategory: "Core Concepts",
  category: "Bit Manipulation",
  description: "Directly manipulating the binary representation of numbers.",
  tips: [
    "Understand AND, OR, XOR, NOT, and bit shifts.",
    "Use XOR for finding unique elements or swapping without a temp variable.",
    "Left shift `<< 1` is equivalent to `* 2`, right shift `>> 1` is `/ 2`.",
  ],
  subcategories: [
    {
      name: "Core Operations & Properties",
      problems: [
        {
          name: "Power of Two",
          description:
            "Write a function to determine if a non-negative integer is a power of two without using multiplication or division.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["Bitwise Operations", "Number Theory"],
          tags: ["Bit Manipulation", "Math"],
          hints: [
            "A power of two has a unique property in its binary representation.",
            "Consider the binary form of `n` and `n-1`. For example, if n=8 (1000), n-1=7 (0111).",
            "What happens when you perform a bitwise AND (`&`) between `n` and `n-1` if `n` is a power of two?",
            "Remember to handle the edge case where `n` is 0 or negative.",
          ],
          followUp: [
            "How would your solution handle the edge case of n = 0? Why does the n & (n - 1) trick work?",
            "Could you solve this using only mathematical operations like logarithms?",
          ],
          questionLink: {
            questionName: "Power of Two",
            url: "https://leetcode.com/problems/power-of-two/",
          },
          similarQuestions: [
            {
              questionName: "Power of Three",
              url: "https://leetcode.com/problems/power-of-three/",
            },
            {
              questionName: "Power of Four",
              url: "https://leetcode.com/problems/power-of-four/",
            },
          ],
          exampleTestCase: {
            input: "n = 16",
            output: "true",
          },
          solutions: [],
        },
        {
          name: "Counting Set Bits (Hamming Weight)",
          description:
            "Write a function to return the number of '1' bits (also known as Hamming weight) in the binary representation of an unsigned integer.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["Bitwise Operations", "Counting"],
          tags: ["Bit Manipulation"],
          hints: [
            "You can iterate through the bits of the number one by one and check if each bit is set.",
            "A more efficient approach, known as Brian Kernighan's algorithm, can remove the rightmost set bit in each step.",
            "The operation `n & (n - 1)` clears the least significant '1' bit. Count how many times you can do this until `n` becomes 0.",
          ],
          followUp: [
            "Can you devise a solution that runs in time proportional to the number of set bits, rather than the total number of bits?",
            "How would you optimize this if the function were called many times? (Hint: Precomputation/caching).",
          ],
          questionLink: {
            questionName: "Number of 1 Bits",
            url: "https://leetcode.com/problems/number-of-1-bits/",
          },
          similarQuestions: [
            {
              questionName: "Counting Bits",
              url: "https://leetcode.com/problems/counting-bits/",
            },
            {
              questionName: "Hamming Distance",
              url: "https://leetcode.com/problems/hamming-distance/",
            },
          ],
          exampleTestCase: {
            input: "n = 11",
            output: "3",
          },
          solutions: [],
        },
        {
          name: "Check if a Bit is Set",
          description:
            "Given an integer `n` and a 0-indexed position `k`, determine if the k-th bit of `n` is set to 1.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["Bitmask", "Bitwise Operations"],
          tags: ["Bit Manipulation"],
          hints: [
            "You need to create a 'mask' to isolate the specific bit you want to check.",
            "To check the k-th bit, you can create a mask by left-shifting 1 by `k` positions (`1 << k`).",
            "After creating the mask, perform a bitwise AND (`&`) with the original number. If the result is non-zero, the bit was set.",
          ],
          followUp: [
            "Now, write functions to set, clear, and toggle the k-th bit of `n`.",
            "How would you find the position of the rightmost set bit (least significant bit)?",
          ],
          questionLink: {
            questionName: "Check whether k-th bit is set or not",
            url: "https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1",
          },
          similarQuestions: [],
          exampleTestCase: {
            input: "n = 10, k = 3",
            output: "true",
          },
          solutions: [],
        },
        {
          name: "Swapping Variables",
          description:
            "Swap the values of two integer variables without using a third temporary variable.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["XOR Properties", "Integer Division"],
          tags: ["Bit Manipulation", "Math"],
          hints: [
            "The XOR operator has a special property: `x ^ x = 0` and `x ^ 0 = x`.",
            "This implies that `(a ^ b) ^ b` results back in `a`.",
            "Apply a sequence of three XOR operations to swap the values without needing a temporary variable.",
          ],
          followUp: [
            "Why might this XOR swap be inadvisable in some modern programming contexts, especially regarding code clarity and potential compiler optimizations?",
            "Can you achieve the same swap using only arithmetic operators (addition/subtraction)?",
          ],
          questionLink: {
            questionName: "Custom Question",
            url: "",
          },
          similarQuestions: [],
          exampleTestCase: {
            input: "a = 5, b = 10",
            output: "a becomes 10, b becomes 5",
          },
          solutions: [],
        },
        {
          name: "Reverse Bits",
          description: "Reverse the bits of a given 32-bit unsigned integer.",
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
          topicHints: ["Bitwise Operations", "Iteration"],
          tags: ["Bit Manipulation"],
          hints: [
            "You'll need to build the reversed number bit by bit. Initialize a result variable to 0.",
            "Iterate 32 times. In each step, left-shift your result to make space for a new bit.",
            "Get the last bit of the input number using `n & 1`.",
            "Add this bit to your result using bitwise OR (`|`) and then right-shift the input number to process the next bit.",
          ],
          followUp: [
            "If this function were to be called many times with different inputs, how could you optimize its performance? (Hint: consider caching).",
            "How would you reverse the bits of a 64-bit integer?",
          ],
          questionLink: {
            questionName: "Reverse Bits",
            url: "https://leetcode.com/problems/reverse-bits/",
          },
          similarQuestions: [
            {
              questionName: "Reverse Integer",
              url: "https://leetcode.com/problems/reverse-integer/",
            },
          ],
          exampleTestCase: {
            input: "n = 43261596",
            output: "964176192",
          },
          solutions: [],
        },
        {
          name: "Add Two Numbers Without + or -",
          description:
            "Write a function to find the sum of two integers without using the `+` or `-` operators.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Bitwise Operations", "XOR", "Iteration"],
          tags: ["Bit Manipulation", "Math"],
          hints: [
            "Think about how a hardware adder works using logic gates.",
            "The sum of two bits without considering a carry can be calculated using XOR (`a ^ b`).",
            "The carry bit can be calculated using AND and then a left shift (`(a & b) << 1`).",
            "Combine these two results. You may need to repeat the process in a loop or with recursion until the carry becomes zero.",
          ],
          followUp: [
            "Explain how your bitwise solution correctly handles negative numbers, considering the two's complement representation.",
            "Can you implement subtraction using a similar bitwise approach?",
          ],
          questionLink: {
            questionName: "Sum of Two Integers",
            url: "https://leetcode.com/problems/sum-of-two-integers/",
          },
          similarQuestions: [
            {
              questionName: "Add Binary",
              url: "https://leetcode.com/problems/add-binary/",
            },
          ],
          exampleTestCase: {
            input: "a = 2, b = 3",
            output: "5",
          },
          solutions: [],
        },
        {
          name: "Count Bits to Flip (Hamming Distance)",
          description:
            "Calculate the Hamming distance between two integers, which is the number of bit positions at which they differ.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["XOR", "Counting"],
          tags: ["Bit Manipulation"],
          hints: [
            "The Hamming distance is the number of positions where the bits are different.",
            "The bitwise XOR operator (`^`) gives a 1 only at positions where the bits are different.",
            "Therefore, the problem is equivalent to finding the number of set bits (Hamming Weight) in the result of `x ^ y`.",
          ],
          followUp: [
            "What is the relationship between the Hamming distance of `x` and `y`, and the Hamming weight of `x XOR y`?",
            "Given an array of numbers, how would you calculate the *total* Hamming distance between all pairs of numbers efficiently?",
          ],
          questionLink: {
            questionName: "Hamming Distance",
            url: "https://leetcode.com/problems/hamming-distance/",
          },
          similarQuestions: [
            {
              questionName: "Number of 1 Bits",
              url: "https://leetcode.com/problems/number-of-1-bits/",
            },
            {
              questionName: "Total Hamming Distance",
              url: "https://leetcode.com/problems/total-hamming-distance/",
            },
          ],
          exampleTestCase: {
            input: "x = 1, y = 4",
            output: "2",
          },
          solutions: [],
        },
      ],
    },
    {
      name: "Array Problems",
      problems: [
        {
          name: "Find the Only Non-Repeated Element (XOR Magic)",
          description:
            "In an array where every element appears twice except for one, find that single, non-repeated element.",
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
          topicHints: ["XOR Properties", "Array Traversal"],
          tags: ["Arrays", "Bit Manipulation"],
          hints: [
            "The XOR operation is commutative and associative.",
            "A number XORed with itself results in 0 (`a ^ a = 0`).",
            "A number XORed with 0 results in the number itself (`a ^ 0 = a`).",
            "What will be the final result if you XOR all the numbers in the array together?",
          ],
          followUp: [
            "What if every element appears three times except for one? How would you adapt your approach?",
            "What if there were *two* elements that appear once and all others appear twice?",
          ],
          questionLink: {
            questionName: "Single Number",
            url: "https://leetcode.com/problems/single-number/",
          },
          similarQuestions: [
            {
              questionName: "Single Number II",
              url: "https://leetcode.com/problems/single-number-ii/",
            },
            {
              questionName: "Single Number III",
              url: "https://leetcode.com/problems/single-number-iii/",
            },
          ],
          exampleTestCase: {
            input: "nums = [4, 1, 2, 1, 2]",
            output: "4",
          },
          solutions: [],
        },
        {
          name: "Maximum XOR of Two Numbers in an Array",
          description:
            "Given an array of integers, find the maximum XOR result between any two numbers in the array.",
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
          topicHints: ["Trie", "Greedy", "Bitwise Operations"],
          tags: ["Arrays", "Bit Manipulation", "Greedy", "Trees"],
          hints: [
            "A brute-force O(n²) approach is too slow. An optimal solution can be achieved in O(n) time.",
            "To maximize the XOR result, you want the most significant bits (MSBs) to be 1 if possible. This suggests a greedy approach.",
            "A Trie (Prefix Tree) is an excellent data structure for this. Insert the binary representations of all numbers into the Trie.",
            "For each number, traverse the Trie to find a counterpart that maximizes the XOR value at each bit position, starting from the MSB.",
          ],
          followUp: [
            "The naive O(n²) solution is straightforward. How can you solve this in O(n) time?",
            "Can you solve this without using a Trie, perhaps by building the answer bit by bit and using a Set?",
          ],
          questionLink: {
            questionName: "Maximum XOR of Two Numbers in an Array",
            url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
          },
          similarQuestions: [
            {
              questionName: "Maximum XOR with an Element From Array",
              url: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
            },
          ],
          exampleTestCase: {
            input: "nums = [3, 10, 5, 25, 2, 8]",
            output: "28",
          },
          solutions: [],
        },
        {
          name: "Missing Number",
          description:
            "Given an array of `n` distinct numbers taken from the range `[0, n]`, find the one number that is missing.",
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
          topicHints: ["XOR Properties", "Summation", "Array Traversal"],
          tags: ["Arrays", "Bit Manipulation", "Math", "Sorting"],
          hints: [
            "One approach uses math. Calculate the expected sum of numbers from 0 to `n`. The difference between this and the actual sum of the array is the missing number.",
            "A bit manipulation approach is also possible using the XOR property.",
            "XOR all the indices from 0 to `n` together. Then, XOR that result with all the numbers in the input array. The final result is the missing number.",
          ],
          followUp: [
            "There are two common O(n) time and O(1) space solutions (one using math, one using bits). Explain both approaches.",
            "What if the array contained duplicates and two numbers were missing from the range `[0, n]`?",
          ],
          questionLink: {
            questionName: "Missing Number",
            url: "https://leetcode.com/problems/missing-number/",
          },
          similarQuestions: [
            {
              questionName: "Find All Numbers Disappeared in an Array",
              url: "https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/",
            },
          ],
          exampleTestCase: {
            input: "nums = [3, 0, 1]",
            output: "2",
          },
          solutions: [],
        },
        {
          name: "Single Number II",
          description:
            "In an array where every element appears three times except for one that appears once, find that single, unique element.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Bitwise Operations", "Counting", "State Machine"],
          tags: ["Arrays", "Bit Manipulation"],
          hints: [
            "Simple XOR won't work since numbers appear three times.",
            "Consider the bits at each position (0 to 31) individually.",
            "For each bit position, sum up the bits of all the numbers in the array.",
            "The sum of bits for a position where the unique number has a '0' will be a multiple of 3. If it has a '1', the sum will be `3k + 1`. Use the modulo operator (`% 3`) to find the bit of the result.",
          ],
          followUp: [
            "Can you generalize your solution to find the single element when all other elements appear `k` times?",
            "Can you solve this using bitwise operators in O(1) space without relying on counting bits per position (e.g., using state machine logic)?",
          ],
          questionLink: {
            questionName: "Single Number II",
            url: "https://leetcode.com/problems/single-number-ii/",
          },
          similarQuestions: [
            {
              questionName: "Single Number",
              url: "https://leetcode.com/problems/single-number/",
            },
            {
              questionName: "Single Number III",
              url: "https://leetcode.com/problems/single-number-iii/",
            },
          ],
          exampleTestCase: {
            input: "nums = [2, 2, 3, 2]",
            output: "3",
          },
          solutions: [],
        },
        {
          name: "Single Number III",
          description:
            "In an array where exactly two elements appear once and all others appear twice, find the two unique elements.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["XOR Properties", "Bitmask", "Partitioning"],
          tags: ["Arrays", "Bit Manipulation", "Divide and Conquer"],
          hints: [
            "Start by XORing all numbers in the array. The result will be `a ^ b`, where `a` and `b` are the two unique numbers.",
            "Since `a` and `b` are different, `a ^ b` is non-zero. Find any bit that is set to 1 in this result. This bit position is where `a` and `b` differ.",
            "A simple way to get such a bit is to isolate the rightmost set bit using the expression `x & -x`.",
            "Use this bit as a mask to partition the original array into two groups. One group will have the bit set, the other won't. `a` will be in one group and `b` in the other. Now solve for a single unique number in each group.",
          ],
          followUp: [
            "Explain the logic behind using the rightmost set bit (`x & -x`) to partition the numbers into two groups.",
            "Could you find the two unique numbers without using the rightmost set bit trick, perhaps by using a different partitioning bit?",
          ],
          questionLink: {
            questionName: "Single Number III",
            url: "https://leetcode.com/problems/single-number-iii/",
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
          exampleTestCase: {
            input: "nums = [1, 2, 1, 3, 2, 5]",
            output: "[3, 5]",
          },
          solutions: [],
        },
      ],
    },
    {
      name: "Combinatorics & Sequences",
      problems: [
        {
          name: "Subsets (Powerset)",
          description:
            "Given a set of distinct integers, generate all possible subsets (the power set).",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Bitmask", "Recursion", "Combinatorics", "Iteration"],
          tags: ["Arrays", "Backtracking", "Bit Manipulation"],
          hints: [
            "For a set with `n` elements, there are `2^n` possible subsets.",
            "You can iterate through numbers from `0` to `2^n - 1`.",
            "Each number in this range can be seen as a bitmask. If the j-th bit of the number is 1, include the j-th element of the input set in the current subset.",
          ],
          followUp: [
            "How would you modify your bitmasking solution to handle a set that contains duplicate elements?",
            "Compare the bitmasking approach to a recursive/backtracking solution. What are the pros and cons of each?",
          ],
          questionLink: {
            questionName: "Subsets",
            url: "https://leetcode.com/problems/subsets/",
          },
          similarQuestions: [
            {
              questionName: "Subsets II",
              url: "https://leetcode.com/problems/subsets-ii/",
            },
            {
              questionName: "Permutations",
              url: "https://leetcode.com/problems/permutations/",
            },
          ],
          exampleTestCase: {
            input: "nums = [1, 2, 3]",
            output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
          },
          solutions: [],
        },
        {
          name: "Gray Code",
          description:
            "Given `n`, generate the Gray code sequence for `n` bits, where successive values differ by only one bit.",
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
          topicHints: ["Bitwise Operations", "Recursion", "Combinatorics"],
          tags: ["Bit Manipulation", "Math", "Recursion"],
          hints: [
            "Gray codes have the property that consecutive values differ by only one bit.",
            "There's a direct mathematical formula to convert a binary number `i` to its Gray code equivalent.",
            "The formula is `i ^ (i >> 1)`.",
            "Generate numbers from `0` to `2^n - 1` and apply this formula to each to get the sequence.",
          ],
          followUp: [
            "Can you generate the i-th Gray code directly without generating the entire sequence, using the formula `i XOR (i >> 1)`?",
            "Can you write a function to convert a Gray code back to its binary integer representation?",
          ],
          questionLink: {
            questionName: "Gray Code",
            url: "https://leetcode.com/problems/gray-code/",
          },
          similarQuestions: [
            {
              questionName: "Circular Permutation in Binary Representation",
              url: "https://leetcode.com/problems/circular-permutation-in-binary-representation/",
            },
          ],
          exampleTestCase: {
            input: "n = 2",
            output: "[0, 1, 3, 2]",
          },
          solutions: [],
        },
        {
          name: "Permutations (Backtracking with Bitmasking)",
          description:
            "Given an array of distinct integers, return all possible permutations.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Backtracking", "Recursion", "Bitmask"],
          tags: ["Arrays", "Backtracking", "Bit Manipulation"],
          hints: [
            "This is a classic backtracking problem. A bitmask can be used to track which elements have been included.",
            "The state for your recursive function can be `(current_permutation, mask)`.",
            "The `mask` is an integer. If the i-th bit is set, it means `nums[i]` has been used.",
            "In your recursive step, iterate through all numbers. If the corresponding bit in the mask is not set, add the number, update the mask, and recurse. Remember to backtrack.",
          ],
          followUp: [
            "This is typically solved with standard backtracking. Explain how you can use a bitmask instead of a `visited` array to keep track of which elements have been used in the current permutation.",
            "How would you adapt the bitmasking approach to handle an input array with duplicate numbers?",
          ],
          questionLink: {
            questionName: "Permutations",
            url: "https://leetcode.com/problems/permutations/",
          },
          similarQuestions: [
            {
              questionName: "Permutations II",
              url: "https://leetcode.com/problems/permutations-ii/",
            },
            {
              questionName: "Next Permutation",
              url: "https://leetcode.com/problems/next-permutation/",
            },
          ],
          exampleTestCase: {
            input: "nums = [1, 2, 3]",
            output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
          },
          solutions: [],
        },
      ],
    },
  ],
};
