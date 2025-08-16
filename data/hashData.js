export const hashData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Hash Maps and Hash Sets",
  description:
    "A key-value based data structure that provides average O(1) time complexity for insertion, deletion, and search operations by mapping keys to indices using a hash function.Hashing is the process of converting a given key into an index within an array. A hash function performs this conversion, and collision resolution techniques, such as **separate chaining** or **open addressing**, are used when different keys map to the same index.",
  tips: [
    "Hash maps are ideal for problems requiring **fast lookups**, **frequency counting**, or **grouping data**.",
    "A hash set is essentially a hash map where only keys are stored. It's useful for checking for the **existence of an element**.",
    "Be mindful of **collision resolution** and the **load factor** to maintain good performance.",
    "The effectiveness of a hash table depends on a good hash function that distributes keys evenly.",
    "Separate chaining uses a linked list at each array index to store colliding elements.",
    "Open addressing (e.g., linear probing) finds the next available slot in the array when a collision occurs.",
  ],
  subcategories: [
    {
      name: "Foundational",
      problems: [
        {
          name: "Two Sum",
          description:
            "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
          exampleTestCase: {
            input: "nums = [2,7,11,15], target = 9",
            output: "[0,1]",
          },
          followUp: [
            "What if there are multiple pairs that sum up to the target? How would you return all of them?",
            "Can you solve this with a time complexity better than O(n^2) and without using a hash map?",
          ],
          hints: [
            "A brute-force approach would use a nested loop to check every pair, but this is inefficient.",
            "Use a hash map to store the numbers you have seen and their indices.",
            "Iterate through the array. For each number `num`, calculate the `complement` needed (`target - num`). Check if the `complement` exists in your hash map.",
            "If the `complement` is found, you have a solution. Otherwise, add the current `num` and its index to the hash map.",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Lookup",
            "Two Pointers",
            "Hash Table",
          ],
          tags: ["Arrays", "Hash Tables"],
          questionLink: {
            questionName: "Two Sum",
            url: "https://leetcode.com/problems/two-sum/",
          },
          similarQuestions: [
            {
              questionName: "Three Sum",
              url: "https://leetcode.com/problems/3sum/",
            },
            {
              questionName: "Four Sum",
              url: "https://leetcode.com/problems/4sum/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Contains Duplicate",
          description:
            "Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.",
          exampleTestCase: {
            input: "nums = [1,2,3,1]",
            output: "true",
          },
          followUp: [
            "What if you were not allowed to use extra space? (Hint: Consider sorting the array).",
            "How would you solve this problem if the numbers were guaranteed to be within a specific small range, like 0 to 100?",
          ],
          hints: [
            "A brute-force approach would use a nested loop, but this is inefficient. A hash set can provide a much faster solution.",
            "Iterate through the array and for each element, check if it already exists in a hash set. If it does, you've found a duplicate and can return `true`.",
            "If the element is not in the set, add it. If you finish iterating without finding any duplicates, return `false`.",
          ],
          topicHints: ["Array", "Hash Set", "Set", "Hashing", "Lookup"],
          tags: ["Arrays", "Hash Tables"],
          questionLink: {
            questionName: "Contains Duplicate",
            url: "https://leetcode.com/problems/contains-duplicate/",
          },
          similarQuestions: [
            {
              questionName: "Contains Duplicate II",
              url: "https://leetcode.com/problems/contains-duplicate-ii/",
            },
            {
              questionName: "Contains Duplicate III",
              url: "https://leetcode.com/problems/contains-duplicate-iii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Ransom Note",
          description:
            "Given two strings `ransomNote` and `magazine`, return `true` if `ransomNote` can be constructed by using the letters from `magazine` and `false` otherwise. Each letter in `magazine` can only be used once.",
          exampleTestCase: {
            input: 'ransomNote = "a", magazine = "b"',
            output: "false",
          },
          followUp: [
            "What if the strings contained non-alphabetic characters or were case-sensitive?",
            "Can you solve this problem with an array of size 26 instead of a hash map? How would the complexity compare?",
          ],
          hints: [
            "A hash map is an effective way to count the frequency of characters in a string.",
            "First, count the frequency of each character in the `magazine` string and store it in a hash map.",
            "Then, iterate through the `ransomNote` string. For each character, check if it exists in your hash map and if its count is greater than zero.",
            "If a character is not found or its count is zero, return `false`. Otherwise, decrement its count in the hash map.",
          ],
          topicHints: [
            "String",
            "Hash Map",
            "Frequency Count",
            "Character Counting",
            "Hash Table",
          ],
          tags: ["Strings", "Hash Tables"],
          questionLink: {
            questionName: "Ransom Note",
            url: "https://leetcode.com/problems/ransom-note/",
          },
          similarQuestions: [
            {
              questionName: "Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
            },
            {
              questionName: "Jewels and Stones",
              url: "https://leetcode.com/problems/jewels-and-stones/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "First Unique Character in a String",
          description:
            "Given a string `s`, find the first non-repeating character in it and return its index. If it does not exist, return -1.",
          exampleTestCase: {
            input: 's = "leetcode"',
            output: "0",
          },
          followUp: [
            "How would you solve this if the string was very long and memory was a concern?",
            "Can you solve this without using a hash map, with a time complexity better than O(N^2)?",
          ],
          hints: [
            "You need to know the frequency of each character in the string to solve this.",
            "Use a hash map to store the frequency count of each character. A single pass over the string will populate this map.",
            "After populating the hash map, make a second pass through the string. For each character, check its frequency in the map. The first character you encounter with a frequency of 1 is your answer.",
            "The two-pass approach is more efficient than checking for uniqueness in a single pass.",
          ],
          topicHints: [
            "String",
            "Hash Map",
            "Frequency Count",
            "Character Counting",
            "Hash Table",
          ],
          tags: ["Strings", "Hash Tables"],
          questionLink: {
            questionName: "First Unique Character in a String",
            url: "https://leetcode.com/problems/first-unique-character-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Find All Duplicates in an Array",
              url: "https://leetcode.com/problems/find-all-duplicates-in-an-array/",
            },
            {
              questionName: "Find the Difference",
              url: "https://leetcode.com/problems/find-the-difference/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
      ],
    },
    {
      name: "Advanced Patterns",
      problems: [
        {
          name: "Longest Substring Without Repeating Characters",
          description:
            "Given a string `s`, find the length of the longest substring without repeating characters.",
          exampleTestCase: {
            input: 's = "abcabcbb"',
            output: "3",
          },
          followUp: [
            "How would you return the substring itself, not just its length?",
            "What if the character set was extremely large, like Unicode characters? How would this affect your choice of data structure?",
          ],
          hints: [
            "This problem can be solved using the 'sliding window' pattern.",
            "Use a hash set to keep track of the characters in the current window. Expand the window by moving the right pointer forward.",
            "If the character at the right pointer is already in the set, it means you have a duplicate. You need to shrink the window by moving the left pointer forward until the duplicate is removed from the set.",
            "Keep track of the maximum length of the window as you slide it.",
          ],
          topicHints: [
            "String",
            "Hash Set",
            "Sliding Window",
            "Two Pointers",
            "Dynamic Programming",
          ],
          tags: ["Strings", "Hash Tables", "Sliding Window"],
          questionLink: {
            questionName: "Longest Substring Without Repeating Characters",
            url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
          },
          similarQuestions: [
            {
              questionName: "Longest Repeating Character Replacement",
              url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
            },
            {
              questionName: "Minimum Window Substring",
              url: "https://leetcode.com/problems/minimum-window-substring/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Group Anagrams",
          description:
            "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.",
          exampleTestCase: {
            input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
            output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
          },
          followUp: [
            "What if the strings contained characters from a larger character set, like Unicode?",
            "Can you optimize the key generation process for anagrams? Instead of sorting, is there a way to count the character frequencies and use that as a key?",
          ],
          hints: [
            "Anagrams have the same characters with the same frequencies. This property can be used to group them.",
            "A hash map can be used to store groups of anagrams. The key should uniquely identify an anagram group, and the value should be a list of strings belonging to that group.",
            "A simple way to generate a unique key for an anagram is to sort the characters of the string. For example, 'eat', 'tea', and 'ate' all become 'aet' when sorted.",
            "Iterate through the input array. For each string, generate its canonical key. Add the string to the list associated with that key in your hash map.",
          ],
          topicHints: [
            "String",
            "Hash Map",
            "Grouping",
            "Sorting",
            "Anagrams",
            "Hash Table",
          ],
          tags: ["Strings", "Hash Tables"],
          questionLink: {
            questionName: "Group Anagrams",
            url: "https://leetcode.com/problems/group-anagrams/",
          },
          similarQuestions: [
            {
              questionName: "Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
            },
            {
              questionName: "Find All Anagrams in a String",
              url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Longest Consecutive Sequence",
          description:
            "Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence.",
          exampleTestCase: {
            input: "nums = [100,4,200,1,3,2]",
            output: "4",
          },
          followUp: [
            "Can you solve this in O(n) time complexity? Why is a sorting-based solution not as optimal?",
            "What if the input array contained duplicates? Would your approach still work?",
          ],
          hints: [
            "The naive approach of sorting would be O(N log N). To achieve O(N), you need a faster way to check for element existence.",
            "Store all the numbers in a hash set. This provides O(1) average time complexity for lookups.",
            "Iterate through the numbers in the original array. For each number, check if it's the start of a sequence. A number `x` is a start of a sequence if `x-1` is NOT present in the hash set.",
            "If you find a starting number, iterate forward (`x+1`, `x+2`, etc.) in the hash set to find the length of the consecutive sequence. Keep track of the maximum length found.",
          ],
          topicHints: [
            "Array",
            "Hash Set",
            "Set",
            "Greedy",
            "Lookup",
            "Consecutive Subsequence",
          ],
          tags: ["Arrays", "Hash Tables"],
          questionLink: {
            questionName: "Longest Consecutive Sequence",
            url: "https://leetcode.com/problems/longest-consecutive-sequence/",
          },
          similarQuestions: [
            {
              questionName: "Longest Substring Without Repeating Characters",
              url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
            },
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Four Sum",
          description:
            "Given an array `nums` of `n` integers, return an array of all unique quadruplets `[nums[a], nums[b], nums[c], nums[d]]` such that `a`, `b`, `c`, and `d` are distinct and `nums[a] + nums[b] + nums[c] + nums[d] == target`. You may return the answer in any order.",
          exampleTestCase: {
            input: "nums = [1,0,-1,0,-2,2], target = 0",
            output: "[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]",
          },
          followUp: [
            "Can you solve this problem if the array contained duplicates?",
            "What if you were asked for 'k-sum' instead of 'four-sum'?",
          ],
          hints: [
            "A brute-force solution with four nested loops is too slow. A better approach involves reducing it to a 'two-sum' problem.",
            "Use a hash map to store the sums of pairs. Iterate through the array with two nested loops and for each pair `(nums[i], nums[j])`, calculate the sum and store it in a hash map with a list of their indices.",
            "Then, iterate again with two nested loops for the remaining two numbers `(nums[k], nums[l])`. Calculate the required complement `(target - sum)`. Look for this complement in your hash map.",
            "You must be careful to handle duplicate quadruplets and ensure that the indices of the four numbers are all distinct.",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Sorting",
            "Two Pointers",
            "Searching",
          ],
          tags: ["Arrays", "Hash Tables", "Sorting", "Two Pointers"],
          questionLink: {
            questionName: "Four Sum",
            url: "https://leetcode.com/problems/4sum/",
          },
          similarQuestions: [
            {
              questionName: "Two Sum",
              url: "https://leetcode.com/problems/two-sum/",
            },
            {
              questionName: "Three Sum",
              url: "https://leetcode.com/problems/3sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Find All Anagrams in a String",
          description:
            "Given two strings `s` and `p`, return an array of all the start indices of `p`'s anagrams in `s`. You may return the answer in any order.",
          exampleTestCase: {
            input: 's = "cbaebabacd", p = "abc"',
            output: "[0,6]",
          },
          followUp: [
            "How would you solve this if the strings contained characters from a larger character set, like Unicode?",
            "How does the sliding window approach compare to a solution where you sort all substrings of `s`?",
          ],
          hints: [
            "This problem can be solved with a 'sliding window' approach and frequency counting.",
            "First, count the frequencies of all characters in string `p` and the first window of `s` (of size `p.length`).",
            "Use two pointers, `left` and `right`, to define a window. As you slide the window to the right (increment `right`), update the frequency counts. When the character at `right` moves in, its count increases. When the character at `left` slides out, its count decreases.",
            "After each window shift, check if the frequency counts of the current window match those of `p`. If they match, you've found an anagram.",
          ],
          topicHints: [
            "String",
            "Hash Map",
            "Sliding Window",
            "Two Pointers",
            "Frequency Count",
            "Anagrams",
          ],
          tags: ["Strings", "Hash Tables", "Sliding Window"],
          questionLink: {
            questionName: "Find All Anagrams in a String",
            url: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
          },
          similarQuestions: [
            {
              questionName: "Valid Anagram",
              url: "https://leetcode.com/problems/valid-anagram/",
            },
            {
              questionName: "Minimum Window Substring",
              url: "https://leetcode.com/problems/minimum-window-substring/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Count Subarrays With Sum K",
          description:
            "Given an array of integers `nums` and an integer `k`, return the total number of continuous subarrays whose sum equals `k`.",
          exampleTestCase: {
            input: "nums = [1,1,1], k = 2",
            output: "2",
          },
          followUp: [
            "What if the array contained negative numbers? Does your approach still work?",
            "Can you solve this with a constant space complexity if all numbers were positive?",
          ],
          hints: [
            "The brute-force solution with nested loops is O(n^2), which is too slow for large inputs.",
            "Think about prefix sums. The sum of a subarray `nums[i...j]` can be calculated as `prefix_sum[j] - prefix_sum[i-1]`.",
            "You are looking for subarrays where `sum(nums[i...j]) == k`, which means `prefix_sum[j] - prefix_sum[i-1] == k`.",
            "This can be rewritten as `prefix_sum[j] - k == prefix_sum[i-1]`. Use a hash map to store the frequency of all `prefix_sum` values encountered so far. As you iterate and calculate the current prefix sum `s`, check if `s - k` exists in your hash map to find potential subarrays.",
          ],
          topicHints: [
            "Array",
            "Hash Map",
            "Prefix Sum",
            "Subarray",
            "Cumulative Sum",
          ],
          tags: ["Arrays", "Hash Tables", "Prefix Sum"],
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
              questionName: "Continuous Subarray Sum",
              url: "https://leetcode.com/problems/continuous-subarray-sum/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Find the Town Judge",
          description:
            "In a town, there is a person known as the town judge. The judge trusts nobody and is trusted by everybody else. All other people trust the judge. Given the number of people `n` and a list of trust relationships `trust`, return the label of the town judge if the town judge exists and can be identified, otherwise, return -1.",
          exampleTestCase: {
            input: "n = 3, trust = [[1,3],[2,3]]",
            output: "3",
          },
          followUp: [
            "How would you handle a scenario where there is no judge, or multiple people satisfy the conditions?",
            "Can you solve this problem with a graph representation and graph traversal algorithms?",
          ],
          hints: [
            "The conditions for being the town judge can be broken down into two parts: 1) The judge trusts nobody, meaning their out-degree is 0. 2) The judge is trusted by everybody else, meaning their in-degree is n-1.",
            "You can use two hash maps (or arrays) to store the in-degree and out-degree of each person.",
            "Iterate through the `trust` array once. For each trust relationship `[a, b]`, increment the in-degree of `b` and the out-degree of `a`.",
            "After processing all relationships, iterate from 1 to `n`. The person `i` who has an out-degree of 0 and an in-degree of `n-1` is the judge. If no such person exists, return -1.",
          ],
          topicHints: [
            "Graph",
            "Hash Map",
            "In-degree",
            "Out-degree",
            "Frequency Count",
            "Graph Theory",
          ],
          tags: ["Graphs", "Arrays", "Hash Tables"],
          questionLink: {
            questionName: "Find the Town Judge",
            url: "https://leetcode.com/problems/find-the-town-judge/",
          },
          similarQuestions: [
            {
              questionName: "Course Schedule",
              url: "https://leetcode.com/problems/course-schedule/",
            },
            {
              questionName: "Is Graph Bipartite?",
              url: "https://leetcode.com/problems/is-graph-bipartite/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Design & Implementation",
      problems: [
        {
          name: "Design a Hash Map with Separate Chaining",
          description:
            "Design and implement a hash map without using any built-in library hash map or hash set functions. Your hash map should support the `put`, `get`, and `remove` operations and use separate chaining to handle collisions.",
          exampleTestCase: {
            input:
              "MyHashMap hashMap = new MyHashMap(); hashMap.put(1, 1); hashMap.put(2, 2); hashMap.get(1); hashMap.get(3); hashMap.put(2, 1); hashMap.get(2); hashMap.remove(2); hashMap.get(2);",
            output: "null, null, 1, -1, null, 1, null, -1",
          },
          followUp: [
            "Discuss the trade-offs of this approach versus open addressing.",
            "How would you handle dynamic resizing of the hash map to maintain a good load factor?",
            "Can you implement a custom hash function for different data types (e.g., strings)?",
          ],
          hints: [
            "The core of a hash map is an array. The hash function maps a key to an index in this array.",
            "For collision resolution, separate chaining is a good and simple choice. Use a linked list at each index of the array to store key-value pairs that hash to the same index.",
            "The `put(key, value)` operation involves hashing the key, finding the correct index, and then traversing the linked list to update or add the key-value pair.",
            "The `get(key)` and `remove(key)` operations follow a similar pattern: hash the key, find the index, and then perform a search in the linked list at that index.",
          ],
          topicHints: [
            "Data Structure Design",
            "Hash Map",
            "Hash Function",
            "Collision Resolution",
            "Separate Chaining",
            "Arrays",
            "Linked Lists",
          ],
          tags: ["Design", "Implementation", "Hash Tables"],
          questionLink: {
            questionName: "Design HashMap",
            url: "https://leetcode.com/problems/design-hashmap/",
          },
          similarQuestions: [
            {
              questionName: "Design a Hash Set",
              url: "https://leetcode.com/problems/design-hashset/",
            },
            {
              questionName: "Design a Linked List",
              url: "https://leetcode.com/problems/design-linked-list/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Design a Hash Map with Open Addressing",
          description:
            "Design and implement a hash map without using any built-in library hash map or hash set functions. Your hash map should support the `put`, `get`, and `remove` operations and use open addressing (e.g., linear probing or quadratic probing) to handle collisions.",
          exampleTestCase: {
            input:
              "MyHashMap hashMap = new MyHashMap(); hashMap.put(1, 1); hashMap.put(2, 2); hashMap.get(1); hashMap.get(3); hashMap.put(2, 1); hashMap.get(2); hashMap.remove(2); hashMap.get(2);",
            output: "null, null, 1, -1, null, 1, null, -1",
          },
          followUp: [
            "How do you handle 'lazy deletion' for the remove operation in an open-addressed hash map?",
            "What is 'primary clustering' and how does it affect the performance of linear probing?",
            "When would open addressing be a better choice than separate chaining?",
          ],
          hints: [
            "Open addressing stores all elements directly in the array. When a collision occurs, you probe for the next available slot.",
            "For linear probing, if a key hashes to index `i` and that index is occupied, you check `i+1`, `i+2`, and so on (modulo array size) until you find an empty slot.",
            "For `get(key)`, you follow the same probing sequence. If you find the key, return its value. If you hit an empty slot before finding the key, it means the key is not in the map.",
            "The `remove(key)` operation is tricky. You cannot simply set the slot to empty, as this would break the search path for other elements that probed past this spot. A common solution is 'lazy deletion' by marking the slot as 'deleted' rather than 'empty'.",
          ],
          topicHints: [
            "Data Structure Design",
            "Hash Map",
            "Hash Function",
            "Collision Resolution",
            "Open Addressing",
            "Linear Probing",
            "Quadratic Probing",
            "Lazy Deletion",
          ],
          tags: ["Design", "Implementation", "Hash Tables"],
          questionLink: {
            questionName: "Design HashMap with Open Addressing",
            url: "https://www.geeksforgeeks.org/hashing-in-cpp/",
          },
          similarQuestions: [
            {
              questionName: "Design a Hash Map with Separate Chaining",
              url: "https://leetcode.com/problems/design-hashmap/",
            },
            {
              questionName: "Design a Hash Set",
              url: "https://leetcode.com/problems/design-hashset/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Design a Hash Set",
          description:
            "Design and implement a hash set without using any built-in library hash set functions. Your hash set should support the `add`, `contains`, and `remove` operations.",
          exampleTestCase: {
            input:
              "MyHashSet hashSet = new MyHashSet(); hashSet.add(1); hashSet.add(2); hashSet.contains(1); hashSet.contains(3); hashSet.add(2); hashSet.contains(2); hashSet.remove(2); hashSet.contains(2);",
            output: "null, null, true, false, null, true, null, false",
          },
          followUp: [
            "How does the implementation of a hash set differ from a hash map?",
            "How would you choose the size of your underlying array? What are the implications of a load factor that is too high or too low?",
          ],
          hints: [
            "A hash set is essentially a hash map where you only store the keys. The values are not necessary.",
            "The underlying data structure can be an array, and you can use separate chaining for collision resolution. Each element of the array can be a linked list or dynamic array to hold the values that hash to the same index.",
            "The `add(value)` operation involves hashing the value to get an index and then adding the value to the list at that index.",
            "The `contains(value)` and `remove(value)` operations follow the same pattern: hash the value, go to the corresponding index, and search for the value in the list at that index.",
          ],
          topicHints: [
            "Data Structure Design",
            "Hash Set",
            "Hash Function",
            "Collision Resolution",
            "Separate Chaining",
            "Arrays",
            "Linked Lists",
          ],
          tags: ["Design", "Implementation", "Hash Tables"],
          questionLink: {
            questionName: "Design HashSet",
            url: "https://leetcode.com/problems/design-hashset/",
          },
          similarQuestions: [
            {
              questionName: "Design a Hash Map",
              url: "https://leetcode.com/problems/design-hashmap/",
            },
            {
              questionName: "Design a Tic-Tac-Toe",
              url: "https://leetcode.com/problems/design-tic-tac-toe/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
      ],
    },
  ],
  problems: [],
};
