export const digitData = {
  section: "dsa",
  supercategory: "Core Concepts",
  category: "Digit Manipulation",
  description: "Techniques for processing numbers digit by digit.",
  tips: [
    "Modulo (%) and division (/) are your best friends.",
    "Watch out for integer overflow with large numbers.",
    "Handle negative numbers and the zero case explicitly.",
  ],
  subcategories: [
    {
      name: "Core Operations",
      problems: [
        {
          name: "Extracting and Manipulating Digits",
          description:
            "Given a non-negative integer, write a function that returns the sum of its even digits and the count of its odd digits.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["Modulo Operator", "Integer Division", "Iteration"],
          tags: ["Digit Manipulation", "Math"],
          hints: [
            "How can you get the last digit of a number? The modulo operator is your friend.",
            "After processing the last digit, how can you remove it from the number to process the next one?",
            "Use a loop to repeat this process until no digits are left.",
          ],
          exampleTestCase: {
            input: "n = 12345",
            output:
              "A pair or tuple (6, 3), where 6 is the sum of even digits (2+4) and 3 is the count of odd digits (1, 3, 5).",
          },
          followUp: [
            "How would you modify the function to also handle negative numbers (e.g., by processing the absolute value)?",
            "What if the input number could be extremely large, exceeding standard integer types? How would you handle it?",
          ],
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
          solutions: [],
        },
        {
          name: "Difference Between Digits at Odd and Even Positions",
          description:
            "Calculate the absolute difference between the sum of digits at odd positions and the sum of digits at even positions. Positions are 1-indexed from the right.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: [
            "Modulo Operator",
            "Integer Division",
            "Iteration",
            "Conditional Logic",
          ],
          tags: ["Digit Manipulation", "Math"],
          hints: [
            "You'll need a way to track whether the current digit's position is odd or even. A counter or a boolean flag that flips on each iteration can work.",
            "Process the number from right to left using the modulo and division technique.",
            "Keep two separate sums, one for odd-positioned digits and one for even-positioned digits.",
          ],
          exampleTestCase: {
            input: "n = 4578",
            output: "2",
          },
          followUp: [
            "Can you solve this by converting the number to a string and iterating through it? What are the pros and cons of that approach?",
            "How would the logic change if the positions were 0-indexed instead of 1-indexed?",
          ],
          questionLink: {
            questionName:
              "Difference between sum of digits at odd and even positions",
            url: "https://www.geeksforgeeks.org/problems/difference-between-sum-of-digits-at-odd-and-even-positions1058/1",
          },
          similarQuestions: [
            {
              questionName: "Find Numbers with Even Number of Digits",
              url: "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/",
            },
          ],
          solutions: [],
        },
        {
          name: "Sum of Digits",
          description:
            "Write a function to calculate the sum of the digits of a given non-negative integer.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: [
            "Modulo Operator",
            "Integer Division",
            "Iteration",
            "Recursion",
            "Base Case",
          ],
          tags: ["Digit Manipulation", "Math", "Recursion"],
          hints: [
            "This is a classic application of the modulo operator (`% 10`) to get the last digit.",
            "Integer division (`// 10`) removes the last digit.",
            "Repeat until the number becomes 0.",
          ],
          exampleTestCase: {
            input: "n = 476",
            output: "17",
          },
          followUp: [
            "Can you write this function recursively? What is the base case?",
            "How would you find the sum of the squares of the digits instead of just the sum?",
          ],
          questionLink: {
            questionName: "Custom Question",
            url: null,
          },
          similarQuestions: [
            {
              questionName: "Recursive Digit Sum",
              url: "https://www.hackerrank.com/challenges/recursive-digit-sum/problem",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Reversal and Palindromes",
      problems: [
        {
          name: "Integer Reversal with Overflow Handling",
          description:
            "Write a function to reverse the digits of a 32-bit signed integer, returning 0 if the reversed value overflows.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: [
            "Modulo Operator",
            "Integer Division",
            "Edge Cases",
            "Integer Overflow",
          ],
          tags: ["Digit Manipulation", "Math"],
          hints: [
            "Build the reversed number step-by-step. In each step, pop a digit from the original number and push it to the back of the reversed number.",
            "Before adding the next digit to your reversed number, check if doing so would cause an overflow.",
            "Consider checking if reversed_num > INT_MAX / 10. What happens if reversed_num == INT_MAX / 10? This helps you check for overflow without actually causing it.",
          ],
          exampleTestCase: {
            input: "x = 123",
            output: "321",
          },
          followUp: [
            "Instead of returning 0 on overflow, what if you had to clamp the result to the nearest 32-bit integer limit?",
            "Could this problem be solved using recursion? What would be the base case and recursive step?",
          ],
          questionLink: {
            questionName: "Reverse Integer",
            url: "https://leetcode.com/problems/reverse-integer/",
          },
          similarQuestions: [
            {
              questionName: "String to Integer (atoi)",
              url: "https://leetcode.com/problems/string-to-integer-atoi/",
            },
          ],
          solutions: [],
        },
        {
          name: "Number Palindrome",
          description:
            "Determine if a given non-negative integer is a palindrome without converting it to a string.",
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
          topicHints: [
            "Modulo Operator",
            "Integer Division",
            "Reversal",
            "Edge Cases",
            "Two Pointers",
          ],
          tags: ["Digit Manipulation", "Math", "Two Pointers"],
          hints: [
            "A simple approach is to reverse the entire number and see if it equals the original.",
            "An optimized approach reverses only the second half of the number and compares it with the first half.",
            "How do you know when you've reached the middle? The loop can stop when the original number part becomes less than or equal to the reversed part.",
          ],
          exampleTestCase: {
            input: "x = 121",
            output: "true",
          },
          followUp: [
            "Can you optimize your solution by only reversing half of the number?",
            "What are the edge cases you need to consider for this problem (e.g., negative numbers, numbers ending in 0)?",
          ],
          questionLink: {
            questionName: "Palindrome Number",
            url: "https://leetcode.com/problems/palindrome-number/",
          },
          similarQuestions: [
            {
              questionName: "Palindrome Linked List",
              url: "https://leetcode.com/problems/palindrome-linked-list/",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Iterative Processes & Cycles",
      problems: [
        {
          name: "Happy Number",
          description:
            "A happy number is defined by a process: starting with any positive integer, replace the number by the sum of the squares of its digits. Repeat until the number equals 1, or it loops endlessly in a cycle.",
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
          topicHints: [
            "Hash Set",
            "Fast & Slow Pointers",
            "Cycle Detection",
            "Floyd's Cycle-Finding",
          ],
          tags: ["Digit Manipulation", "Math", "Hash Table", "Two Pointers"],
          hints: [
            "The process generates a sequence of numbers. If the sequence repeats a number before it reaches 1, it's in a cycle.",
            "A hash set is a good way to keep track of the numbers you've already seen in the sequence to detect a cycle.",
            "For an O(1) space solution, think about how you detect a cycle in a linked list. Can you apply the 'fast and slow pointer' technique here?",
          ],
          exampleTestCase: {
            input: "n = 19",
            output: "true",
          },
          followUp: [
            "Can you solve this problem using O(1) extra space?",
            "What is the single, known cycle that all non-happy numbers eventually fall into?",
          ],
          questionLink: {
            questionName: "Happy Number",
            url: "https://leetcode.com/problems/happy-number/",
          },
          similarQuestions: [
            {
              questionName: "Linked List Cycle",
              url: "https://leetcode.com/problems/linked-list-cycle/",
            },
          ],
          solutions: [],
        },
        {
          name: "Digital Root",
          description:
            "Given a non-negative integer, find its digital root. The digital root is the single-digit value obtained by an iterative process of summing digits until a single-digit number is reached.",
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
          topicHints: [
            "Modulo Operator",
            "Integer Division",
            "Iteration",
            "Number Theory",
            "Modular Arithmetic",
          ],
          tags: ["Digit Manipulation", "Math", "Number Theory"],
          hints: [
            "The most straightforward way is to loop. While the number has more than one digit, replace it with the sum of its digits.",
            "There's a mathematical property involving modulo 9. For any integer `n`, the digital root is `(n - 1) % 9 + 1`.",
            "What's the edge case for the modulo 9 trick? Think about numbers that are multiples of 9, and the number 0.",
          ],
          exampleTestCase: {
            input: "num = 38",
            output: "2",
          },
          followUp: [
            "Can you find the digital root in O(1) time without any loops or recursion?",
            "Why does the modulo 9 trick work? Can you explain the mathematical reasoning behind it?",
          ],
          questionLink: {
            questionName: "Add Digits",
            url: "https://leetcode.com/problems/add-digits/",
          },
          similarQuestions: [
            {
              questionName: "Recursive Digit Sum",
              url: "https://www.hackerrank.com/challenges/recursive-digit-sum/problem",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Number Systems",
      problems: [
        {
          name: "Sum of Digits in a Different Base",
          description:
            "Given a positive integer n and a base b, return the sum of the digits of n when it is converted to base b.",
          difficultyLevel: "Easy",
          prepPriority: "Advanced Topic",
          topicHints: [
            "Base Conversion",
            "Modulo Operator",
            "Integer Division",
          ],
          tags: ["Digit Manipulation", "Math"],
          hints: [
            "The logic is very similar to summing digits in base 10.",
            "Instead of using modulo 10 and division by 10, what should you use for a base `b`?",
            "The process is: get the remainder when dividing by base `b`, add it to the sum, and then update the number by integer dividing it by base `b`. Repeat until the number is 0.",
          ],
          exampleTestCase: {
            input: "n = 34, b = 6",
            output: "9",
          },
          followUp: [
            "How would you handle bases greater than 10, where digits might be represented by letters?",
            "Is it always possible to recover the original number just from the sum of its digits and the base? Why or why not?",
          ],
          questionLink: {
            questionName: "Sum of Digits in Base K",
            url: "https://leetcode.com/problems/sum-of-digits-in-base-k/",
          },
          similarQuestions: [
            {
              questionName: "Decimal to any base conversion",
              url: "https://www.geeksforgeeks.org/problems/decimal-to-any-base-conversion5946/1",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
