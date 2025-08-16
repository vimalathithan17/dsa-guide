export const greedyData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Greedy",
  description: "Making the locally optimal choice at each step.",
  tips: [
    "The main challenge is proving the greedy choice is globally optimal.",
    "Sorting the input is often a precursor to a greedy approach.",
  ],
  problems: [
    {
      name: "Jump Game",
      description:
        "You are given an array of non-negative integers nums, where nums[i] represents the maximum jump length from index i. Determine if you can reach the last index starting from index 0.",
      exampleTestCase: {
        input: "nums = [2,3,1,1,4]",
        output: "true",
        explanation:
          "Jump 1 step from index 0 to 1, then 3 steps to the last index.",
      },
      hints: [
        "Think about the problem in reverse. Can you reach the start from the end? This is equivalent.",
        "A more direct approach is to think greedily. As you iterate through the array, what is the farthest index you can possibly reach?",
        "Maintain a variable `max_reach` that stores the farthest index reachable from the start. Iterate from `i = 0` to `n-1`. If at any point `i > max_reach`, it means you can't get to the current index `i`, so you can't get to the end. Otherwise, update `max_reach = max(max_reach, i + nums[i])`. If you complete the loop, it's possible.",
      ],
      followUp: [
        "If you can reach the end, return the path taken. What if there are multiple paths? Return the one with the fewest jumps.",
        "Can you solve this using O(1) space and O(n) time? (The greedy approach does this).",
      ],
      topicHints: [
        "Array",
        "Greedy",
        "Dynamic Programming",
        "Array Traversal",
        "Single Pass",
      ],
      tags: ["Arrays", "Greedy", "Dynamic Programming"],
      questionLink: {
        questionName: "Jump Game",
        url: "https://leetcode.com/problems/jump-game/",
      },
      similarQuestions: [
        {
          questionName: "Jump Game II",
          url: "https://leetcode.com/problems/jump-game-ii/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Jump Game II",
      description:
        "You are given an array of non-negative integers nums, where nums[i] represents the maximum jump length from index i. Your goal is to reach the last index in the minimum number of jumps. You can assume you can always reach the last index.",
      exampleTestCase: {
        input: "nums = [2,3,1,1,4]",
        output: "2",
        explanation:
          "The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index.",
      },
      hints: [
        "This is a shortest path problem on an unweighted graph, which suggests a Breadth-First Search (BFS).",
        "You can implement a BFS-like approach without an explicit queue. Think in terms of 'levels' or 'frontiers'. The number of jumps is the number of levels.",
        "Use two variables: `current_end` to mark the end of the current jump's reach, and `farthest` to find the maximum reach for the *next* jump. When your iterator `i` reaches `current_end`, it means you must take another jump. Increment your jump count and update `current_end` to the `farthest` you found.",
      ],
      followUp: [
        "What if you can't assume the last index is always reachable? How would you modify your code to handle that?",
        "What if some jump lengths could be negative? How does that change the problem entirely? (Hint: Bellman-Ford or SPFA).",
      ],
      topicHints: ["Array", "Greedy", "BFS", "Graph Traversal", "Single Pass"],
      tags: ["Arrays", "Greedy", "Graph Theory"],
      questionLink: {
        questionName: "Jump Game II",
        url: "https://leetcode.com/problems/jump-game-ii/",
      },
      similarQuestions: [
        {
          questionName: "Jump Game",
          url: "https://leetcode.com/problems/jump-game/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Task Scheduler",
      description:
        "You are given a character array tasks representing the tasks a CPU needs to do. Each letter represents a different task. There is a non-negative integer n that represents the cooldown period between two same tasks. Return the minimum number of units of time the CPU will take to finish all the given tasks.",
      exampleTestCase: {
        input: 'tasks = ["A","A","A","B","B","B"], n = 2',
        output: "8",
        explanation: "A -> B -> idle -> A -> B -> idle -> A -> B.",
      },
      hints: [
        "The most frequent task is the bottleneck. The schedule is constrained by how often you can place this task.",
        "Consider the most frequent task, say 'A', which appears `max_freq` times. This creates `max_freq - 1` intervals that must be filled. Each interval must have a length of at least `n`.",
        "The total time will be at least `(max_freq - 1) * (n + 1) + (number of tasks with max_freq)`. This formula accounts for the frames created by the most frequent task.",
        "What happens if there are many different tasks but `n` is small? The CPU might never be idle. The total time is simply the number of tasks. The final answer is the maximum of the calculated idle time and the total number of tasks.",
      ],
      followUp: [
        "How would you modify the solution to return the actual sequence of tasks?",
        "What if different tasks had different cooldown periods? For example, n is a map from task type to cooldown.",
      ],
      topicHints: [
        "Greedy",
        "Heap",
        "Priority Queue",
        "Hash Map",
        "Counting",
        "Frequency Count",
      ],
      tags: ["Greedy", "Heaps", "Strings", "Arrays"],
      questionLink: {
        questionName: "Task Scheduler",
        url: "https://leetcode.com/problems/task-scheduler/",
      },
      similarQuestions: [
        {
          questionName: "Reorganize String",
          url: "https://leetcode.com/problems/reorganize-string/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Gas Station",
      description:
        "There are n gas stations along a circular route. You are given two integer arrays gas and cost. gas[i] is the amount of gas at station i, and cost[i] is the cost to travel from station i to i+1. Return the starting gas station's index if you can travel around the circuit once, otherwise return -1.",
      exampleTestCase: {
        input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
        output: "3",
        explanation: null,
      },
      hints: [
        "First, a simple check: if the total gas available in the circuit is less than the total cost to travel, is a solution even possible?",
        "If you start at station `i` and run out of gas trying to reach station `j`, it means you cannot complete the circuit by starting at `i`. Can you also say something about starting at any station between `i` and `j`?",
        "Because of the property in hint 2, if you fail on a trip from `i` to `j`, the next potential starting point must be `j+1`.",
        "You can solve this in a single pass. Keep track of the total gas deficit and the current tank level. If the tank goes below zero, it means the current starting position is invalid. Reset the starting position to the next station and reset the tank. The total deficit check from hint 1 ensures that if a solution exists, this single pass will find it.",
      ],
      followUp: [
        "Prove that if a solution exists, it is unique.",
        "What if you could travel in either a clockwise or counter-clockwise direction? Find the best starting station and direction.",
      ],
      topicHints: ["Greedy", "Array", "Array Traversal", "Single Pass"],
      tags: ["Greedy", "Arrays"],
      questionLink: {
        questionName: "Gas Station",
        url: "https://leetcode.com/problems/gas-station/",
      },
      similarQuestions: [],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Assign Cookies",
      description:
        "You have an array g of greed factors for children and an array s of cookie sizes. You want to maximize the number of content children. A child i is content if they get a cookie j where s[j] >= g[i]. Each child can get at most one cookie.",
      exampleTestCase: {
        input: "g = [1,2,3], s = [1,1]",
        output: "1",
        explanation: null,
      },
      hints: [
        "To make a greedy choice, should you try to satisfy the child with the lowest greed factor or the highest?",
        "To be efficient with your cookies, should you use the smallest cookie that works or the largest?",
        "Combining these ideas: try to satisfy the least greedy child with the smallest cookie possible. This suggests sorting both arrays.",
        "After sorting both `g` and `s`, use a two-pointer approach. One pointer for children (`i`) and one for cookies (`j`). If `s[j]` can satisfy `g[i]`, then you've found a match! Increment both pointers. If not, you need a bigger cookie, so increment `j`.",
      ],
      followUp: [
        "What if each child could take up to two cookies to satisfy their greed (i.e., s[j] + s[k] >= g[i])?",
        'What if some cookies are "premium" and can satisfy any child, but you want to use as few premium cookies as possible?',
      ],
      topicHints: ["Greedy", "Sorting", "Two Pointers", "Array"],
      tags: ["Greedy", "Sorting", "Arrays"],
      questionLink: {
        questionName: "Assign Cookies",
        url: "https://leetcode.com/problems/assign-cookies/",
      },
      similarQuestions: [],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Lemonade Change",
      description:
        "At a lemonade stand, each lemonade costs $5. Customers pay with $5, $10, or $20 bills. You start with no change. Given the sequence of customer bills, return true if you can always provide the correct change.",
      exampleTestCase: {
        input: "bills = [5,5,5,10,20]",
        output: "true",
        explanation: null,
      },
      hints: [
        "This is a simulation problem. You just need to process customers one by one and track the change you have.",
        "What denominations of change do you need to track? Only $5 and $10 bills are necessary.",
        "When a customer pays with a $20 bill, they need $15 in change. You can give this as one $10 and one $5, or as three $5s. Which is the better greedy choice?",
        "It's always better to use a $10 bill when possible for the $15 change, because $5 bills are more versatile (they can be used to make change for both $10 and $20 bills). So, when giving $15 change, first try to use a $10 and a $5. If you can't, then try to use three $5s.",
      ],
      followUp: [
        "What if the lemonade cost was $6 and customers could pay with bills of $1, $5, $10, and $20?",
        "Generalize the problem for an arbitrary item cost and a set of bill denominations.",
      ],
      topicHints: [
        "Greedy",
        "Array",
        "Simulation",
        "Frequency Count",
        "Single Pass",
      ],
      tags: ["Greedy", "Arrays"],
      questionLink: {
        questionName: "Lemonade Change",
        url: "https://leetcode.com/problems/lemonade-change/",
      },
      similarQuestions: [],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
      solutions: [],
    },
    {
      name: "Valid Parenthesis String",
      description:
        "Given a string s containing only '(', ')', and '*', return true if it's a valid parenthesis string. The '*' can be treated as a '(', ')', or an empty string.",
      exampleTestCase: {
        input: 's = "(*)"',
        output: "true",
        explanation: null,
      },
      hints: [
        "A normal parenthesis checker uses a counter. Here, a `*` makes things ambiguous. Instead of a single count, what if we tracked a *range* of possible open parenthesis counts?",
        "Maintain two counters: `low` and `high`. `low` tracks the minimum number of open parentheses (treating `*` as `)`) and `high` tracks the maximum (treating `*` as `(`).",
        "Iterate through the string: if `c == '('`, `low++` and `high++`. If `c == ')'`, `low--` and `high--`. If `c == '*'`, `low--` and `high++`.",
        "A string is invalid if `high` ever drops below 0. Also, `low` should never be negative, so we can clamp it at 0 (`low = max(0, low)`). The final condition for a valid string is `low == 0`.",
      ],
      followUp: [
        "Can you solve this using two passes instead of tracking a range? (One pass from left-to-right, one from right-to-left).",
        "What if `*` could also represent a sequence of up to two parentheses, e.g., `((` or `)) ` or `()`?",
      ],
      topicHints: [
        "Greedy",
        "Stack",
        "String",
        "Dynamic Programming",
        "Boundary Tracking",
        "Single Pass",
      ],
      tags: ["Greedy", "Stacks & Queues", "Strings", "Dynamic Programming"],
      questionLink: {
        questionName: "Valid Parenthesis String",
        url: "https://leetcode.com/problems/valid-parenthesis-string/",
      },
      similarQuestions: [
        {
          questionName: "Valid Parentheses",
          url: "https://leetcode.com/problems/valid-parentheses/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Meeting Rooms II",
      description:
        "Given an array of meeting time intervals [[startᵢ, endᵢ]], find the minimum number of conference rooms required.",
      exampleTestCase: {
        input: "intervals = [[0,30],[5,10],[15,20]]",
        output: "2",
        explanation: null,
      },
      hints: [
        "The problem is asking for the maximum number of overlapping meetings at any single point in time.",
        "A greedy approach is to process meetings in the order they start. So, the first step is to sort the intervals by their start times.",
        "As you iterate through the meetings, you need to know when the rooms currently in use will become free. A data structure that can efficiently tell you the earliest end time would be useful.",
        "Use a min-heap to store the end times of the meetings currently in progress. When you consider a new meeting, look at the top of the heap (the earliest end time). If the new meeting starts after or at this time, you can reuse the room (pop from the heap). Then, add the new meeting's end time to the heap. The size of the heap at its peak is the number of rooms required.",
      ],
      followUp: [
        "Return the schedule for each room. For the example, Room 1: [[0,30]], Room 2: [[5,10], [15,20]].",
        'What if meetings have a required "cleanup time" after they end before the room can be used again?',
      ],
      topicHints: [
        "Greedy",
        "Heap",
        "Min-Heap",
        "Priority Queue",
        "Sorting",
        "Sweep Line",
      ],
      tags: ["Greedy", "Heaps", "Sorting", "Interval Problems"],
      questionLink: {
        questionName: "Meeting Rooms II",
        url: "https://leetcode.com/problems/meeting-rooms-ii/",
      },
      similarQuestions: [
        {
          questionName: "Meeting Rooms",
          url: "https://leetcode.com/problems/meeting-rooms/",
        },
        {
          questionName: "Merge Intervals",
          url: "https://leetcode.com/problems/merge-intervals/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Non-overlapping Intervals",
      description:
        "Given an array of intervals, find the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.",
      exampleTestCase: {
        input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        output: "1",
        explanation: "Removing [1,3] makes the rest non-overlapping.",
      },
      hints: [
        "This is a classic problem known as the 'Activity Selection Problem'. Finding the minimum number to remove is the same as finding the maximum number of non-overlapping intervals you can keep.",
        "To make a greedy choice, what should you sort by? Start time or end time? Consider `[[1,10], [2,3], [4,5]]`. If you sort by start time and pick `[1,10]`, you can't pick any others. This seems suboptimal.",
        "Try sorting the intervals by their **end times**.",
        "After sorting by end time, iterate through the intervals. Keep the first interval. Then, iterate through the rest, and for each interval, if its start time is greater than or equal to the end time of the last interval you kept, you can keep this one too. Count how many intervals you keep. The number to remove is `total - kept`.",
      ],
      followUp: [
        "What if the intervals were on a circular timeline (e.g., a clock)?",
        "What if you wanted to find the set of intervals to remove that has the minimum total duration?",
      ],
      topicHints: ["Greedy", "Sorting", "Array"],
      tags: ["Greedy", "Sorting", "Arrays", "Interval Problems"],
      questionLink: {
        questionName: "Non-overlapping Intervals",
        url: "https://leetcode.com/problems/non-overlapping-intervals/",
      },
      similarQuestions: [
        {
          questionName: "Merge Intervals",
          url: "https://leetcode.com/problems/merge-intervals/",
        },
        {
          questionName: "Meeting Rooms II",
          url: "https://leetcode.com/problems/meeting-rooms-ii/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
      solutions: [],
    },
    {
      name: "Maximum Length of Pair Chain",
      description:
        "You are given an array of pairs pairs where pairs[i] = [startᵢ, endᵢ] and startᵢ < endᵢ. A pair (c, d) can follow a pair (a, b) if b < c. Find the length of the longest chain of pairs that can be formed.",
      exampleTestCase: {
        input: "pairs = [[1,2], [2,3], [3,4]]",
        output: "2",
        explanation: "The longest chain is [1,2] -> [3,4].",
      },
      hints: [
        "This problem is structurally identical to the 'Non-overlapping Intervals' / 'Activity Selection' problem.",
        "The greedy choice is to pick the pair that finishes earliest, as this leaves the most room for subsequent pairs.",
        "Sort the pairs based on their second element (`endᵢ`).",
        "Iterate through the sorted pairs. Keep a count of the chain length and the end time of the last pair added to the chain. If the current pair's start time is greater than the last pair's end time, you can add it to the chain.",
      ],
      followUp: [
        "What if the condition was `b <= c` instead of `b < c`?",
        "What if you could reverse a pair (e.g., treat `[5, 8]` as `[8, 5]`) but the condition `start < end` must still hold after reversal?",
      ],
      topicHints: [
        "Greedy",
        "Sorting",
        "Dynamic Programming",
        "Array",
        "Longest Increasing Subsequence",
      ],
      tags: [
        "Greedy",
        "Sorting",
        "Dynamic Programming",
        "Arrays",
        "Interval Problems",
      ],
      questionLink: {
        questionName: "Maximum Length of Pair Chain",
        url: "https://leetcode.com/problems/maximum-length-of-pair-chain/",
      },
      similarQuestions: [
        {
          questionName: "Longest Increasing Subsequence",
          url: "https://leetcode.com/problems/longest-increasing-subsequence/",
        },
        {
          questionName: "Non-overlapping Intervals",
          url: "https://leetcode.com/problems/non-overlapping-intervals/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Advanced Topic",
      solutions: [],
    },
    {
      name: "Russian Doll Envelopes",
      description:
        "You are given a 2D array of integers envelopes where envelopes[i] = [widthᵢ, heightᵢ]. One envelope can fit inside another if both its width and height are strictly smaller. Find the maximum number of envelopes you can 'Russian doll'.",
      exampleTestCase: {
        input: "envelopes = [[5,4],[6,4],[6,7],[2,3]]",
        output: "3",
        explanation:
          "The max number of envelopes is 3 ([2,3] => [5,4] => [6,7]).",
      },
      hints: [
        "This problem is a variation of the Longest Increasing Subsequence (LIS) problem, but in two dimensions.",
        "If you sort by width, you've taken care of one dimension. The problem then becomes finding the longest increasing subsequence on the heights. But there's a catch.",
        "What if two envelopes have the same width, like `[6,4]` and `[6,7]`? You can't put one inside the other. If you sort only by width, you might incorrectly include both in your LIS of heights.",
        "To solve the issue from hint 3, use a custom sort. Sort by width ascending. If widths are equal, sort by height **descending**. This ensures that for envelopes with the same width, you can't form an increasing subsequence of their heights. After this sort, the problem is purely finding the LIS of the heights, which can be solved in O(n log n).",
      ],
      followUp: [
        "How does the problem change if an envelope can be rotated? (i.e., [w, h] is the same as [h, w]).",
        "What if the condition was `width <= width₂` and `height <= height₂` (but not both equal)?",
      ],
      topicHints: [
        "Sorting",
        "Binary Search",
        "Dynamic Programming",
        "Array",
        "Longest Increasing Subsequence",
      ],
      tags: ["Sorting", "Dynamic Programming", "Arrays"],
      questionLink: {
        questionName: "Russian Doll Envelopes",
        url: "https://leetcode.com/problems/russian-doll-envelopes/",
      },
      similarQuestions: [
        {
          questionName: "Longest Increasing Subsequence",
          url: "https://leetcode.com/problems/longest-increasing-subsequence/",
        },
        {
          questionName: "Maximum Length of Pair Chain",
          url: "https://leetcode.com/problems/maximum-length-of-pair-chain/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
      solutions: [],
    },
  ],
  subcategories: [],
};
