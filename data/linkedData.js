export const linkedData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Linked List",
  description:
    "Linear data structures where elements are linked using pointers.",
  tips: [
    "Use a dummy head node to simplify edge cases (e.g., operations on the head).",
    "The fast and slow pointer technique is crucial for cycle detection and finding the middle element.",
  ],
    "problems": [],
    "subcategories": [
      {
        "name": "Core Operations & Traversal",
        "problems": [
          {
            "name": "Reverse a Singly Linked List",
            "description": "Given the head of a singly linked list, write a function to reverse the list and return the new head. This should be done in-place.",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 3 -> 4 -> 5 -> NULL",
              "output": "5 -> 4 -> 3 -> 2 -> 1 -> NULL"
            },
            "hints": [
              "You'll need to iterate through the list, changing the `next` pointers of each node.",
              "Think about what pointers you need to keep track of. You can't just change `current.next` without losing the rest of the list.",
              "Try using three pointers: `previous`, `current`, and `next_node`. Initialize `previous` to `null`. In each step, save `current.next`, point `current.next` to `previous`, and then move all three pointers one step forward."
            ],
            "followUp": [
              "Can you reverse the list recursively? What are the space complexity implications of the recursive approach compared to the iterative one?",
              "How would you reverse only a portion of the linked list, from position `m` to `n`?"
            ],
            "topicHints": ["Pointers", "Pointer Manipulation", "Iteration", "Recursion", "Reversal"],
            "tags": ["Linked Lists", "Recursion"],
            "questionLink": {
              "questionName": "Reverse Linked List",
              "url": "https://leetcode.com/problems/reverse-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Reverse Linked List II",
                "url": "https://leetcode.com/problems/reverse-linked-list-ii/"
              },
              {
                "questionName": "Reverse Nodes in k-Group",
                "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Reverse a Doubly Linked List",
            "description": "Given a doubly linked list, write a function to reverse it. Each node's `next` and `prev` pointers must be correctly updated.",
            "exampleTestCase": {
              "input": "head = 1 <-> 2 <-> 3 <-> 4",
              "output": "4 <-> 3 <-> 2 <-> 1"
            },
            "hints": [
              "The logic is very similar to reversing a singly linked list. You'll iterate through the list and swap pointers.",
              "For each node, you need to swap its `next` and `prev` pointers.",
              "A temporary variable is needed to hold one of the pointers while you perform the swap. For a node `current`, you can do: `temp = current.next`, `current.next = current.prev`, `current.prev = temp`.",
              "Keep track of the `previous` node so you can advance your main pointer. The new head of the list will be the last node you process."
            ],
            "followUp": [
              "How does the logic differ from reversing a singly linked list? What additional pointer needs to be tracked or swapped at each step?",
              "What happens if the input list is empty or has only one node?"
            ],
            "topicHints": ["Pointers", "Pointer Manipulation"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Reverse a Doubly Linked List",
              "url": "https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1"
            },
            "similarQuestions": [
              {
                "questionName": "Reverse a Singly Linked List",
                "url": "https://leetcode.com/problems/reverse-linked-list/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Core Concept"
          },
          {
            "name": "Merge Two Sorted Lists",
            "description": "Merge two sorted linked lists into a single, new sorted linked list. The new list should be made by splicing together the nodes of the first two lists.",
            "exampleTestCase": {
              "input": "list1 = 1 -> 2 -> 4, list2 = 1 -> 3 -> 4",
              "output": "1 -> 1 -> 2 -> 3 -> 4 -> 4"
            },
            "hints": [
              "You can solve this iteratively or recursively. Let's consider the iterative approach first.",
              "Create a `dummy` node to act as a placeholder for the head of the merged list. This simplifies edge cases like an empty result list.",
              "Maintain a `current` pointer, starting at the `dummy` node. In each step, compare the values of the nodes from `list1` and `list2` and append the smaller one to `current.next`. Don't forget to advance the pointer of the list you took the node from.",
              "After the loop finishes, one of the lists might still have remaining nodes. You'll need to append the rest of that list to the end of your merged list."
            ],
            "followUp": [
              "How would you solve this problem if you needed to merge `k` sorted linked lists? What would be the time complexity of that solution?",
              "Can you implement the solution recursively? Which approach (iterative or recursive) is better in terms of space complexity?"
            ],
            "topicHints": ["Pointers", "Dummy Nodes", "Recursion", "Merging", "Merge Step"],
            "tags": ["Linked Lists", "Sorting", "Recursion", "Divide and Conquer"],
            "questionLink": {
              "questionName": "Merge Two Sorted Lists",
              "url": "https://leetcode.com/problems/merge-two-sorted-lists/"
            },
            "similarQuestions": [
              {
                "questionName": "Merge k Sorted Lists",
                "url": "https://leetcode.com/problems/merge-k-sorted-lists/"
              },
              {
                "questionName": "Sort List",
                "url": "https://leetcode.com/problems/sort-list/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Remove Nth Node From End of List",
            "description": "Given the head of a linked list, remove the n-th node from the end of the list and return its head.",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 3 -> 4 -> 5, n = 2",
              "output": "1 -> 2 -> 3 -> 5"
            },
            "hints": [
              "A two-pass approach is simple: first, find the length of the list (L). Then, traverse `L - n` nodes from the beginning to find the node just before the one to be deleted. But can you do it in one pass?",
              "To solve it in one pass, use two pointers, let's call them `first` and `second`.",
              "First, advance the `first` pointer `n` steps into the list.",
              "Now, start the `second` pointer at the head. Move both `first` and `second` pointers one step at a time until `first` reaches the end of the list. At this point, `second` will be pointing to the node right before the one you need to delete.",
              "Using a `dummy` node before the head can help handle the edge case where you need to remove the head of the list itself."
            ],
            "followUp": [
              "What are the edge cases you need to consider? (e.g., `n` is equal to the length of the list, list has only one node).",
              "How does using a `dummy` node simplify the code for this problem?"
            ],
            "topicHints": ["Two Pointers", "Dummy Nodes", "Single Pass", "Edge Cases"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Remove Nth Node From End of List",
              "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Delete the Middle Node of a Linked List",
                "url": "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Delete Node in a Linked List",
            "description": "Write a function to delete a node in a singly linked list, given only access to that specific node to be deleted. It is guaranteed that the node to be deleted is not the tail node.",
            "exampleTestCase": {
              "input": "head = 4 -> 5 -> 1 -> 9, node = 5 (the node with value 5)",
              "output": "The list becomes 4 -> 1 -> 9"
            },
            "hints": [
              "You don't have access to the `head` of the list, so you can't traverse from the beginning to find the previous node.",
              "Since you can't truly \"delete\" the given node without its predecessor, you have to find a way to make it seem like it's gone.",
              "The trick is to copy the data from the *next* node into the *current* node.",
              "After copying the data, bypass the next node by pointing the current node's `next` pointer to the next node's `next`. This effectively removes the next node, achieving the goal."
            ],
            "followUp": [
              "What is the main limitation of this approach? What happens if the node to be deleted is the tail node of the list?",
              "What are the consequences of this approach in a multi-threaded environment or if other parts of the code hold a pointer to the *original* next node (which you just orphaned)?"
            ],
            "topicHints": ["Pointer Manipulation", "In-place Modification"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Delete Node in a Linked List",
              "url": "https://leetcode.com/problems/delete-node-in-a-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Remove Linked List Elements",
                "url": "https://leetcode.com/problems/remove-linked-list-elements/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Core Concept"
          },
          {
            "name": "Remove Duplicates from Sorted List",
            "description": "Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.",
            "exampleTestCase": {
              "input": "head = 1 -> 1 -> 2 -> 3 -> 3",
              "output": "1 -> 2 -> 3"
            },
            "hints": [
              "Since the list is sorted, all duplicate nodes will be adjacent to each other.",
              "You can solve this by iterating through the list with a single pointer, let's call it `current`.",
              "At each node, look ahead to `current.next`. If `current.next` exists and has the same value as `current`, you need to remove the duplicate.",
              "To remove the duplicate, you can set `current.next = current.next.next`. If the values are different, you can simply move to the next node by setting `current = current.next`."
            ],
            "followUp": [
              "How would you modify your solution to remove all nodes that have duplicate numbers, leaving only distinct numbers from the original list? (e.g., `1 -> 2 -> 3 -> 3 -> 4 -> 4 -> 5` would become `1 -> 2 -> 5`). This is LeetCode #82.",
              "What is the time and space complexity of your solution? Is it optimal?"
            ],
            "topicHints": ["Pointers", "Iteration"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Remove Duplicates from Sorted List",
              "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Remove Duplicates from Sorted List II (Follow-up)",
                "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Intersection of Two Linked Lists",
            "description": "Given the heads of two singly linked lists, `headA` and `headB`, return the node at which the two lists intersect. If the two linked lists have no intersection at all, return `null`.",
            "exampleTestCase": {
              "input": "listA = 4 -> 1 -> 8 -> 4 -> 5, listB = 5 -> 6 -> 1 -> 8 -> 4 -> 5 (intersect at node with value 8)",
              "output": "The node with value 8."
            },
            "hints": [
              "A hash set can solve this by storing all nodes from list A and then checking if any node from list B is in the set. This uses O(m) space.",
              "A two-pass approach could work: find the lengths of both lists. Advance the pointer of the longer list by the difference in lengths. Then, traverse both lists together until the pointers meet.",
              "There is a more elegant O(1) space, one-pass solution. Use two pointers, `pA` and `pB`, starting at `headA` and `headB`.",
              "When `pA` reaches the end of list A, redirect it to `headB`. Similarly, when `pB` reaches the end of list B, redirect it to `headA`. If the lists intersect, the pointers are guaranteed to meet at the intersection node. If they don't, they will both become `null` at the same time."
            ],
            "followUp": [
              "Why does the two-pointer redirection trick work? Prove that `pA` and `pB` will travel the same distance by the time they meet.",
              "What is the time and space complexity of all three approaches (hash set, length difference, pointer redirection)?"
            ],
            "topicHints": ["Two Pointers", "Hash Set", "Length Difference", "Pointers"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Intersection of Two Linked Lists",
              "url": "https://leetcode.com/problems/intersection-of-two-linked-lists/"
            },
            "similarQuestions": [
              {
                "questionName": "Linked List Cycle II",
                "url": "https://leetcode.com/problems/linked-list-cycle-ii/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Common Pattern"
          }
        ]
      },
      {
        "name": "Structural Reordering & Partitioning",
        "problems": [
          {
            "name": "Partition List",
            "description": "Given the head of a linked list and a value `x`, partition it such that all nodes less than `x` come before nodes greater than or equal to `x`. You should preserve the original relative order of the nodes in each of the two partitions.",
            "exampleTestCase": {
              "input": "head = 1 -> 4 -> 3 -> 2 -> 5 -> 2, x = 3",
              "output": "1 -> 2 -> 2 -> 4 -> 3 -> 5"
            },
            "hints": [
              "The requirement to preserve the original relative order is key. This suggests that you shouldn't just swap nodes randomly.",
              "A clean way to solve this is to build two separate linked lists: one for nodes with values less than `x` and one for nodes with values greater than or equal to `x`.",
              "Create two dummy nodes, `less_head` and `greater_head`, to serve as the starting points for these two new lists. Also, maintain tail pointers for each list (`less_tail`, `greater_tail`).",
              "Iterate through the original list. For each node, append it to the end of either the \"less\" list or the \"greater\" list.",
              "After iterating through the whole list, connect the tail of the \"less\" list to the head of the \"greater\" list (i.e., `less_tail.next = greater_head.next`). Remember to terminate the \"greater\" list by setting its tail's `next` to `null`."
            ],
            "followUp": [
              "Can you solve this in-place without creating any new nodes (other than perhaps two dummy nodes for the heads of the partitions)?",
              "What happens if all nodes are less than `x`, or all nodes are greater than or equal to `x`? Does your solution handle these cases correctly?"
            ],
            "topicHints": ["Two Pointers", "Dummy Nodes", "Pointer Manipulation", "Partitioning"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Partition List",
              "url": "https://leetcode.com/problems/partition-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Sort List",
                "url": "https://leetcode.com/problems/sort-list/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Odd Even Linked List",
            "description": "Given the head of a singly linked list, group all the nodes with odd indices together followed by the nodes with even indices, and return the reordered list. The first node is considered odd, the second node even, and so on.",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 3 -> 4 -> 5",
              "output": "1 -> 3 -> 5 -> 2 -> 4"
            },
            "hints": [
              "This problem is similar to Partition List. You need to create two \"sublists\" (one for odd-indexed nodes, one for even) and then link them together.",
              "You can solve this in-place. You'll need a pointer for the tail of the odd list (`odd`) and a pointer for the tail of the even list (`even`).",
              "Also, keep a reference to the head of the even list (`even_head`) so you can link the odd list to it at the end.",
              "Iterate through the list, connecting `odd.next` to `even.next` (the next odd node) and `even.next` to its subsequent node (the next even node).",
              "After the loop, connect the tail of the odd list to the head of the even list (`odd.next = even_head`)."
            ],
            "followUp": [
              "Can you solve the problem in O(1) extra space complexity and O(n) time complexity?",
              "How would the problem change if it were about odd and even *values* instead of indices?"
            ],
            "topicHints": ["Pointers", "In-place Modification", "Pointer Manipulation"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Odd Even Linked List",
              "url": "https://leetcode.com/problems/odd-even-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Partition List",
                "url": "https://leetcode.com/problems/partition-list/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Reorder List",
            "description": "Reorder a singly linked list from `L₀ -> L₁ -> … -> Lₙ₋₁ -> Lₙ` to `L₀ -> Lₙ -> L₁ -> Lₙ₋₁ -> L₂ -> Lₙ₋₂ -> …`. You may not modify the values in the list's nodes; only nodes themselves may be changed.",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 3 -> 4 -> 5",
              "output": "1 -> 5 -> 2 -> 4 -> 3"
            },
            "hints": [
              "This problem can be solved by deconstructing it into a few familiar sub-problems.",
              "Step 1: Find the middle of the linked list. (Hint: Use the fast and slow pointer method).",
              "Step 2: Split the list into two halves at the middle. The second half needs to be reversed. (Hint: Use the standard list reversal algorithm).",
              "Step 3: Merge the first half and the reversed second half by interleaving their nodes."
            ],
            "followUp": [
              "Explain the time and space complexity of each of the three steps (find middle, reverse, merge). What is the overall complexity?",
              "Could you solve this using a stack or a deque? What would be the space complexity of that approach?"
            ],
            "topicHints": ["Fast & Slow Pointers", "Reverse Linked List", "Merging", "Stack", "Deque"],
            "tags": ["Linked Lists", "Recursion", "Stacks & Queues"],
            "questionLink": {
              "questionName": "Reorder List",
              "url": "https://leetcode.com/problems/reorder-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Palindrome Linked List",
                "url": "https://leetcode.com/problems/palindrome-linked-list/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Rotate List",
            "description": "Given the head of a linked list, rotate the list to the right by `k` places, where `k` is non-negative.",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 3 -> 4 -> 5, k = 2",
              "output": "4 -> 5 -> 1 -> 2 -> 3"
            },
            "hints": [
              "Rotating the list `k` times is the same as moving the last `k` nodes to the front.",
              "First, handle the edge case where `k` might be larger than the list length. You can use the modulo operator: `k = k % length`.",
              "A good approach is to make the list circular. Find the length of the list, `L`. Then, connect the tail to the head.",
              "The new head of the list will be at position `L - k`. The new tail will be at position `L - k - 1`.",
              "Traverse to the new tail, set its `next` to `null` to break the cycle, and return the new head."
            ],
            "followUp": [
              "What happens if `k` is a multiple of the list's length? Does your solution handle this correctly?",
              "Can you solve this using the two-pointer technique without first calculating the length?"
            ],
            "topicHints": ["Two Pointers", "Modulo Operator", "Pointer Manipulation", "Circular Linked List"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Rotate List",
              "url": "https://leetcode.com/problems/rotate-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Rotate Array",
                "url": "https://leetcode.com/problems/rotate-array/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Sort Linked List",
            "description": "Given the head of a linked list, return the list after sorting it in ascending order. The challenge is to achieve this in O(n log n) time complexity and O(1) space complexity.",
            "exampleTestCase": {
              "input": "head = 4 -> 2 -> 1 -> 3",
              "output": "1 -> 2 -> 3 -> 4"
            },
            "hints": [
              "A time complexity of O(n log n) suggests an algorithm like Merge Sort or Quick Sort. Which one is better suited for linked lists to avoid worst-case O(n²) performance?",
              "Merge Sort is a good choice. The core idea is to split the list into two halves, recursively sort each half, and then merge the sorted halves.",
              "To split the list into two halves, you can use the \"fast and slow pointer\" technique. The slow pointer will be at the middle of the list when the fast pointer reaches the end.",
              "The recursive calls in a standard Merge Sort use stack space. To achieve O(1) space, you need to implement a \"bottom-up\" Merge Sort, where you merge lists of size 1, then size 2, then size 4, and so on, iteratively."
            ],
            "followUp": [
              "Why is Merge Sort generally preferred over Quick Sort for linked lists?",
              "The O(1) space constraint rules out a standard recursive merge sort. Explain in detail how the \"bottom-up\" merge sort approach works to satisfy this constraint."
            ],
            "topicHints": ["Merge Sort", "Two Pointers", "Fast & Slow Pointers", "Divide and Conquer", "Merging"],
            "tags": ["Linked Lists", "Sorting", "Divide and Conquer"],
            "questionLink": {
              "questionName": "Sort List",
              "url": "https://leetcode.com/problems/sort-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Insertion Sort List",
                "url": "https://leetcode.com/problems/insertion-sort-list/"
              },
              {
                "questionName": "Merge Two Sorted Lists",
                "url": "https://leetcode.com/problems/merge-two-sorted-lists/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          }
        ]
      },
      {
        "name": "Cycle Detection",
        "problems": [
          {
            "name": "Detect Cycle in a Linked List",
            "description": "Determine if a linked list has a cycle in it. A cycle exists if some node in the list can be reached again by continuously following the `next` pointer.",
            "exampleTestCase": {
              "input": "head = 3 -> 2 -> 0 -> -4, where the tail (`-4`) connects to the second node (`2`).",
              "output": "true"
            },
            "hints": [
              "Using a hash set to store visited nodes is a straightforward solution. If you encounter a node that's already in the set, you've found a cycle. This uses O(n) space.",
              "To solve this in O(1) space, think about using two pointers moving at different speeds.",
              "This is the classic \"Floyd's Tortoise and Hare\" algorithm. Use a `slow` pointer that moves one step at a time and a `fast` pointer that moves two steps at a time.",
              "If there is a cycle, the `fast` pointer will eventually lap the `slow` pointer and they will meet. If the `fast` pointer reaches `null`, there is no cycle."
            ],
            "followUp": [
              "If a cycle exists, can you find the node where the cycle begins? (This is LeetCode #142).",
              "Can you prove mathematically why the fast and slow pointers are guaranteed to meet if a cycle exists?"
            ],
            "topicHints": ["Two Pointers", "Fast & Slow Pointers", "Floyd's Cycle-Finding", "Hash Set", "Cycle Detection"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Detect Cycle in a Linked List",
              "url": "https://leetcode.com/problems/linked-list-cycle/"
            },
            "similarQuestions": [
              {
                "questionName": "Linked List Cycle II (Follow-up)",
                "url": "https://leetcode.com/problems/linked-list-cycle-ii/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Check if a Linked List is Circular",
            "description": "Given the head of a singly linked list, determine if it is circular. A circular linked list is one in which the last node points back to some node in the list (which could be the head).",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 3 -> 4, where `4` points back to `2`.",
              "output": "true"
            },
            "hints": [
              "This is identical to the \"Detect Cycle in a Linked List\" problem.",
              "The most efficient solution uses two pointers, one \"slow\" and one \"fast\".",
              "The slow pointer moves one node at a time, while the fast pointer moves two nodes at a time.",
              "If the list is circular, the fast pointer will eventually catch up to and meet the slow pointer. If the fast pointer reaches `null`, the list is not circular."
            ],
            "followUp": [
              "How is this problem technically different from \"Detect Cycle\"? (A circular list is a specific type of cycle where the tail connects back, but any list with a cycle has a node that can be reached again).",
              "If the list is circular, how would you find its length?"
            ],
            "topicHints": ["Two Pointers", "Fast & Slow Pointers", "Floyd's Cycle-Finding", "Cycle Detection"],
            "tags": ["Linked Lists"],
            "questionLink": {
              "questionName": "Check if a Linked List is Circular",
              "url": "https://leetcode.com/problems/linked-list-cycle/"
            },
            "similarQuestions": [
              {
                "questionName": "Linked List Cycle II",
                "url": "https://leetcode.com/problems/linked-list-cycle-ii/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Core Concept"
          }
        ]
      },
      {
        "name": "Advanced Problems & Special Pointers",
        "problems": [
          {
            "name": "Palindrome Linked List",
            "description": "Given the head of a singly linked list, determine if it is a palindrome (reads the same forwards and backward).",
            "exampleTestCase": {
              "input": "head = 1 -> 2 -> 2 -> 1",
              "output": "true"
            },
            "hints": [
              "An obvious approach is to copy all values into an array and check if the array is a palindrome. This works, but it uses O(n) space. Can you do better?",
              "To achieve O(1) space, you must modify the list. The core idea is to compare the first half of the list with the reversed second half.",
              "First, find the middle of the linked list using the fast and slow pointer technique.",
              "Reverse the second half of the list starting from the middle node.",
              "Now, iterate with one pointer from the head and another from the start of the reversed second half, comparing values. If all match, it's a palindrome.",
              "(Optional but good practice): Restore the list to its original state by reversing the second half again."
            ],
            "followUp": [
              "What are the pros and cons of the O(n) space (array/stack) vs. the O(1) space (in-place reversal) solution?",
              "Does your O(1) space solution correctly handle lists with both odd and even numbers of nodes?"
            ],
            "topicHints": ["Two Pointers", "Fast & Slow Pointers", "Reversal", "Reverse Linked List", "Stack", "Palindrome Detection"],
            "tags": ["Linked Lists", "Stacks & Queues"],
            "questionLink": {
              "questionName": "Palindrome Linked List",
              "url": "https://leetcode.com/problems/palindrome-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Reverse Linked List",
                "url": "https://leetcode.com/problems/reverse-linked-list/"
              },
              {
                "questionName": "Reorder List",
                "url": "https://leetcode.com/problems/reorder-list/"
              }
            ],
            "difficultyLevel": "Easy",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Add Two Numbers",
            "description": "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.",
            "exampleTestCase": {
              "input": "l1 = 2 -> 4 -> 3, l2 = 5 -> 6 -> 4 (Represents 342 + 465)",
              "output": "7 -> 0 -> 8 (Represents 807)"
            },
            "hints": [
              "This is like elementary school addition, but with linked lists. You'll need to iterate through both lists simultaneously.",
              "You'll also need a `carry` variable to handle sums greater than 9.",
              "Create a `dummy` head for your result list. Iterate as long as `l1`, `l2`, or `carry` is not zero.",
              "In each iteration, calculate the sum of the current digits from `l1` and `l2` (if they exist) plus the `carry`. The new digit for your result list is `sum % 10`, and the new `carry` is `sum / 10`."
            ],
            "followUp": [
              "What if the digits were stored in forward order (e.g., `3 -> 4 -> 2` represents 342)? How would you solve the problem then? (Hint: Stacks or reversing the lists first). This is LeetCode #445.",
              "How would you handle very large numbers that might exceed standard integer limits if you were to convert the lists to numbers directly?"
            ],
            "topicHints": ["Pointers", "Dummy Nodes", "Large Number Arithmetic", "Iteration", "Modulo Operator"],
            "tags": ["Linked Lists", "Math", "Recursion"],
            "questionLink": {
              "questionName": "Add Two Numbers",
              "url": "https://leetcode.com/problems/add-two-numbers/"
            },
            "similarQuestions": [
              {
                "questionName": "Add Two Numbers II (Follow-up)",
                "url": "https://leetcode.com/problems/add-two-numbers-ii/"
              },
              {
                "questionName": "Add Binary",
                "url": "https://leetcode.com/problems/add-binary/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Common Pattern"
          },
          {
            "name": "Copy List with Random Pointer",
            "description": "Construct a deep copy of a linked list where each node contains a `next` pointer and a `random` pointer. The `random` pointer could point to any node in the list, or `null`.",
            "exampleTestCase": {
              "input": "head = [[7,null],[13,0],[11,4],[10,2],[1,0]]",
              "output": "A new list that is a deep copy of the input."
            },
            "hints": [
              "The main challenge is mapping the old nodes to their corresponding new nodes to correctly set the `random` pointers.",
              "A hash map is the most intuitive way to do this. The map would store `{old_node: new_node}`.",
              "First pass: Iterate through the original list, create a new node for each old node, and populate the hash map.",
              "Second pass: Iterate through the original list again. For each old node, set the `next` and `random` pointers of its corresponding new node by looking them up in the hash map.",
              "(For the O(1) space solution): Try weaving the new nodes into the original list. For each node `A`, create its copy `A'` and place it right after `A`. So the list becomes `A -> A' -> B -> B' -> ...`. Now, `A'.random` is simply `A.random.next`. Finally, un-weave the lists."
            ],
            "followUp": [
              "Explain the O(1) space solution in detail, breaking it down into its three steps (weaving, setting random pointers, un-weaving).",
              "Compare the trade-offs between the hash map solution and the O(1) space solution."
            ],
            "topicHints": ["Hash Map", "Pointers", "Clone Graph", "In-place Modification"],
            "tags": ["Linked Lists", "Design"],
            "questionLink": {
              "questionName": "Copy List with Random Pointer",
              "url": "https://leetcode.com/problems/copy-list-with-random-pointer/"
            },
            "similarQuestions": [
              {
                "questionName": "Clone Graph",
                "url": "https://leetcode.com/problems/clone-graph/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Advanced Topic"
          },
          {
            "name": "Flatten a Multilevel Doubly Linked List",
            "description": "You are given a doubly linked list, which, in addition to the `next` and `prev` pointers, may have a `child` pointer, which may or may not point to a separate doubly linked list. Flatten the list so that all the nodes appear in a single-level, doubly linked list.",
            "exampleTestCase": {
              "input": "A multilevel list like `1 <-> 2 <-> 3` where `2` has a child `7 <-> 8`.",
              "output": "1 <-> 2 <-> 7 <-> 8 <-> 3"
            },
            "hints": [
              "Think of this as a tree traversal problem, specifically a pre-order traversal (Node, Child, Next).",
              "You can solve this with recursion. Define a helper function that takes a head node and flattens the list starting from it, returning the tail of the flattened list.",
              "When your main traversal pointer encounters a node with a `child`, recursively flatten the child list.",
              "Once the child list is flattened, you need to \"splice\" it into the main list. The original node's `next` should point to the child's head. The child's head's `prev` should point back. The original `next` node should be connected to the tail of the flattened child list."
            ],
            "followUp": [
              "Can you solve this iteratively using a stack instead of recursion? What are the trade-offs?",
              "In your solution, how do you efficiently find the tail of the child sublist to connect it to the rest of the main list?"
            ],
            "topicHints": ["DFS", "Recursion", "Stack", "Pointers", "Tree Data Structure"],
            "tags": ["Linked Lists", "Trees", "Stacks & Queues", "Recursion", "Graph Theory"],
            "questionLink": {
              "questionName": "Flatten a Multilevel Doubly Linked List",
              "url": "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Flatten Binary Tree to Linked List",
                "url": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Advanced Topic"
          }
        ]
      },
      {
        "name": "Data Structure Design",
        "problems": [
          {
            "name": "Implement a Singly Linked List",
            "description": "Create a `SinglyLinkedList` class from scratch. It should have a `head`. It must support basic operations like `get(index)`, `addAtHead(val)`, `addAtTail(val)`, `addAtIndex(index, val)`, and `deleteAtIndex(index)`.",
            "exampleTestCase": {
              "input": "Operations: `addAtHead(1)`, `addAtTail(3)`, `addAtIndex(1, 2)`",
              "output": "Resulting List: `1 -> 2 -> 3`"
            },
            "hints": [
              "Your class will need a `Node` inner class or struct with `val` and `next` properties.",
              "For `addAtIndex`, you'll need to traverse to the node *before* the target index to perform the insertion. A dummy head can simplify this.",
              "For `deleteAtIndex`, you'll also need to find the node *before* the target index to update its `next` pointer.",
              "Remember to handle edge cases carefully: adding/deleting at the head (index 0), adding at the tail (index == size), and invalid indices. Keeping track of the list's `size` can help."
            ],
            "followUp": [
              "Add a `tail` pointer to your class. How does this improve the performance of the `addAtTail` operation?",
              "What is the time complexity of each of the five required methods?"
            ],
            "topicHints": ["Pointers", "Edge Cases"],
            "tags": ["Linked Lists", "Design", "Implementation"],
            "questionLink": {
              "questionName": "Design Linked List",
              "url": "https://leetcode.com/problems/design-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Implement a Doubly Linked List",
                "url": "#"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Core Concept"
          },
          {
            "name": "Implement a Doubly Linked List",
            "description": "Create a `DoublyLinkedList` class from scratch. It should support the same operations as a singly linked list, but nodes must also have a `prev` pointer. This allows for more efficient tail operations and bidirectional traversal.",
            "exampleTestCase": {
              "input": "Operations: `addAtHead(2)`, `addAtTail(3)`, `addAtHead(1)`",
              "output": "Resulting List: `1 <-> 2 <-> 3`"
            },
            "hints": [
              "Your `Node` structure now needs three properties: `val`, `next`, and `prev`.",
              "When adding a new node, you must update four pointers: the `next` of the previous node, the `prev` of the new node, the `next` of the new node, and the `prev` of the next node.",
              "When deleting a node, you only need to connect its `prev` node to its `next` node, updating two pointers (`prev.next` and `next.prev`).",
              "Using `head` and `tail` sentinel (dummy) nodes can greatly simplify the logic by eliminating null checks for edge cases."
            ],
            "followUp": [
              "Implement a `delete` method that takes a node object as input and removes it. How does the `prev` pointer simplify this deletion compared to a singly linked list?",
              "How does having `prev` pointers affect the complexity of `addAtIndex` and `deleteAtIndex`? Does it provide an optimization if the index is in the second half of the list?"
            ],
            "topicHints": ["Pointers", "Edge Cases"],
            "tags": ["Linked Lists", "Design", "Implementation"],
            "questionLink": {
              "questionName": "Design Linked List",
              "url": "https://leetcode.com/problems/design-linked-list/"
            },
            "similarQuestions": [
              {
                "questionName": "Implement a Singly Linked List",
                "url": "#"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Core Concept"
          },
          {
            "name": "Implement a Circular Linked List",
            "description": "Create a `CircularLinkedList` class from scratch. It can be singly or doubly linked. The key feature is that the `next` pointer of the tail node points back to the head node instead of `null`.",
            "exampleTestCase": {
              "input": "Operations: `add(1)`, `add(2)`, `add(3)`",
              "output": "Resulting List: `1 -> 2 -> 3 -> 1...` (The `next` of node `3` is node `1`)"
            },
            "hints": [
              "You only need to store a reference to one node, typically the `head` (or `tail`, which gives you O(1) access to the head as `tail.next`).",
              "When adding the first node, its `next` pointer must point to itself.",
              "When adding a new node at the tail, you insert it between the current tail and the head.",
              "Traversal is different. You can't just check for `null`. You start at the head and stop when you reach the head again. A `do-while` loop is often a good fit for this."
            ],
            "followUp": [
              "Implement Josephus Problem using a circular linked list.",
              "How would you implement `addAtIndex` and `deleteAtIndex` for a circular list? What are the main complexities?"
            ],
            "topicHints": ["Pointers", "Cycle Detection", "Circular Linked List"],
            "tags": ["Linked Lists", "Design", "Implementation"],
            "questionLink": {
              "questionName": "Find the Winner of the Circular Game",
              "url": "https://leetcode.com/problems/find-the-winner-of-the-circular-game/"
            },
            "similarQuestions": [
              {
                "questionName": "Detect Cycle in a Linked List",
                "url": "#"
              }
            ],
            "difficultyLevel": "Medium",
            "prepPriority": "Core Concept"
          }
        ]
      }
    ]

};
