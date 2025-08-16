export const intervalData = {
  section: "dsa",
  supercategory: "Algorithmic Paradigms",
  category: "Interval Problems",
  description: "Problems involving ranges or intervals.",
  tips: [
    "Sorting intervals by their start or end points is almost always the first step.",
    "Master merging overlapping intervals.",
  ],
  problems: [
    {
      name: "Merge Intervals",
      description:
        "Given a collection of intervals, merge all overlapping ones.",
      exampleTestCase: {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
      },
      hints: [
        "To handle intervals in a predictable order, what's the first step? Sorting them usually helps. How should you sort them? By their start times.",
        "After sorting, you can process them sequentially. You'll need a new list for your merged results and should start by adding the very first interval to it.",
        "For each subsequent interval, compare its start time to the end time of the last interval in your merged list.",
        "If the current interval's start is less than or equal to the last merged interval's end, they overlap. Merge them by updating the last merged interval's end to be the maximum of its current end and the current interval's end. If they don't overlap, simply add the current interval to the merged list.",
      ],
      followUp: [
        "What is the time and space complexity of this approach?",
        "Can you solve it by modifying the input array in-place to save space? (This is harder and may depend on the language).",
        "How would you handle a stream of incoming intervals where you must merge them as they arrive?",
      ],
      topicHints: ["Sorting", "Greedy", "Array Traversal", "Merging"],
      tags: ["Arrays", "Sorting", "Interval Problems"],
      questionLink: {
        questionName: "Merge Intervals",
        url: "https://leetcode.com/problems/merge-intervals/",
      },
      similarQuestions: [
        {
          questionName: "Insert Interval",
          url: "https://leetcode.com/problems/insert-interval/",
        },
        {
          questionName: "Non-overlapping Intervals",
          url: "https://leetcode.com/problems/non-overlapping-intervals/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
    },
    {
      name: "Insert Interval",
      description:
        "Insert a new interval into a sorted list of non-overlapping intervals, merging if necessary.",
      exampleTestCase: {
        input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        output: "[[1,5],[6,9]]",
      },
      hints: [
        "Since the original list is sorted, you can iterate through it and build a new result list in a single pass.",
        "As you iterate, you'll find intervals that come entirely before the newInterval (their end is less than newInterval's start). These can be added directly to your result.",
        "Then, you'll find intervals that overlap with newInterval. Don't add these to the result yet. Instead, merge them into newInterval by updating its start and end to encompass all overlapping intervals.",
        "Once you've passed all the overlapping intervals, add the now-merged newInterval to your result. Finally, add all remaining intervals from the original list, which come entirely after the newInterval.",
      ],
      followUp: [
        "How would your approach change if the initial list of intervals was not sorted?",
        "What if the new interval could overlap with multiple existing intervals? Does your logic handle this?",
        "Can you use binary search to find the insertion/merge point? What would be the overall time complexity then?",
      ],
      topicHints: ["Array Traversal", "Merging", "Linear Search"],
      tags: ["Arrays", "Interval Problems"],
      questionLink: {
        questionName: "Insert Interval",
        url: "https://leetcode.com/problems/insert-interval/",
      },
      similarQuestions: [
        {
          questionName: "Merge Intervals",
          url: "https://leetcode.com/problems/merge-intervals/",
        },
        {
          questionName: "My Calendar I",
          url: "https://leetcode.com/problems/my-calendar-i/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
    },
    {
      name: "Interval List Intersections",
      description:
        "Find the intersection of two sorted lists of disjoint intervals.",
      exampleTestCase: {
        input:
          "firstList = [[0,2],[5,10],[13,23],[24,25]], secondList = [[1,5],[8,12],[15,24],[25,26]]",
        output: "[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
      },
      hints: [
        "With two sorted lists, a two-pointer approach is highly efficient. Use pointer `i` for `firstList` and `j` for `secondList`.",
        "For the pair of intervals `firstList[i]` and `secondList[j]`, calculate their potential intersection. The start of the intersection is `max(start1, start2)` and the end is `min(end1, end2)`.",
        "An intersection is only valid if its `start <= end`. If it's valid, add this new intersection interval to your results.",
        "After checking a pair, you must advance one of the pointers. Which one? The interval that finishes earlier cannot possibly intersect with any future intervals in the other list. So, if `firstList[i]` ends before `secondList[j]`, you should increment `i`. Otherwise, increment `j`.",
      ],
      followUp: [
        "Can you extend this solution to find the intersection of k sorted interval lists?",
        "How does the logic change if the intervals within each list are not guaranteed to be disjoint?",
      ],
      topicHints: ["Two Pointers", "Pointer Manipulation"],
      tags: ["Arrays", "Interval Problems"],
      questionLink: {
        questionName: "Interval List Intersections",
        url: "https://leetcode.com/problems/interval-list-intersections/",
      },
      similarQuestions: [
        {
          questionName: "Merge Intervals",
          url: "https://leetcode.com/problems/merge-intervals/",
        },
        {
          questionName: "Merge Sorted Array",
          url: "https://leetcode.com/problems/merge-sorted-array/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
    },
    {
      name: "Meeting Rooms",
      description:
        "Determine if a person could attend all meetings without any overlaps.",
      exampleTestCase: {
        input: "intervals = [[0,30],[5,10],[15,20]]",
        output: "false",
      },
      hints: [
        "Imagine you are trying to attend these meetings. What's the most logical order to consider them in? Sorting by their start time is the natural choice.",
        "Once the meetings are sorted, you just need to check each meeting against the one immediately preceding it.",
        "Iterate from the second meeting (`i=1`). If the `start` time of the current meeting is less than the `end` time of the previous meeting (`i-1`), you have a conflict. You can't attend both, so you can immediately return `false`.",
        "If you finish the loop without finding any such conflicts, it means all meetings are sequential and can be attended. Return `true`.",
      ],
      followUp: [
        "If you can't attend all meetings, what is the maximum number of meetings you can attend? (This is the 'Activity Selection Problem').",
        "What is the minimum number of meeting cancellations required to make the schedule valid?",
      ],
      topicHints: ["Sorting", "Greedy", "Array Traversal"],
      tags: ["Arrays", "Sorting", "Interval Problems"],
      questionLink: {
        questionName: "Meeting Rooms",
        url: "https://leetcode.com/problems/meeting-rooms/",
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
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
    },
    {
      name: "Meeting Rooms II",
      description:
        "Find the minimum number of conference rooms required for a set of meetings.",
      exampleTestCase: {
        input: "intervals = [[0,30],[5,10],[15,20]]",
        output: "2",
      },
      hints: [
        "This is a scheduling problem. Sorting the meetings by their start times is a great first step to process them chronologically.",
        "As you process each meeting, you need to know if a room is available. An available room is one where a previous meeting has already ended. How can you efficiently track the end times of meetings currently in progress?",
        "A min-heap (or priority queue) is perfect for this. The heap will store the end times of all meetings currently occupying a room. The smallest value at the top of the heap represents the meeting that will finish earliest.",
        "For each new meeting, look at the top of the heap. If the new meeting's start time is greater than or equal to the earliest end time in the heap, it means a room has freed up. You can `pop` from the heap. Then, `push` the new meeting's end time onto the heap (as it now occupies a room). The answer is the maximum size the heap ever reached.",
      ],
      followUp: [
        "Can you solve this without a min-heap? (Hint: Separate the start and end times into two arrays, sort both, and use a two-pointer approach). What are the trade-offs?",
        "How would you modify the algorithm to return the actual schedule of which meetings go into which room?",
      ],
      topicHints: [
        "Sorting",
        "Min-Heap",
        "Priority Queue",
        "Greedy",
        "Sweep Line",
      ],
      tags: ["Arrays", "Sorting", "Heaps", "Greedy", "Interval Problems"],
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
          questionName: "Minimum Number of Arrows to Burst Balloons",
          url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
    },
    {
      name: "Non-overlapping Intervals",
      description:
        "Find the minimum number of intervals to remove to make the rest non-overlapping.",
      exampleTestCase: {
        input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        output: "1 (Remove [1,3])",
      },
      hints: [
        "The problem asks for the minimum to remove. This is the inverse of finding the maximum you can keep. The final answer will be `total_intervals - max_non_overlapping`.",
        "To maximize the number of intervals you keep, use a greedy approach. What's the best greedy choice? Picking the interval that starts earliest, or the one that finishes earliest?",
        "Consider sorting by finish times. If you always pick the interval that finishes earliest, you free up the timeline as quickly as possible, maximizing the room for other intervals. This is the optimal strategy.",
        "Sort all intervals by their end times. Iterate through them, keeping track of the end time of the last interval you selected. If the current interval's start time is greater than or equal to the last selected end time, it doesn't overlap, so you can select it and update your 'last end time.' Count how many you select.",
      ],
      followUp: [
        "Why is the greedy choice of sorting by end times optimal, while sorting by start times is not? Provide a counterexample for sorting by start time.",
        "How would the problem change if you were asked to remove the minimum total duration of intervals?",
      ],
      topicHints: ["Greedy", "Sorting"],
      tags: [
        "Arrays",
        "Sorting",
        "Greedy",
        "Dynamic Programming",
        "Interval Problems",
      ],
      questionLink: {
        questionName: "Non-overlapping Intervals",
        url: "https://leetcode.com/problems/non-overlapping-intervals/",
      },
      similarQuestions: [
        {
          questionName: "Minimum Number of Arrows to Burst Balloons",
          url: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/",
        },
        {
          questionName: "Merge Intervals",
          url: "https://leetcode.com/problems/merge-intervals/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Common Pattern",
    },
    {
      name: "Remove Covered Intervals",
      description:
        "Remove all intervals that are covered by another interval in the list.",
      exampleTestCase: {
        input: "intervals = [[1,4],[3,6],[2,8]]",
        output: "2 ([3,6] is covered by [2,8])",
      },
      hints: [
        "To determine if one interval covers another, you need a consistent way to compare them. Sorting is the answer.",
        "How should you sort? Sorting by the start time is a good idea. But what if start times are the same (e.g., `[3, 8]` and `[3, 6]`)? The larger interval `[3, 8]` should come first so it can be identified as the 'coverer' for `[3, 6]`.",
        "The optimal sorting strategy is: sort by start time ascending. If start times are equal, sort by end time descending.",
        "After sorting, iterate through the intervals. Keep track of the maximum end point seen so far (`max_end`). For each interval, if its end point is less than or equal to `max_end`, it's covered. Otherwise, it's a new, non-covered interval, so update `max_end`.",
      ],
      followUp: [
        "What if you need to count intervals that are strictly covered (i.e., c < a and b < d)? How does the logic change?",
        "Could this problem be solved without a custom sort, perhaps using a different data structure or approach? What are the trade-offs?",
      ],
      topicHints: ["Sorting", "Greedy", "Array Traversal"],
      tags: ["Arrays", "Sorting", "Interval Problems"],
      questionLink: {
        questionName: "Remove Covered Intervals",
        url: "https://leetcode.com/problems/remove-covered-intervals/",
      },
      similarQuestions: [
        {
          questionName: "Non-overlapping Intervals",
          url: "https://leetcode.com/problems/non-overlapping-intervals/",
        },
        {
          questionName: "Maximum Envelopes",
          url: "https://leetcode.com/problems/russian-doll-envelopes/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Core Concept",
    },
    {
      name: "My Calendar I",
      description:
        "Implement a MyCalendar class to book events without double bookings.",
      exampleTestCase: {
        input:
          "['MyCalendar', 'book', 'book', 'book'], [[], [10, 20], [15, 25], [20, 30]]",
        output: "[null, true, false, true]",
      },
      hints: [
        "You need to implement a `book` method. Each time `book(start, end)` is called, you must check if this new event conflicts with any already booked event.",
        "A simple way is to store the booked events in a list. For a new booking, iterate through the entire list. For each existing event `[s, e]`, check for an overlap. An overlap occurs if `new_start < e` AND `s < new_end`.",
        "If you find any overlap during the iteration, you must reject the booking and return `false`. If you iterate through the entire list and find no overlaps, the booking is valid. Add the new event to your list and return `true`.",
        "This simple list approach has a time complexity of O(N) for each booking. For better performance, a data structure like a Balanced Binary Search Tree can maintain sorted order and find overlaps in O(log N) time.",
      ],
      followUp: [
        "How can you optimize the book method for a large number of events? Compare the time complexity of using a simple list vs. a balanced binary search tree.",
        "How would you implement My Calendar II, where a triple booking is disallowed, but double bookings are okay?",
        "What are the memory implications of storing all intervals? Is there a way to optimize memory if the calendar spans a very long time but has sparse bookings?",
      ],
      topicHints: [
        "Binary Search",
        "Binary Search Tree",
        "Sorting",
        "Brute Force",
      ],
      tags: [
        "Design",
        "Searching",
        "Sorting",
        "Interval Problems",
        "Implementation",
      ],
      questionLink: {
        questionName: "My Calendar I",
        url: "https://leetcode.com/problems/my-calendar-i/",
      },
      similarQuestions: [
        {
          questionName: "My Calendar II",
          url: "https://leetcode.com/problems/my-calendar-ii/",
        },
        {
          questionName: "My Calendar III",
          url: "https://leetcode.com/problems/my-calendar-iii/",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Advanced Topic",
    },
  ],
  subcategories: [],
};
