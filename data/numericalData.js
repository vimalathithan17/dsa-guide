export const numericalData = {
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
  problems: [
    {
      name: "Check for Prime Number",
      description:
        "Given a number `n`, determine if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself.",
      exampleTestCase: {
        input: "n = 13",
        output: "True",
      },
      followUp: [
        "How can you optimize the primality test for very large numbers?",
        "What is the difference between a deterministic primality test (like trial division) and a probabilistic one (like Miller-Rabin)?",
      ],
      tags: ["Math"],
      topicHints: ["Trial Division", "Primality Testing", "Iteration"],
      hints: [
        "A number is prime if it's only divisible by 1 and itself. What's the simplest way to check this by testing potential divisors?",
        "Checking all numbers up to `n-1` is slow. Can we reduce the range of numbers we need to check? Think about how factors come in pairs.",
        "If `n` has a divisor larger than its square root, what must be true about its corresponding factor pair?",
      ],
      questionLink: {
        questionName: "Prime Number",
        url: "https://www.geeksforgeeks.org/problems/prime-number/1",
      },
      similarQuestions: [
        {
          questionName: "Count Primes",
          url: "https://leetcode.com/problems/count-primes/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "GCD (Greatest Common Divisor)",
      description:
        "Write a function to compute the greatest common divisor of two non-negative integers `a` and `b`. The GCD is the largest positive integer that divides both numbers without leaving a remainder.",
      exampleTestCase: {
        input: "a = 54, b = 24",
        output: "6",
      },
      followUp: [
        "What is the time complexity of the Euclidean algorithm, and can you explain why?",
        "How would you find the GCD of an array of numbers?",
      ],
      tags: ["Math", "Recursion"],
      topicHints: ["Euclidean Algorithm", "Modulo Operator", "Recursion"],
      hints: [
        "Think about the property `GCD(a, b) = GCD(a-b, b)`. Can this be used recursively?",
        "Using subtraction can be slow. Is there a mathematical operation that speeds up this process of reduction? Consider the relationship `a = q*b + r`.",
        "What is the base case for the Euclidean algorithm? When does the recursion stop?",
      ],
      questionLink: {
        questionName: "GCD of two numbers",
        url: "https://www.geeksforgeeks.org/problems/gcd-of-two-numbers/1",
      },
      similarQuestions: [
        {
          questionName: "Find Greatest Common Divisor of Array",
          url: "https://leetcode.com/problems/find-greatest-common-divisor-of-array/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "LCM (Least Common Multiple)",
      description:
        "Write a function to compute the least common multiple of two non-negative integers `a` and `b`. The LCM is the smallest positive integer that is divisible by both `a` and `b`.",
      exampleTestCase: {
        input: "a = 15, b = 20",
        output: "60",
      },
      followUp: [
        "How is the LCM related to the GCD of two numbers? Can you express the formula?",
        "How would you find the LCM of an array of numbers efficiently?",
      ],
      tags: ["Math"],
      topicHints: ["Euclidean Algorithm", "Number Theory"],
      hints: [
        "Instead of finding the LCM directly, can you leverage another fundamental property of two numbers?",
        "There's a well-known formula connecting two numbers `a` and `b` with their GCD and LCM. What is it?",
        "The product `a * b` might overflow. How can you rearrange the formula `(a * b) / GCD(a, b)` to prevent this?",
      ],
      questionLink: {
        questionName: "LCM and GCD",
        url: "https://www.geeksforgeeks.org/problems/lcm-and-gcd/1",
      },
      similarQuestions: [
        {
          questionName: "LCM of Array",
          url: "https://www.geeksforgeeks.org/problems/lcm-of-given-array-elements/1",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Sum of Digits",
      description: "Given a non-negative integer, find the sum of its digits.",
      exampleTestCase: {
        input: "n = 472",
        output: "13",
      },
      followUp: [
        "What is the digital root of a number, and how would you compute it using this function?",
        "Is there a mathematical shortcut to find the sum of digits in O(1) time?",
      ],
      tags: ["Math", "Digit Manipulation"],
      topicHints: ["Modulo Operator", "Integer Division", "Recursion"],
      hints: [
        "How can you isolate the last digit of any integer?",
        "Once you have the last digit, how do you remove it from the number to process the remaining digits?",
        "You'll need a loop that continues as long as there are digits left to process. What's the condition for the loop to stop?",
      ],
      questionLink: {
        questionName: "Sum of Digits",
        url: "https://www.geeksforgeeks.org/problems/sum-of-digits/1",
      },
      similarQuestions: [
        {
          questionName: "Add Digits",
          url: "https://leetcode.com/problems/add-digits/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Factorial of a Number",
      description:
        "Compute the factorial of a non-negative integer `n`, denoted as `n!`, which is the product of all positive integers up to `n`.",
      exampleTestCase: {
        input: "n = 5",
        output: "120",
      },
      followUp: [
        "How would you handle calculating the factorial of a large number that exceeds standard integer limits?",
        "How can you find the number of trailing zeros in `n!` efficiently, without calculating the full factorial?",
      ],
      tags: ["Math", "Recursion"],
      topicHints: ["Recursion", "Iteration", "Big Integer Arithmetic"],
      hints: [
        "Factorial has a natural recursive definition. What is `n!` in terms of `(n-1)!`?",
        "What is the base case for the recursion? i.e., what is the factorial of 0?",
        "If you prefer an iterative approach, you can use a loop and an accumulator variable. What should the accumulator be initialized to?",
      ],
      questionLink: {
        questionName: "Factorial",
        url: "https://www.geeksforgeeks.org/problems/factorial/1",
      },
      similarQuestions: [
        {
          questionName: "Factorial Trailing Zeroes",
          url: "https://leetcode.com/problems/factorial-trailing-zeroes/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Check for Palindrome Number",
      description:
        "Determine if a number is a palindrome (reads the same backward as forward) without converting it to a string.",
      exampleTestCase: {
        input: "n = 121",
        output: "True",
      },
      followUp: [
        "Can you solve this problem by only reversing half of the number? What are the edge cases to consider?",
        "How would your solution change if you were asked to check for palindromes in a different number base (e.g., binary)?",
      ],
      tags: ["Math", "Digit Manipulation"],
      topicHints: ["Reversal", "Integer Division", "Modulo Operator"],
      hints: [
        "A string-based solution is straightforward, but the problem forbids it. How can you reverse a number using only arithmetic operations?",
        "Consider edge cases. Are negative numbers palindromes? What about numbers that end in 0, like 10 or 120?",
        "To optimize, you don't need to reverse the whole number. You can reverse just half of it and compare. When do you know you've processed half the digits?",
      ],
      questionLink: {
        questionName: "Palindrome Number",
        url: "https://leetcode.com/problems/palindrome-number/",
      },
      similarQuestions: [
        {
          questionName: "Reverse Integer",
          url: "https://leetcode.com/problems/reverse-integer/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Fibonacci Sequence",
      description:
        "Write a function to find the n-th number in the Fibonacci sequence. The sequence starts with 0 and 1, and each subsequent number is the sum of the two preceding ones.",
      exampleTestCase: {
        input: "n = 9",
        output: "34",
      },
      followUp: [
        "The recursive solution has overlapping subproblems. How can you optimize it using memoization or dynamic programming?",
        "How can you find the n-th Fibonacci number in O(log n) time?",
      ],
      tags: ["Math", "Recursion", "Dynamic Programming"],
      topicHints: [
        "Fibonacci",
        "Recursion",
        "Memoization",
        "Tabulation",
        "Dynamic Programming",
        "Recurrence Relations",
      ],
      hints: [
        "The definition `fib(n) = fib(n-1) + fib(n-2)` leads to a simple recursive solution. Why is this solution very slow for larger `n`?",
        "Notice that the recursive solution calculates the same subproblems many times. How can you store the result of a subproblem the first time you see it to avoid re-computation?",
        "Instead of top-down recursion, can you build the solution from the bottom up? Start with `fib(0)` and `fib(1)` and iterate to `n`.",
      ],
      questionLink: {
        questionName: "Fibonacci Number",
        url: "https://leetcode.com/problems/fibonacci-number/",
      },
      similarQuestions: [
        {
          questionName: "Climbing Stairs",
          url: "https://leetcode.com/problems/climbing-stairs/",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Prime Factorization",
      description: "Given an integer `n`, find all of its prime factors.",
      exampleTestCase: {
        input: "n = 84",
        output: "[2, 2, 3, 7]",
      },
      followUp: [
        "How would your approach change if you needed to find the prime factorization for many numbers up to a certain limit?",
        "When is it more effective to use Pollard's rho algorithm for integer factorization compared to trial division?",
      ],
      tags: ["Math"],
      topicHints: ["Trial Division", "Number Theory"],
      hints: [
        "Start with the smallest prime, 2. How many times can you divide `n` by 2?",
        "After handling all factors of 2, `n` must be odd. What's the next potential prime factor? Do you need to check every number?",
        "You only need to check for prime factors up to `sqrt(n)`. Why? What if after the loop, `n` is still greater than 1?",
      ],
      questionLink: {
        questionName: "Prime Factors",
        url: "https://www.geeksforgeeks.org/problems/prime-factors/1",
      },
      similarQuestions: [
        {
          questionName: "Ugly Number",
          url: "https://leetcode.com/problems/ugly-number/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
  ],
  subcategories: [
    {
      name: "Primality Testing & Sieves",
      problems: [
        {
          name: "Sieve of Eratosthenes",
          description:
            "Using the Sieve of Eratosthenes algorithm, count all prime numbers less than a non-negative number `n`.",
          exampleTestCase: {
            input: "n = 20",
            output: "8",
          },
          followUp: [
            "Can you optimize the Sieve algorithm by only iterating up to √n and starting the marking process from p²?",
            "How can you modify the Sieve to handle a range [L, R] where R-L is small but R is very large (Segmented Sieve)?",
          ],
          tags: ["Math", "Arrays"],
          topicHints: [
            "Primality Testing",
            "Array",
            "Number Theory",
            "Counting",
          ],
          hints: [
            "The core idea is to iteratively mark the multiples of each prime as not prime. You'll need a boolean array to keep track.",
            "Start with the first prime, 2. Mark all its multiples (4, 6, 8, ...). Then move to the next unmarked number, 3, and do the same.",
            "For a prime `p`, you don't need to start marking from `2*p`. Why? Where can you start marking from to be more efficient?",
          ],
          questionLink: {
            questionName: "Count Primes",
            url: "https://leetcode.com/problems/count-primes/",
          },
          similarQuestions: [
            {
              questionName: "Prime Generator (PRIME1)",
              url: "https://www.spoj.com/problems/PRIME1/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          solutions: [],
        },
        {
          name: "Miller-Rabin Primality Test",
          description:
            "Implement the Miller-Rabin probabilistic primality test. It is an efficient algorithm to determine if a large number is likely to be prime.",
          exampleTestCase: {
            input: "n = 29, k = 3",
            output: "Prime",
          },
          followUp: [
            "Why is Miller-Rabin considered a probabilistic test? What is the probability of error, and how does it decrease with more iterations?",
            "What is a strong pseudo-prime, and how does it relate to the effectiveness of the Miller-Rabin test?",
          ],
          tags: ["Math", "Advanced Algorithms"],
          topicHints: [
            "Miller-Rabin Primality Test",
            "Primality Testing",
            "Probabilistic Algorithms",
            "Randomization",
            "Modular Exponentiation",
          ],
          hints: [
            "This is a probabilistic test based on properties that all prime numbers satisfy (based on Fermat's Little Theorem).",
            "First, write `n-1` as `d * 2^s`. Then, pick a random 'witness' `a`.",
            "The core of the test is to check if `a^d ≡ 1 (mod n)` or if `a^(d * 2^r) ≡ -1 (mod n)` for some `r < s`. If neither holds for a witness, `n` is definitely composite.",
            "If the conditions hold, `n` is 'probably' prime. Repeating the test with more witnesses increases the certainty.",
          ],
          questionLink: {
            questionName: "Prime or Not (PON)",
            url: "https://www.spoj.com/problems/PON/",
          },
          similarQuestions: [
            {
              questionName: "Bazinga!",
              url: "https://www.spoj.com/problems/BAZINGA/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
      ],
    },
    {
      name: "Modular Arithmetic",
      problems: [
        {
          name: "Fast Exponentiation (Exponentiation by Squaring)",
          description:
            "Compute (aᵇ) mod m efficiently. This algorithm, also known as binary exponentiation, computes powers in O(log b) time.",
          exampleTestCase: {
            input: "a = 3, b = 5, m = 7",
            output: "5",
          },
          followUp: [
            "Explain how this algorithm relates to the binary representation of the exponent `b`.",
            "How can this algorithm be adapted for matrix exponentiation?",
          ],
          tags: ["Math", "Divide and Conquer", "Bit Manipulation"],
          topicHints: [
            "Fast Exponentiation",
            "Modular Arithmetic",
            "Recursion",
            "Bitwise Operations",
          ],
          hints: [
            "Calculating `a^b` with a simple loop is O(b). We can do much better by repeatedly squaring `a`.",
            "Consider the binary representation of `b`. For example, `a^13 = a^(1101 in binary) = a^8 * a^4 * a^1`. How can you use this?",
            "In each step of the algorithm, you can square the base (`a = a*a`) and halve the exponent (`b = b/2`). When the exponent is odd, you multiply the result by the current base.",
            "Remember to apply the modulo `m` at every multiplication step to prevent the numbers from becoming too large.",
          ],
          questionLink: {
            questionName: "Pow(x, n)",
            url: "https://leetcode.com/problems/powx-n/",
          },
          similarQuestions: [
            {
              questionName: "Super Pow",
              url: "https://leetcode.com/problems/super-pow/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          solutions: [],
        },
        {
          name: "Extended Euclidean Algorithm",
          description:
            "Implement the Extended Euclidean Algorithm to find integers `x` and `y` such that ax + by = GCD(a, b). These integers are known as Bézout's coefficients.",
          exampleTestCase: {
            input: "a = 35, b = 15",
            output: "GCD = 5, x = 1, y = -2",
          },
          followUp: [
            "How is the Extended Euclidean Algorithm used to find the modular multiplicative inverse?",
            "What is a linear Diophantine equation, and how does this algorithm help find all integer solutions?",
          ],
          tags: ["Math", "Recursion"],
          topicHints: ["Euclidean Algorithm", "Recursion", "Bezout's Identity"],
          hints: [
            "This algorithm is an extension of the standard Euclidean algorithm. It not only finds the GCD but also the coefficients `x` and `y`.",
            "It's a recursive algorithm. The base case is when `b=0`, where `GCD(a,0) = a`. What are `x` and `y` in this case, such that `a*x + 0*y = a`?",
            "In the recursive step, you have `ax + by = gcd` and from the recursive call `bx' + (a%b)y' = gcd`. Can you express `x` and `y` in terms of `x'` and `y'`?",
          ],
          questionLink: {
            questionName: "Find x and y for ax + by = gcd(a,b)",
            url: "https://www.geeksforgeeks.org/problems/find-x-and-y-from-ax-by-gcdab/1",
          },
          similarQuestions: [
            {
              questionName: "Crucial Equation (CEQU)",
              url: "https://www.spoj.com/problems/CEQU/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
        {
          name: "Modular Inverse",
          description:
            "Write a function to find the modular multiplicative inverse of `a` modulo `m`. The inverse exists if and only if `a` and `m` are coprime. It is a number `x` such that (a × x) ≡ 1 (mod m).",
          exampleTestCase: {
            input: "a = 3, m = 11",
            output: "4",
          },
          followUp: [
            "What is Fermat's Little Theorem, and how can it be used to find the modular inverse when `m` is a prime number?",
            "When does a modular inverse not exist, and how can you detect this condition using the GCD?",
          ],
          tags: ["Math"],
          topicHints: [
            "Modular Inverse",
            "Modular Arithmetic",
            "Euclidean Algorithm",
            "Fermat's Little Theorem",
          ],
          hints: [
            "We need to find `x` such that `ax ≡ 1 (mod m)`. This is equivalent to finding `x` and `k` for the equation `ax + mk = 1`.",
            "This looks very similar to the output of another famous algorithm. Which one?",
            "The Extended Euclidean Algorithm gives `ax + my = GCD(a, m)`. What must `GCD(a, m)` be for an inverse to exist? If it exists, how can you find `x`?",
            "If `m` is prime, there's a shortcut using Fermat's Little Theorem. What does the theorem say about `a^(m-1) mod m`?",
          ],
          questionLink: {
            questionName: "Modular Multiplicative Inverse",
            url: "https://www.geeksforgeeks.org/problems/modular-multiplicative-inverse/1",
          },
          similarQuestions: [
            {
              questionName: "nCr mod M",
              url: "https://www.geeksforgeeks.org/problems/ncr-mod-m/1",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
        {
          name: "Chinese Remainder Theorem",
          description:
            "Implement a function to solve a system of linear congruences. Given a set of pairwise coprime moduli m₁, m₂, ..., mₖ, find an integer `x` that satisfies x ≡ a₁ (mod m₁), x ≡ a₂ (mod m₂), ..., x ≡ aₖ (mod mₖ).",
          exampleTestCase: {
            input: "a = [2, 3, 2], m = [3, 5, 7]",
            output: "23",
          },
          followUp: [
            "What happens if the moduli are not pairwise coprime?",
            "Describe a real-world application where the Chinese Remainder Theorem is useful.",
          ],
          tags: ["Math"],
          topicHints: [
            "Modular Arithmetic",
            "Modular Inverse",
            "Number Theory",
          ],
          hints: [
            "The goal is to find a single number `x` that satisfies multiple modular equations simultaneously.",
            "The standard algorithm involves calculating the product of all moduli, let's call it `N`.",
            "For each equation `x ≡ a_i (mod n_i)`, you need to find a number that is congruent to `a_i (mod n_i)` and also a multiple of all other moduli. This involves finding a modular inverse.",
            "The final solution is a sum of terms, where each term solves one congruence while being zero for all others.",
          ],
          questionLink: {
            questionName: "Chinese Remainder Theorem",
            url: "https://www.geeksforgeeks.org/problems/chinese-remainder-theorem/1",
          },
          similarQuestions: [
            {
              questionName: "Chinese Remainder Theorem",
              url: "https://atcoder.jp/contests/practice2/tasks/practice2_k",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
      ],
    },
    {
      name: "Advanced & Combinatorial Methods",
      problems: [
        {
          name: "Euler's Totient Function (φ(n))",
          description:
            "Compute Euler's Totient Function (φ(n)), which counts the positive integers up to `n` that are relatively prime to `n` (i.e., the numbers `k` in the range 1 ≤ k ≤ n for which GCD(n, k) = 1).",
          exampleTestCase: {
            input: "n = 9",
            output: "6",
          },
          followUp: [
            "How can you use the prime factorization of `n` to compute φ(n) efficiently?",
            "What is Euler's totient theorem and how is it a generalization of Fermat's Little Theorem?",
          ],
          tags: ["Math"],
          topicHints: [
            "Number Theory",
            "Inclusion-Exclusion Principle",
            "Euclidean Algorithm",
          ],
          hints: [
            "The brute-force way is to iterate from 1 to `n` and count numbers `k` where `GCD(n, k) = 1`. This is too slow.",
            "There is a product formula based on the distinct prime factors of `n`. First step is to find the prime factorization of `n`.",
            "The formula is `φ(n) = n * Π(1 - 1/p)` for all distinct prime factors `p` of `n`. How can you implement this calculation efficiently?",
          ],
          questionLink: {
            questionName: "Euler Totient Function (ETF)",
            url: "https://www.spoj.com/problems/ETF/",
          },
          similarQuestions: [
            {
              questionName: "Same GCDs",
              url: "https://codeforces.com/problemset/problem/1295/D",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
        {
          name: "Matrix Exponentiation",
          description:
            "Write a function to compute matrix powers efficiently (Mⁿ). This technique is often used to solve linear recurrence relations, such as the Fibonacci sequence, in O(k³ log n) time, where `k` is the size of the matrix.",
          exampleTestCase: {
            input: "Find the n-th Fibonacci number using a 2x2 matrix.",
            output: "The n-th Fibonacci number.",
          },
          followUp: [
            "How would you set up the transformation matrix to solve the recurrence relation f(n) = 2f(n-1) + f(n-2)?",
            "How can you use this technique to count the number of paths of length 'k' in a graph represented by an adjacency matrix?",
          ],
          tags: [
            "Math",
            "Dynamic Programming",
            "Divide and Conquer",
            "2D Arrays / Matrices",
          ],
          topicHints: [
            "Fast Exponentiation",
            "Recurrence Relations",
            "Matrix Operations",
            "Dynamic Programming",
          ],
          hints: [
            "This problem is about computing `M^n` quickly. How can we adapt the 'fast exponentiation' algorithm for numbers to work with matrices?",
            "The 'multiplication' operation becomes matrix multiplication, and the 'identity' element is the identity matrix.",
            "The key is to find the 'transformation matrix' `T` that describes the recurrence relation. For Fibonacci, how does `[F(n), F(n-1)]` relate to `[F(n-1), F(n-2)]`?",
          ],
          questionLink: {
            questionName: "Fibonacci Sum (FIBOSUM)",
            url: "https://www.spoj.com/problems/FIBOSUM/",
          },
          similarQuestions: [
            {
              questionName: "N-th Tribonacci Number",
              url: "https://leetcode.com/problems/n-th-tribonacci-number/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
        {
          name: "Combinatorics and Binomial Coefficients",
          description:
            "Write a function to efficiently compute nCr mod p, where `p` is a prime number. This involves calculating combinations for large `n` and `r` using modular arithmetic to prevent overflow.",
          exampleTestCase: {
            input: "n = 10, r = 2, p = 13",
            output: "6",
          },
          followUp: [
            "How can you use Lucas's Theorem to compute nCr mod p when `p` is small?",
            "How do you compute nCr mod m when m is not a prime number?",
          ],
          tags: ["Math", "Dynamic Programming", "Combinatorics"],
          topicHints: [
            "Combinatorics",
            "Modular Arithmetic",
            "Modular Inverse",
            "Fermat's Little Theorem",
            "Dynamic Programming",
            "Pascal's Triangle",
          ],
          hints: [
            "The goal is to compute `n! / (r! * (n-r)!)` under a modulus `p`.",
            "Division modulo `p` is not direct. It's equivalent to multiplication by the modular multiplicative inverse.",
            "So, the problem breaks down into three parts: calculating `n! mod p`, calculating `inv(r! mod p)`, and calculating `inv((n-r)! mod p)`. How can you find these modular inverses?",
            "Since `p` is prime, Fermat's Little Theorem provides an easy way to find the inverse of a number.",
          ],
          questionLink: {
            questionName: "nCr % p",
            url: "https://www.geeksforgeeks.org/problems/ncr-mod-p/1",
          },
          similarQuestions: [
            {
              questionName: "Pascal's Triangle II",
              url: "https://leetcode.com/problems/pascals-triangle-ii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
        {
          name: "Inclusion-Exclusion Principle",
          description:
            "Apply the Inclusion-Exclusion Principle to count the number of elements that satisfy at least one of several properties. For two sets A and B, the principle states |A ∪ B| = |A| + |B| - |A ∩ B|.",
          exampleTestCase: {
            input: "How many numbers from 1 to 100 are divisible by 2 or 3?",
            output: "67",
          },
          followUp: [
            "How does the formula generalize for three or more sets?",
            "How can this principle be used to solve the 'derangements' problem (counting permutations where no element appears in its original position)?",
          ],
          tags: ["Math", "Combinatorics"],
          topicHints: [
            "Inclusion-Exclusion Principle",
            "Set Theory",
            "Combinatorics",
          ],
          hints: [
            "To count elements in the union of sets, a simple sum `|A| + |B|` double-counts the intersection `|A ∩ B|`. So we subtract it.",
            "For three sets, the formula is `|A|+|B|+|C| - (|A∩B|+|A∩C|+|B∩C|) + |A∩B∩C|`. See the pattern?",
            "For divisibility problems, the intersection of 'divisible by a' and 'divisible by b' is 'divisible by LCM(a, b)'.",
            "You can solve this by iterating through all subsets of the properties. The size of the subset (odd or even) determines whether you add or subtract.",
          ],
          questionLink: {
            questionName: "Inclusion-Exclusion Principle",
            url: "https://www.geeksforgeeks.org/problems/inclusion-exclusion-principle/1",
          },
          similarQuestions: [
            {
              questionName: "E. Dev, Please Add This!",
              url: "https://codeforces.com/problemset/problem/451/E",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          solutions: [],
        },
      ],
    },
  ],
};
