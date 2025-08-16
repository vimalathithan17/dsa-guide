export const treeData = {
  section: "dsa",
  supercategory: "Data Structures",
  category: "Trees",
  description: "Hierarchical data structures.",
  tips: [
    "Master DFS (in-order, pre-order, post-order) and BFS (level-order) traversals.",
    "Understand the properties of different types of trees (BST, AVL, etc.).",
  ],
  problems: [],
  subcategories: [
    {
      name: "Traversals & Basic Operations",
      problems: [
        {
          name: "Binary Tree In-order Traversal",
          description:
            "Given the root of a binary tree, return the in-order traversal of its nodes' values. In-order traversal visits the left subtree, then the root, and finally the right subtree.",
          exampleTestCase: {
            input: "root = [1,null,2,3]",
            output: "[1,3,2]",
          },
          hints: [
            "The definition of in-order traversal is Left, Root, Right. How can you express this sequence using recursion?",
            "For an iterative solution, you'll need a way to 'pause' and go left, then resume. A stack is perfect for this. You'll push nodes onto the stack as you traverse left.",
            "When you can't go left anymore, pop a node from the stack (this is the 'root' part of the traversal), add its value to the result, and then try to go right.",
          ],
          followUp: [
            "Can you implement the in-order traversal iteratively using a stack instead of recursion? What are the space complexity implications?",
            "What if you need to perform an in-order traversal but are not allowed to use recursion or a stack (i.e., O(1) space)? (This leads to Morris Traversal).",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "In-order Traversal",
            "Recursion",
            "Stack",
          ],
          tags: ["Trees", "Recursion", "Stacks & Queues"],
          questionLink: {
            questionName: "Binary Tree Inorder Traversal",
            url: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
          },
          similarQuestions: [
            {
              questionName: "Binary Search Tree Iterator",
              url: "https://leetcode.com/problems/binary-search-tree-iterator/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Binary Tree Preorder Traversal",
          description:
            "Given the root of a binary tree, return the preorder traversal of its nodes' values. Preorder traversal visits the root, then the left subtree, and finally the right subtree.",
          exampleTestCase: {
            input: "root = [1,null,2,3]",
            output: "[1,2,3]",
          },
          hints: [
            "The definition of preorder is Root, Left, Right. This is one of the most direct recursive traversals.",
            "For an iterative solution with a stack, it's slightly different from in-order. You process a node (add its value to the result) *before* pushing its children onto the stack.",
            "Remember that a stack is LIFO (Last-In, First-Out). To process the left child before the right child, which one should you push onto the stack first?",
          ],
          followUp: [
            "Compare the iterative solutions for preorder and in-order traversal. What is the key difference in the logic and when a node's value is added to the result list?",
            "How can you use a preorder traversal to create a deep copy of a binary tree?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Preorder Traversal",
            "Recursion",
            "Stack",
          ],
          tags: ["Trees", "Recursion", "Stacks & Queues"],
          questionLink: {
            questionName: "Binary Tree Preorder Traversal",
            url: "https://leetcode.com/problems/binary-tree-preorder-traversal/",
          },
          similarQuestions: [
            {
              questionName: "N-ary Tree Preorder Traversal",
              url: "https://leetcode.com/problems/n-ary-tree-preorder-traversal/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Binary Tree Postorder Traversal",
          description:
            "Given the root of a binary tree, return the postorder traversal of its nodes' values. Postorder traversal visits the left subtree, then the right subtree, and finally the root.",
          exampleTestCase: {
            input: "root = [1,null,2,3]",
            output: "[3,2,1]",
          },
          hints: [
            "The definition is Left, Right, Root. The recursive solution follows this pattern directly.",
            "An iterative solution is trickier. A common approach modifies the preorder traversal. If you traverse Root -> Right -> Left, the reverse of this result is Left -> Right -> Root, which is postorder.",
            "To do this with one stack, you need to know if you're returning to a node after visiting its left subtree or its right subtree. You can track the `last visited` node to make this distinction.",
          ],
          followUp: [
            "An iterative postorder traversal is trickier than in-order or preorder. Can you implement it using two stacks? Can you do it with just one stack?",
            "Postorder traversal is often used for deletion in trees. Why is processing children before the parent useful in this context?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Postorder Traversal",
            "Recursion",
            "Stack",
          ],
          tags: ["Trees", "Recursion", "Stacks & Queues"],
          questionLink: {
            questionName: "Binary Tree Postorder Traversal",
            url: "https://leetcode.com/problems/binary-tree-postorder-traversal/",
          },
          similarQuestions: [
            {
              questionName: "N-ary Tree Postorder Traversal",
              url: "https://leetcode.com/problems/n-ary-tree-postorder-traversal/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Binary Tree Level Order Traversal",
          description:
            "Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).",
          exampleTestCase: {
            input: "root = [3,9,20,null,null,15,7]",
            output: "[[3],[9,20],[15,7]]",
          },
          hints: [
            "This problem requires visiting nodes level by level. This suggests a Breadth-First Search (BFS) approach.",
            "What data structure is typically used for BFS? A queue is a perfect fit (First-In, First-Out).",
            "To separate the levels, you can find the size of the queue at the beginning of each level's processing. Then, you can loop that many times to ensure you only process nodes from the current level.",
          ],
          followUp: [
            "How would you modify your solution to return the average of values at each level?",
            "If the tree is extremely wide, a standard queue might consume a lot of memory. Can you think of any scenarios where a DFS approach might be modified to solve this, and what would be the trade-offs?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "Level Order Traversal",
            "Queue",
          ],
          tags: ["Trees", "Stacks & Queues"],
          questionLink: {
            questionName: "Binary Tree Level Order Traversal",
            url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
          },
          similarQuestions: [
            {
              questionName: "Average of Levels in Binary Tree",
              url: "https://leetcode.com/problems/average-of-levels-in-binary-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Morris Traversal for In-order",
          description:
            "Implement an in-order traversal for a binary tree that achieves O(1) space complexity (excluding the output list). This is done by temporarily modifying the tree structure to create 'threads' from predecessors to their successors.",
          exampleTestCase: {
            input: "root = [4,2,5,1,3]",
            output: "[1,2,3,4,5]",
          },
          hints: [
            "The core idea is to connect the in-order predecessor of a node to the node itself, creating a temporary 'thread.'",
            "While at a `current` node, if it has a left child, find the rightmost node of that left subtree (this is the in-order predecessor).",
            "If this predecessor's right child is `null`, create the thread (`predecessor.right = current`) and move to the left (`current = current.left`). If the thread already exists, it means you've finished the left subtree. Remove the thread, process the `current` node, and move right.",
          ],
          followUp: [
            "Explain the process of reverting the tree back to its original structure after the traversal is complete. Why is this step crucial?",
            "Can Morris Traversal be adapted to perform preorder traversal? What would be the key change in logic?",
          ],
          topicHints: [
            "Tree Data Structure",
            "In-order Traversal",
            "In-place Modification",
            "Threaded Binary Tree",
          ],
          tags: ["Trees", "Advanced Algorithms"],
          questionLink: {
            questionName:
              "Inorder Tree Traversal without recursion and without stack",
            url: "https://www.geeksforgeeks.org/inorder-tree-traversal-without-recursion-and-without-stack/",
          },
          similarQuestions: [
            {
              questionName: "Flatten Binary Tree to Linked List",
              url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Binary Tree Level Order Traversal II",
          description:
            "Given the root of a binary tree, return the bottom-up level order traversal of its nodes' values. (i.e., from left to right, level by level from leaf to root).",
          exampleTestCase: {
            input: "root = [3,9,20,null,null,15,7]",
            output: "[[15,7],[9,20],[3]]",
          },
          hints: [
            "The most straightforward way is to get the standard level order traversal first.",
            "Once you have the result `[[3],[9,20],[15,7]]`, how can you reverse it to get the desired output?",
            "To avoid an explicit final reversal, you can use a data structure that allows efficient insertion at the beginning, like a `deque` or `LinkedList` in Java, or simply insert at index 0 in a Python list.",
          ],
          followUp: [
            "Can you solve this without explicitly reversing the final list or using a data structure that prepends elements in O(1) time? Hint: think about recursion and the call stack.",
            "Compare the space complexity of the standard BFS + reverse approach versus a recursive DFS approach that passes the level as a parameter.",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "Level Order Traversal",
            "Queue",
            "Reversal",
          ],
          tags: ["Trees", "Stacks & Queues"],
          questionLink: {
            questionName: "Binary Tree Level Order Traversal II",
            url: "https://leetcode.com/problems/binary-tree-level-order-traversal-ii/",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Level Order Traversal",
              url: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Binary Tree Zigzag Level Order Traversal",
          description:
            "Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between).",
          exampleTestCase: {
            input: "root = [3,9,20,null,null,15,7]",
            output: "[[3],[20,9],[15,7]]",
          },
          hints: [
            "This is a variation of level order traversal. You'll still use a queue for BFS.",
            "You need to keep track of the current level number (e.g., 0, 1, 2...).",
            "Based on whether the level number is even or odd, you either add the node values to the level's list in order or in reverse order. A simple flag or checking `level % 2` works.",
          ],
          followUp: [
            "How could you implement this using a single `deque` (double-ended queue) instead of a regular queue and reversing lists? Hint: think about how you add/remove elements from the deque based on the level.",
            "What if the zigzag pattern was not every other level, but based on a given pattern array, e.g., `[L-R, L-R, R-L, L-R, L-R, R-L, ...]`?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "Level Order Traversal",
            "Queue",
            "Deque",
          ],
          tags: ["Trees", "Stacks & Queues"],
          questionLink: {
            questionName: "Binary Tree Zigzag Level Order Traversal",
            url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Vertical Order Traversal",
              url: "https://leetcode.com/problems/binary-tree-vertical-order-traversal/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Vertical Order Traversal of a Binary Tree",
          description:
            "Given the root of a binary tree, calculate the vertical order traversal. For each node at position (row, col), its left and right children will be at (row + 1, col - 1) and (row + 1, col + 1). Nodes in the same column are ordered by their row, and if they are at the same row and column, they are ordered by their value.",
          exampleTestCase: {
            input: "root = [3,9,20,null,null,15,7]",
            output: "[[9],[3,15],[20],[7]]",
          },
          hints: [
            "You need to associate each node with a column and a row. A BFS approach is natural here. The queue should store tuples like `(node, row, col)`.",
            "A hash map is an excellent way to group nodes by their column index. The keys would be column indices, and the values would be lists of nodes (or their values and rows).",
            "After populating the map, you need to sort the columns by their index and then sort the nodes within each column based on the problem's rules (first by row, then by value).",
          ],
          followUp: [
            "What is the difference between this problem and 'Binary Tree Vertical Order Traversal' (LeetCode 314)? Pay close attention to the sorting rule for nodes in the same column.",
            "Could you solve this using a DFS traversal? What challenges would you face compared to the BFS approach, especially regarding the sorting criteria?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "DFS",
            "Hash Map",
            "Sorting",
            "Vertical Order Traversal",
          ],
          tags: ["Trees", "Sorting", "Hash Table"],
          questionLink: {
            questionName: "Vertical Order Traversal of a Binary Tree",
            url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Top View of Binary Tree",
              url: "#",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Properties & Structure",
      problems: [
        {
          name: "Maximum Depth of Binary Tree",
          description:
            "Given the root of a binary tree, find its maximum depth. The maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
          exampleTestCase: {
            input: "root = [3,9,20,null,null,15,7]",
            output: "3",
          },
          hints: [
            "Think recursively. The maximum depth of a tree is 1 (for the current node) plus the maximum depth of its children.",
            "What is the base case for the recursion? A null node has a depth of 0.",
            "The depth of a node `n` is `1 + max(depth(n.left), depth(n.right))`.",
          ],
          followUp: [
            "Can you solve this using an iterative approach (level order traversal) instead of recursion? How would you count the levels?",
            "How does the space complexity of the recursive solution (due to the call stack) compare to the iterative BFS solution?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "BFS",
            "Recursion",
            "Level Order Traversal",
          ],
          tags: ["Trees", "Recursion", "Divide and Conquer"],
          questionLink: {
            questionName: "Maximum Depth of Binary Tree",
            url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Depth of Binary Tree",
              url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Minimum Depth of Binary Tree",
          description:
            "Given a binary tree, find its minimum depth. The minimum depth is the number of nodes along the shortest path from the root node down to the nearest leaf node. A leaf node is a node with no children.",
          exampleTestCase: {
            input: "root = [3,9,20,null,null,15,7]",
            output: "2",
          },
          hints: [
            "Be careful with the definition. The path must end at a leaf node. A node with only one child (e.g., a left child but no right child) is not a leaf.",
            "A recursive approach `minDepth(node)` needs to handle the case where a node has only one child. The depth isn't `1 + min(depth(left), depth(right))` in this case, because one of them is not a valid path to a leaf.",
            "A BFS approach is very natural here. The first time you encounter a leaf node during a level-order traversal, you've found the minimum depth.",
          ],
          followUp: [
            "Why is a Breadth-First Search (BFS) approach generally more efficient than a Depth-First Search (DFS) for this specific problem?",
            "Modify your solution to return the path itself, not just the depth.",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "BFS",
            "Recursion",
            "Level Order Traversal",
          ],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Minimum Depth of Binary Tree",
            url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Maximum Depth of Binary Tree",
              url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Diameter of Binary Tree",
          description:
            "Given the root of a binary tree, return the length of the diameter of the tree. The diameter of a binary tree is the length of the longest path between any two nodes in a tree. This path may or may not pass through the root. The length is the number of edges.",
          exampleTestCase: {
            input: "root = [1,2,3,4,5]",
            output: "3",
          },
          hints: [
            "For any node, the longest path that passes through it is the height of its left subtree plus the height of its right subtree.",
            "The diameter of the entire tree is the maximum of these path lengths calculated for every node.",
            "You can use a single DFS traversal. The recursive function can return the height of the subtree, but it can also update a global or passed-by-reference variable for the maximum diameter found so far.",
          ],
          followUp: [
            "The length of a path is the number of edges. How would you change the solution if the length was defined as the number of nodes?",
            "How would you return the actual list of nodes that form the diameter path?",
          ],
          topicHints: ["Tree Data Structure", "DFS", "Recursion"],
          tags: ["Trees", "Recursion", "Divide and Conquer"],
          questionLink: {
            questionName: "Diameter of Binary Tree",
            url: "https://leetcode.com/problems/diameter-of-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Maximum Path Sum",
              url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Same Tree",
          description:
            "Given the roots of two binary trees, `p` and `q`, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.",
          exampleTestCase: {
            input: "p = [1,2,3], q = [1,2,3]",
            output: "true",
          },
          hints: [
            "Think about the conditions under which two trees or subtrees are *not* the same.",
            "Recursion is very natural here. The base cases are key: what if both nodes are null? What if one is null and the other isn't?",
            "If both nodes are non-null, they are part of a same tree if their values are equal AND their left subtrees are the same AND their right subtrees are the same.",
          ],
          followUp: [
            "How would you solve this problem iteratively using a queue or stack?",
            "What if the problem was to check if one tree is a subtree of another? How could you adapt the `isSameTree` function to help solve that?",
          ],
          topicHints: ["Tree Data Structure", "DFS", "BFS", "Recursion"],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Same Tree",
            url: "https://leetcode.com/problems/same-tree/",
          },
          similarQuestions: [
            {
              questionName: "Symmetric Tree",
              url: "https://leetcode.com/problems/symmetric-tree/",
            },
            {
              questionName: "Subtree of Another Tree",
              url: "https://leetcode.com/problems/subtree-of-another-tree/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Symmetric Tree",
          description:
            "Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).",
          exampleTestCase: {
            input: "root = [1,2,2,3,4,4,3]",
            output: "true",
          },
          hints: [
            "This problem is similar to 'Same Tree,' but you're comparing a tree with itself in a mirrored fashion.",
            "Create a helper function `isMirror(node1, node2)`. The initial call would be `isMirror(root.left, root.right)`.",
            "Inside `isMirror`, the condition for symmetry is that `node1.val == node2.val`, and `node1.left` must be a mirror of `node2.right`, and `node1.right` must be a mirror of `node2.left`.",
          ],
          followUp: [
            "Can you solve it both recursively and iteratively? Compare the space and time complexity of both approaches.",
            "If the tree is symmetric, what properties must its in-order traversal have? Can you determine symmetry from the traversal string alone? Why or why not?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "BFS",
            "Recursion",
            "Symmetry",
          ],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Symmetric Tree",
            url: "https://leetcode.com/problems/symmetric-tree/",
          },
          similarQuestions: [
            {
              questionName: "Same Tree",
              url: "https://leetcode.com/problems/same-tree/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Invert Binary Tree",
          description:
            "Given the root of a binary tree, invert the tree, and return its root. Inverting a tree means that for every node, its left child becomes its right child, and its right child becomes its left child.",
          exampleTestCase: {
            input: "root = [4,2,7,1,3,6,9]",
            output: "[4,7,2,9,6,3,1]",
          },
          hints: [
            "Think about what needs to happen at a single node: its left and right children need to be swapped.",
            "This operation needs to be performed for every node in the tree. What kind of traversal algorithm would allow you to visit every node?",
            "For a recursive solution, after swapping the children of the current node, you need to make recursive calls to invert the left and right subtrees.",
          ],
          followUp: [
            "What is the time and space complexity of your solution? Can this be solved both recursively and iteratively (using BFS or DFS)?",
            "What happens if you call the invert function twice on the same tree?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "BFS",
            "Recursion",
            "In-place Modification",
          ],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Invert Binary Tree",
            url: "https://leetcode.com/problems/invert-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Symmetric Tree",
              url: "https://leetcode.com/problems/symmetric-tree/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Flatten Binary Tree to Linked List",
          description:
            "Given the root of a binary tree, flatten the tree into a 'linked list' in-place. The 'linked list' should use the same `TreeNode` class where the `right` child pointer points to the next node in the list and the `left` child pointer is always `null`. The 'linked list' should be in the same order as a pre-order traversal of the binary tree.",
          exampleTestCase: {
            input: "root = [1,2,5,3,4,null,6]",
            output:
              "The tree is modified in-place so `root.right` points to `2`, `2.right` points to `3`, and so on.",
          },
          hints: [
            "The final structure follows a preorder traversal (Root, Left, Right).",
            "Consider a recursive approach. If you flatten the left subtree and the right subtree first, how do you connect `root`, the flattened left list, and the flattened right list together?",
            "The process for a node `n` is: 1. Save its left and right children. 2. Set `n.left` to null. 3. Set `n.right` to the flattened left child. 4. Find the tail of the new right-side list. 5. Attach the flattened right child to this tail.",
          ],
          followUp: [
            "Can you solve this with O(1) extra space (i.e., without using recursion or an explicit stack)? Hint: Think about a reversed preorder traversal or modifying the tree structure like in Morris Traversal.",
            "What would change if the required order was in-order or post-order?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Linked List",
            "DFS",
            "Stack",
            "Recursion",
            "In-place Modification",
          ],
          tags: ["Trees", "Linked Lists", "Recursion"],
          questionLink: {
            questionName: "Flatten Binary Tree to Linked List",
            url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
          },
          similarQuestions: [
            {
              questionName: "Morris Traversal for In-order",
              url: "#",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Binary Tree Maximum Path Sum",
          description:
            "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge connecting them. A node can only appear in the sequence at most once. The path does not need to pass through the root. The path sum is the sum of the node's values in the path. Given the `root`, return the maximum path sum of any non-empty path.",
          exampleTestCase: {
            input: "root = [-10,9,20,null,null,15,7]",
            output: "42",
          },
          hints: [
            "For each node, you need to make a decision. A path can either 'split' at the current node (using its left and right children) or it can extend upwards from the current node.",
            "A recursive function can return the maximum path sum starting from the current node and going *downwards* only (it cannot split).",
            "While the function *returns* the max path downwards, it can *update* a global variable with the max path sum found so far, which *can* include splits. The path with a split at node `n` is `n.val + left_path + right_path`.",
          ],
          followUp: [
            "How would you modify the solution to return the actual path (the sequence of nodes) that corresponds to the maximum path sum?",
            "What if the path could include moving from a child to a parent (i.e., not just downwards)? How would that change the problem entirely?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Recursion",
            "Tree DP",
            "Divide and Conquer",
          ],
          tags: [
            "Trees",
            "Dynamic Programming",
            "Recursion",
            "Divide and Conquer",
          ],
          questionLink: {
            questionName: "Binary Tree Maximum Path Sum",
            url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
          },
          similarQuestions: [
            {
              questionName: "Diameter of Binary Tree",
              url: "https://leetcode.com/problems/diameter-of-binary-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Path Problems",
      problems: [
        {
          name: "Path Sum",
          description:
            "Given the root of a binary tree and an integer `targetSum`, return `true` if the tree has a root-to-leaf path such that adding up all the values along the path equals `targetSum`. A leaf is a node with no children.",
          exampleTestCase: {
            input:
              "root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22",
            output: "true",
          },
          hints: [
            "This is a classic DFS problem. You can traverse the tree while keeping track of the remaining sum needed.",
            "In your recursive function, pass `targetSum - node.val` to the children.",
            "The base case is a leaf node. At a leaf, check if `node.val` is equal to the remaining `targetSum`.",
          ],
          followUp: [
            "Can you solve this iteratively using a stack to manage both the nodes and the current path sum?",
            "How would the problem change if the path could end on any node, not just a leaf?",
          ],
          topicHints: ["Tree Data Structure", "DFS", "BFS", "Recursion"],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Path Sum",
            url: "https://leetcode.com/problems/path-sum/",
          },
          similarQuestions: [
            {
              questionName: "Path Sum II",
              url: "https://leetcode.com/problems/path-sum-ii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Path Sum II",
          description:
            "Given the root of a binary tree and an integer `targetSum`, return all root-to-leaf paths where the sum of the node values in the path equals `targetSum`. Each path should be returned as a list of the node values, not node references.",
          exampleTestCase: {
            input:
              "root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22",
            output: "[[5,4,11,2], [5,8,4,5]]",
          },
          hints: [
            "This builds on Path Sum I. Instead of just returning true/false, you need to build the path.",
            "Use a helper function for recursion that takes the current node, remaining sum, and the current path (as a list) as arguments.",
            "When you recurse, add the current node to the path. When you find a valid path at a leaf, add a *copy* of the current path to your results.",
            "Crucially, when you return from a recursive call, you must remove the node you just visited from the path. This is the 'backtracking' step.",
          ],
          followUp: [
            "How does the use of backtracking play a crucial role in this problem, especially when exploring different paths from a single node?",
            "Discuss the space complexity. What contributes most to the memory usage?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Backtracking",
            "Recursion",
          ],
          tags: ["Trees", "Recursion", "Backtracking"],
          questionLink: {
            questionName: "Path Sum II",
            url: "https://leetcode.com/problems/path-sum-ii/",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Paths",
              url: "https://leetcode.com/problems/binary-tree-paths/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Path Sum III",
          description:
            "Given the root of a binary tree and an integer `targetSum`, return the number of paths where the sum of the values along the path equals `targetSum`. The path does not need to start at the root or end at a leaf, but it must go downwards.",
          exampleTestCase: {
            input: "root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8",
            output: "3",
          },
          hints: [
            "A naive solution is to run a DFS from every node in the tree to find paths starting at that node. This would be O(n²) or O(n log n).",
            "To optimize, think about prefix sums. As you traverse from the root down, keep track of the `currentPathSum`. If `currentPathSum - targetSum` has been seen before, it means a valid subpath exists.",
            "Use a hash map to store the frequencies of prefix sums encountered on the path from the root to the current node.",
          ],
          followUp: [
            "The naive solution has a time complexity of O(n²) in the worst case. How can you optimize this to O(n) using a hash map to store prefix sums? Explain the logic.",
            "When using the prefix sum hash map, why is it important to backtrack (i.e., decrement the count for the current prefix sum after visiting the node and its children)?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Prefix Sums",
            "Hash Map",
            "Recursion",
          ],
          tags: ["Trees", "Recursion", "Hash Table"],
          questionLink: {
            questionName: "Path Sum III",
            url: "https://leetcode.com/problems/path-sum-iii/",
          },
          similarQuestions: [
            {
              questionName: "Subarray Sum Equals K",
              url: "https://leetcode.com/problems/subarray-sum-equals-k/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Binary Tree Paths",
          description:
            "Given the root of a binary tree, return all root-to-leaf paths in any order. A leaf is a node with no children.",
          exampleTestCase: {
            input: "root = [1,2,3,null,5]",
            output: "['1->2->5', '1->3']",
          },
          hints: [
            "This is a classic DFS and backtracking problem, similar to Path Sum II but simpler.",
            "Your recursive function should keep track of the path of nodes visited so far.",
            "When you reach a leaf node, format the recorded path into the required string format ('1->2->5') and add it to your results.",
            "Remember to backtrack by removing the current node from the path after its subtree has been fully explored.",
          ],
          followUp: [
            "How would you manage the string building efficiently to avoid creating many intermediate strings during the recursion?",
            "Could you solve this iteratively with a stack? What would you need to store in the stack besides the node itself?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Backtracking",
            "String",
            "Recursion",
          ],
          tags: ["Trees", "Strings", "Backtracking", "Recursion"],
          questionLink: {
            questionName: "Binary Tree Paths",
            url: "https://leetcode.com/problems/binary-tree-paths/",
          },
          similarQuestions: [
            {
              questionName: "Path Sum II",
              url: "https://leetcode.com/problems/path-sum-ii/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Sum Root to Leaf Numbers",
          description:
            "You are given the root of a binary tree containing digits from 0 to 9 only. Each root-to-leaf path in the tree represents a number. For example, the root-to-leaf path `1 -> 2 -> 3` represents the number `123`. Return the total sum of all root-to-leaf numbers.",
          exampleTestCase: {
            input: "root = [4,9,0,5,1]",
            output: "1026",
          },
          hints: [
            "You can solve this with a DFS traversal. Your recursive function can carry the number formed so far down the tree.",
            "To pass the number down, if the current number is `currentNum` and the child node has value `child.val`, the new number is `currentNum * 10 + child.val`.",
            "When you reach a leaf node, add the number you've formed to a global total.",
          ],
          followUp: [
            "What if the node values could be larger than 9? How would that affect your approach to calculating the path number? (It wouldn't work with the `* 10` logic).",
            "Can you solve this without a global variable for the sum, by having the recursive function return the sum of numbers from its own subtree?",
          ],
          topicHints: [
            "Tree Data Structure",
            "DFS",
            "Recursion",
            "Digit Manipulation",
          ],
          tags: ["Trees", "Math", "Recursion"],
          questionLink: {
            questionName: "Sum Root to Leaf Numbers",
            url: "https://leetcode.com/problems/sum-root-to-leaf-numbers/",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Paths",
              url: "https://leetcode.com/problems/binary-tree-paths/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Tree Views",
      problems: [
        {
          name: "Binary Tree Right Side View",
          description:
            "Given the root of a binary tree, imagine yourself standing on the right side of it, return the values of the nodes you can see ordered from top to bottom.",
          exampleTestCase: {
            input: "root = [1,2,3,null,5,null,4]",
            output: "[1,3,4]",
          },
          hints: [
            "In a level-order (BFS) traversal, the right side view consists of the *last* element in each level.",
            "Perform a standard BFS. At the end of processing each level, add the value of the last node processed to your result list.",
            "For a DFS solution, you need to keep track of the level. If you are visiting a level for the first time, the current node is part of the right side view. Traverse the right subtree first to ensure you see the 'rightmost' node first.",
          ],
          followUp: [
            "Can you solve this using a Depth-First Search (DFS) approach? What information would you need to pass during the recursion to know if a node is the 'rightmost' at its level?",
            "How would you solve the 'Left Side View' of the binary tree? What is the minimal change required in the right-side view algorithm?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "DFS",
            "Queue",
            "Level Order Traversal",
          ],
          tags: ["Trees"],
          questionLink: {
            questionName: "Binary Tree Right Side View",
            url: "https://leetcode.com/problems/binary-tree-right-side-view/",
          },
          similarQuestions: [
            {
              questionName: "Left View of Binary Tree",
              url: "#",
            },
            {
              questionName: "Boundary Traversal of Binary Tree",
              url: "#",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Top View of Binary Tree",
          description:
            "Given a binary tree, print the top view of it. The top view of a binary tree is the set of nodes visible when the tree is viewed from the top. Nodes in the output should be ordered by their horizontal distance from the root.",
          exampleTestCase: {
            input: "root = [1,2,3,4,5,6,7]",
            output: "[4,2,1,3,7]",
          },
          hints: [
            "This requires tracking the horizontal distance (or column) of each node. The root is at column 0, its left child at -1, right child at +1, and so on.",
            "Use a level-order traversal (BFS). In your queue, store tuples of `(node, column)`.",
            "Use a hash map to store the first node you encounter for each column. Since BFS explores level by level, the first time you see a node at a new column, it will be the topmost one.",
          ],
          followUp: [
            "What is the key difference in logic between finding the Top View and the Bottom View of a binary tree?",
            "Why is a BFS-based approach generally more intuitive for this problem than a DFS-based one?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "Hash Map",
            "Queue",
            "Vertical Order Traversal",
          ],
          tags: ["Trees", "Hash Table"],
          questionLink: {
            questionName: "Top View of Binary Tree",
            url: "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
          },
          similarQuestions: [
            {
              questionName: "Bottom View of Binary Tree",
              url: "#",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Bottom View of Binary Tree",
          description:
            "Given a binary tree, print the bottom view of it. The bottom view of a binary tree is the set of nodes visible when the tree is viewed from the bottom. If multiple nodes are in the same vertical line, the one that is lower in the tree will be visible.",
          exampleTestCase: {
            input: "root = [20,8,22,5,3,4,25,null,null,10,14]",
            output: "[5,10,4,14,25]",
          },
          hints: [
            "This is very similar to Top View. You still need to track horizontal distance (column) for each node.",
            "Use a level-order traversal (BFS) and a hash map. The map will store `column -> node_value`.",
            "The key difference from Top View is that for each column, you should *always* update the value in the map. Since BFS processes level by level, the last node encountered for any given column will be the bottom-most one.",
          ],
          followUp: [
            "How does your solution handle cases where two nodes are at the same horizontal distance and the same level? Which one should be in the view? (The one processed later in the level).",
            "What if the problem asked for the 'Diagonal Traversal' of the tree? How would you define the 'diagonal' and adapt your BFS/map approach?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "Hash Map",
            "Queue",
            "Vertical Order Traversal",
          ],
          tags: ["Trees", "Hash Table"],
          questionLink: {
            questionName: "Bottom View of Binary Tree",
            url: "https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1",
          },
          similarQuestions: [
            {
              questionName: "Top View of Binary Tree",
              url: "#",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Left View of Binary Tree",
          description:
            "Given a binary tree, print the left view of it. The left view of a binary tree is the set of nodes visible when the tree is viewed from the left side.",
          exampleTestCase: {
            input: "root = [1,2,3,4,5]",
            output: "[1,2,4]",
          },
          hints: [
            "This is the mirror image of the Right Side View problem.",
            "Using BFS, the left view is simply the *first* node encountered at each level.",
            "Using DFS, you can track the `level`. If the size of your result list is equal to the current level, it means you're visiting this level for the first time, so add the current node. Traverse the left subtree first to ensure you see the 'leftmost' node first.",
          ],
          followUp: [
            "How would you modify a standard level-order traversal to solve this problem efficiently?",
            "Compare the DFS and BFS solutions. Is one clearly superior in terms of time or space complexity?",
          ],
          topicHints: [
            "Tree Data Structure",
            "BFS",
            "DFS",
            "Queue",
            "Level Order Traversal",
            "Recursion",
          ],
          tags: ["Trees"],
          questionLink: {
            questionName: "Left View of Binary Tree",
            url: "https://www.geeksforgeeks.org/problems/left-view-of-binary-tree/1",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Right Side View",
              url: "https://leetcode.com/problems/binary-tree-right-side-view/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Boundary Traversal of Binary Tree",
          description:
            "Given a binary tree, return the boundary traversal of its nodes. The traversal should be in an anti-clockwise direction, starting from the root, including the left boundary, all leaves, and the right boundary in reverse order.",
          exampleTestCase: {
            input: "root = [20,8,22,4,12,null,25,null,null,10,14]",
            output: "[20,8,4,10,14,25,22]",
          },
          hints: [
            "Break the problem into three parts: 1. Print the left boundary (excluding leaves). 2. Print all the leaves. 3. Print the right boundary (excluding leaves) in reverse order.",
            "The left boundary is a path down the left children, but if a left child is null, you go right.",
            "Printing leaves can be done with any standard traversal (like preorder), checking if a node is a leaf before printing.",
            "The right boundary is similar to the left, but you go down the right children. You'll need to store these nodes and add them to the final result in reverse.",
          ],
          followUp: [
            "What are the edge cases you need to handle? For example, what if the root is a leaf, or the tree is skewed to one side?",
            "Why is it important to handle the leaf-printing step separately from the boundary-printing steps to avoid duplicates?",
          ],
          topicHints: ["Tree Data Structure", "DFS", "Boundary Tracking"],
          tags: ["Trees"],
          questionLink: {
            questionName: "Boundary Traversal of a Binary Tree",
            url: "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Right Side View",
              url: "https://leetcode.com/problems/binary-tree-right-side-view/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Binary Search Trees (BST)",
      problems: [
        {
          name: "Validate Binary Search Tree",
          description:
            "Given the root of a binary tree, determine if it is a valid Binary Search Tree (BST). A valid BST has the following properties: The left subtree of a node contains only nodes with keys less than the node's key. The right subtree of a node contains only nodes with keys greater than the node's key. Both the left and right subtrees must also be valid BSTs.",
          exampleTestCase: {
            input: "root = [5,1,4,null,null,3,6]",
            output: "false",
          },
          hints: [
            "Simply checking `node.left.val < node.val` is not enough. The *entire* left subtree must be less than `node.val`.",
            "A better approach is to use recursion with a range. For a node `n`, all values in its left subtree must be in the range `(lower_bound, n.val)` and all values in its right subtree must be in `(n.val, upper_bound)`.",
            "Another elegant solution: an in-order traversal of a valid BST produces a sorted list of values. You can perform an in-order traversal and check if the sequence is strictly increasing.",
          ],
          followUp: [
            "What happens if the tree contains duplicate values? How would the definition of a BST need to change (e.g., allowing duplicates in the right subtree: `val >= node.val`), and how would your validation logic adapt?",
            "Compare the range-based recursive solution and the in-order traversal solution. What are their pros and cons?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "DFS",
            "Recursion",
            "In-order Traversal",
          ],
          tags: ["Trees", "Searching", "Recursion"],
          questionLink: {
            questionName: "Validate Binary Search Tree",
            url: "https://leetcode.com/problems/validate-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Convert Sorted Array to Binary Search Tree",
              url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Kth Smallest Element in a BST",
          description:
            "Given the root of a binary search tree (BST) and an integer `k`, return the kᵗʰ smallest value (1-indexed) of all the values of the nodes in the tree.",
          exampleTestCase: {
            input: "root = [5,3,6,2,4,null,null,1], k = 3",
            output: "3",
          },
          hints: [
            "What is the relationship between an in-order traversal and the values in a BST?",
            "If you perform an in-order traversal, the elements will be visited in sorted order. The kᵗʰ element you visit is your answer.",
            "You can do a recursive in-order traversal and use a counter. When the counter reaches `k`, you've found your element. You can stop the traversal early.",
          ],
          followUp: [
            "If the BST is modified (insert/delete operations) frequently and you need to find the kᵗʰ smallest element often, how would you optimize the routine? Hint: Augment the `TreeNode` structure to store the size of the left subtree.",
            "Can you solve this iteratively using a stack, similar to the iterative in-order traversal?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "DFS",
            "In-order Traversal",
            "Recursion",
          ],
          tags: ["Trees", "Searching"],
          questionLink: {
            questionName: "Kth Smallest Element in a BST",
            url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
          },
          similarQuestions: [
            {
              questionName: "Kth Largest Element in a BST",
              url: "#",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Kth Largest Element in a BST",
          description:
            "Given the root of a Binary Search Tree and an integer `k`, find the kᵗʰ largest element in the BST.",
          exampleTestCase: {
            input: "root = [5,3,6,2,4], k = 2",
            output: "5",
          },
          hints: [
            "The kᵗʰ largest element is the (n-k+1)ᵗʰ smallest element, where n is the total number of nodes. This is one way, but it requires two passes.",
            "Think about modifying the in-order traversal. In-order is Left-Root-Right (ascending). What traversal would give you descending order?",
            "A 'reverse in-order' traversal (Right-Root-Left) will visit nodes in descending order. The kᵗʰ node you visit in this traversal is the kᵗʰ largest.",
          ],
          followUp: [
            "Can you solve this without finding the total number of nodes first? (Hint: The hints lead to this).",
            "How would the augmented `TreeNode` approach (from the Kth Smallest follow-up) work for finding the kᵗʰ largest element?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "In-order Traversal",
            "DFS",
            "Recursion",
          ],
          tags: ["Trees", "Searching"],
          questionLink: {
            questionName: "Kth largest element in BST",
            url: "https://www.geeksforgeeks.org/problems/kth-largest-element-in-bst/1",
          },
          similarQuestions: [
            {
              questionName: "Kth Smallest Element in a BST",
              url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Kth Largest Element in a Stream",
          description:
            "Design a class to find the kᵗʰ largest element in a stream of numbers. Note that it is the kᵗʰ largest element in the sorted order, not the kᵗʰ distinct element. Your class should have a constructor that takes `k` and an initial list of numbers, and an `add` method that adds a new number and returns the current kᵗʰ largest.",
          exampleTestCase: {
            input:
              "KthLargest(3, [4, 5, 8, 2]), add(3), add(5), add(10), add(9), add(4)",
            output: "null, 4, 5, 5, 8, 8",
          },
          hints: [
            "You need to maintain the `k` largest elements seen so far.",
            "A min-heap is a perfect data structure for this. The heap will store the `k` largest elements.",
            "The top of the min-heap will be the smallest of the `k` largest elements, which is exactly the kᵗʰ largest element overall. When adding a new number, if it's larger than the top of the heap, you pop the top and push the new number.",
          ],
          followUp: [
            "What is the time complexity of adding an element and what is the space complexity of your solution? Why is a min-heap a good choice for this problem over a max-heap?",
            "What if you needed to find the median of the stream instead of the kᵗʰ largest? (Hint: This typically uses two heaps).",
          ],
          topicHints: [
            "Heap",
            "Priority Queue",
            "Min-Heap",
            "Data Stream",
            "Design",
          ],
          tags: ["Heaps", "Design", "Implementation"],
          questionLink: {
            questionName: "Kth Largest Element in a Stream",
            url: "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
          },
          similarQuestions: [
            {
              questionName: "Find Median from Data Stream",
              url: "https://leetcode.com/problems/find-median-from-data-stream/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Delete Node in a BST",
          description:
            "Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return the root node reference (possibly updated) of the BST.",
          exampleTestCase: {
            input: "root = [5,3,6,2,4,null,7], key = 3",
            output: "[5,4,6,2,null,null,7]",
          },
          hints: [
            "First, you need to find the node to delete. This is a standard BST search.",
            "There are three cases for the node to be deleted: 1) It's a leaf (easy, just remove it). 2) It has one child (replace the node with its child).",
            "3) It has two children (the tricky case). You must replace it with its in-order successor (the smallest node in its right subtree) or predecessor (the largest in its left subtree). Then, delete the successor/predecessor from its original position.",
          ],
          followUp: [
            "When deleting a node with two children, you can replace it with its in-order successor or in-order predecessor. Discuss the implications of choosing one over the other, especially regarding tree balance.",
            "How does deletion affect the balance of the tree? What are self-balancing BSTs (like AVL or Red-Black trees) and how do they handle this?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "Recursion",
          ],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Delete Node in a BST",
            url: "https://leetcode.com/problems/delete-node-in-a-bst/",
          },
          similarQuestions: [
            {
              questionName: "Insert into a Binary Search Tree",
              url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Insert into a Binary Search Tree",
          description:
            "You are given the root node of a binary search tree (BST) and a value to insert. You need to insert the value into the BST. Return the root node of the BST after the insertion. It is guaranteed that the new value does not exist in the original BST.",
          exampleTestCase: {
            input: "root = [4,2,7,1,3], val = 5",
            output: "[4,2,7,1,3,5]",
          },
          hints: [
            "Start from the root. Compare the value to be inserted with the current node's value.",
            "If the value is smaller, you need to go to the left subtree. If the value is larger, go to the right.",
            "Continue this process until you find a null spot. That's where the new node should be inserted.",
          ],
          followUp: [
            "Can you implement the insertion iteratively? Is there any performance difference between the recursive and iterative approaches?",
            "What is the worst-case time complexity for insertion? What kind of tree structure causes this worst case?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "Recursion",
          ],
          tags: ["Trees", "Recursion"],
          questionLink: {
            questionName: "Insert into a Binary Search Tree",
            url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Delete Node in a BST",
              url: "https://leetcode.com/problems/delete-node-in-a-bst/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Minimum Absolute Difference in BST",
          description:
            "Given the root of a Binary Search Tree (BST), return the minimum absolute difference between the values of any two different nodes in the tree.",
          exampleTestCase: {
            input: "root = [4,2,6,1,3]",
            output: "1",
          },
          hints: [
            "A brute-force approach would compare every pair of nodes, but that's inefficient.",
            "What property of a BST can help you find nodes that are 'close' in value?",
            "An in-order traversal of a BST visits the nodes in sorted order. The minimum difference must be between two adjacent nodes in this sorted sequence.",
          ],
          followUp: [
            "Why does an in-order traversal of a BST help in solving this problem efficiently? What property of the traversal can be exploited?",
            "Can you solve this without explicitly storing the entire sorted list in an array first (i.e., with O(h) or O(1) extra space if recursion stack is not counted)?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "In-order Traversal",
            "DFS",
            "Sorting",
          ],
          tags: ["Trees", "Sorting", "Recursion"],
          questionLink: {
            questionName: "Minimum Absolute Difference in BST",
            url: "https://leetcode.com/problems/minimum-absolute-difference-in-bst/",
          },
          similarQuestions: [
            {
              questionName: "Kth Smallest Element in a BST",
              url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Convert Sorted Array to Binary Search Tree",
          description:
            "Given an integer array `nums` where the elements are sorted in ascending order, convert it to a height-balanced binary search tree.",
          exampleTestCase: {
            input: "nums = [-10,-3,0,5,9]",
            output: "[0,-3,9,-10,null,5]",
          },
          hints: [
            "To create a height-balanced BST, you should pick the middle element of the array as the root.",
            "The elements to the left of the middle element will form the left subtree. The elements to the right will form the right subtree.",
            "This structure suggests a recursive approach. The recursive function can take the start and end indices of the subarray it's responsible for.",
          ],
          followUp: [
            "Instead of an array, what if you were given a sorted singly linked list? How would your approach change to maintain efficiency?",
            "Is the generated tree unique? Why or why not?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "Divide and Conquer",
            "Recursion",
            "Array",
          ],
          tags: ["Trees", "Arrays", "Divide and Conquer", "Recursion"],
          questionLink: {
            questionName: "Convert Sorted Array to Binary Search Tree",
            url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Convert Sorted List to Binary Search Tree",
              url: "#",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Convert Sorted List to Binary Search Tree",
          description:
            "Given the head of a singly linked list where elements are sorted in ascending order, convert it to a height-balanced binary search tree.",
          exampleTestCase: {
            input: "head = [-10,-3,0,5,9]",
            output: "[0,-3,9,-10,null,5]",
          },
          hints: [
            "Finding the middle of a linked list at each step is slow (O(n)). This leads to an overall O(n log n) solution.",
            "To optimize to O(n), you can't rely on random access. Instead, think about constructing the tree in an in-order fashion.",
            "A clever approach is to first find the length of the list. Then, a recursive function can build the left subtree with the first `n/2` nodes, then create the root node (by advancing a global list pointer), and finally build the right subtree with the remaining nodes.",
          ],
          followUp: [
            "The naive approach of finding the middle of the list at each step is inefficient (O(n log n)). How can you achieve an O(n) solution? Explain the in-order construction method.",
            "Another O(n) approach is to convert the linked list to an array first. What are the space complexity trade-offs of this method compared to the in-order construction method?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "Linked List",
            "Divide and Conquer",
            "Recursion",
            "Two Pointers",
          ],
          tags: ["Trees", "Linked Lists", "Divide and Conquer", "Recursion"],
          questionLink: {
            questionName: "Convert Sorted List to Binary Search Tree",
            url: "https://leetcode.com/problems/convert-sorted-list-to-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Convert Sorted Array to Binary Search Tree",
              url: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Binary Search Tree Iterator",
          description:
            "Implement the `BSTIterator` class that represents an iterator over the in-order traversal of a binary search tree (BST). It has a constructor, a `next()` method that returns the next smallest number, and a `hasNext()` method that returns true if a next smallest number exists.",
          exampleTestCase: {
            input:
              "['BSTIterator', 'next', 'next', 'hasNext', 'next', 'hasNext', 'next', 'hasNext', 'next', 'hasNext'] with root = [7, 3, 15, null, null, 9, 20]",
            output: "[null, 3, 7, true, 9, true, 15, true, 20, false]",
          },
          hints: [
            "The simplest approach is to perform a full in-order traversal in the constructor and store the results in a list. Then `next()` and `hasNext()` just use the list. This uses O(n) space.",
            "To optimize space to O(h) where h is the height, you can't store everything upfront. You need to do a 'controlled' or 'lazy' in-order traversal.",
            "Use a stack. In the constructor (or a helper function), push all the left children from the root down to the stack. The top of the stack is now the smallest element. When `next()` is called, you pop an element, and before returning, you push all the left children of its *right* child onto the stack.",
          ],
          followUp: [
            "Can you implement the `next()` and `hasNext()` operations to run in O(1) average time complexity and use O(h) memory, where `h` is the height of the tree?",
            "What if you also needed a `hasPrev()` and `prev()` method to go backwards? How would you modify your design?",
          ],
          topicHints: [
            "Tree Data Structure",
            "Binary Search Tree",
            "Stack",
            "Iterator",
            "Design",
            "In-order Traversal",
          ],
          tags: ["Trees", "Stacks & Queues", "Design", "Implementation"],
          questionLink: {
            questionName: "Binary Search Tree Iterator",
            url: "https://leetcode.com/problems/binary-search-tree-iterator/",
          },
          similarQuestions: [
            {
              questionName: "Flatten Binary Tree to Linked List",
              url: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Tree Construction & Serialization",
      problems: [
        {
          name: "Construct Binary Tree from Preorder and Inorder Traversal",
          description:
            "Given two integer arrays, preorder and inorder, where preorder is the preorder traversal and inorder is the inorder traversal of the same binary tree, construct and return the binary tree.",
          exampleTestCase: {
            input: "preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]",
            output:
              "A tree with root 3, left child 9, and right child 20. The node 20 has a left child 15 and a right child 7.",
          },
          followUp: [
            "To optimize finding the root's index in the inorder array, a hash map is used. What are the space-complexity trade-offs of this optimization?",
            "How would you handle duplicate values in the tree? Would preorder and inorder traversals still be sufficient to uniquely identify the tree?",
          ],
          topicHints: [
            "Recursion",
            "Divide and Conquer",
            "HashMap",
            "Tree Traversal",
            "Array",
          ],
          tags: ["Tree", "Recursion", "DFS"],
          hints: [
            "The first element in the preorder array is always the root of the current (sub)tree.",
            "Once you identify the root, you can find its position in the inorder array. All elements to the left of the root in the inorder array belong to the left subtree, and all elements to the right belong to the right subtree.",
            "You can use this information to determine the exact size of the left and right subtrees. This allows you to know which portions of the preorder array correspond to the left and right subtrees.",
            "Use recursion. Create a helper function that takes the boundaries of the current preorder and inorder subarrays. To avoid O(n) searches for the root in the inorder array, pre-process the inorder array into a hash map.",
          ],
          questionLink: {
            questionName:
              "Construct Binary Tree from Preorder and Inorder Traversal",
            url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
          },
          similarQuestions: [
            {
              questionName:
                "Construct Binary Tree from Inorder and Postorder Traversal",
              url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Construct Binary Tree from Inorder and Postorder Traversal",
          description:
            "Given two integer arrays, inorder and postorder, where inorder is the inorder traversal and postorder is the postorder traversal of the same binary tree, construct and return the binary tree.",
          exampleTestCase: {
            input: "inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]",
            output:
              "A tree with root 3, left child 9, and right child 20. The node 20 has a left child 15 and a right child 7.",
          },
          followUp: [
            "Why is it not possible to uniquely construct a binary tree from only its preorder and postorder traversals? Provide a simple counterexample with 3 or 4 nodes.",
            "If you use global indices to track your position in the traversal arrays instead of slicing them, how does that change the function signature and logic?",
          ],
          topicHints: [
            "Recursion",
            "Divide and Conquer",
            "HashMap",
            "Tree Traversal",
            "Array",
          ],
          tags: ["Tree", "Recursion", "DFS"],
          hints: [
            "This is very similar to the preorder/inorder problem. Where can you find the root of the current (sub)tree in the postorder traversal array?",
            "The last element in the postorder array is the root.",
            "Once you have the root, find it in the inorder array to separate the left and right subtrees. The key is to process the postorder array from right to left.",
            "Be careful with the indices for the recursive calls. After processing the root, the next root for the right subtree will be the element just before the current root in the postorder array.",
          ],
          questionLink: {
            questionName:
              "Construct Binary Tree from Inorder and Postorder Traversal",
            url: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
          },
          similarQuestions: [
            {
              questionName:
                "Construct Binary Tree from Preorder and Inorder Traversal",
              url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Construct Binary Tree from Preorder and Postorder Traversal",
          description:
            "Given two integer arrays, preorder and postorder, construct and return *any* binary tree that matches them. It's guaranteed that at least one such tree exists, but it may not be unique.",
          exampleTestCase: {
            input:
              "preorder = [1, 2, 4, 5, 3, 6, 7], postorder = [4, 5, 2, 6, 7, 3, 1]",
            output: "[1, 2, 3, 4, 5, 6, 7]",
          },
          followUp: [
            "What property must a binary tree have for its structure to be uniquely determined by its preorder and postorder traversals? (Hint: think about nodes with only one child).",
            "Can you modify the algorithm to return all possible trees that match the traversals?",
          ],
          topicHints: [
            "Recursion",
            "Divide and Conquer",
            "Tree Traversal",
            "HashMap",
          ],
          tags: ["Tree", "Recursion", "DFS"],
          hints: [
            "The root is the first element of preorder (preorder[0]).",
            "If the preorder array has more than one element, the next element (preorder[1]) is the root of the left subtree.",
            "Find the root of the left subtree (preorder[1]) in the postorder array. All elements from the start of postorder up to and including that element belong to the left subtree.",
            "This allows you to determine the size of the left subtree, which in turn tells you how to partition both the preorder and postorder arrays for the recursive calls on the left and right subtrees.",
          ],
          questionLink: {
            questionName:
              "Construct Binary Tree from Preorder and Postorder Traversal",
            url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-postorder-traversal/",
          },
          similarQuestions: [
            {
              questionName:
                "Full and Complete Binary Tree from given Preorder and Postorder Traversals",
              url: "https://www.geeksforgeeks.org/full-and-complete-binary-tree-from-given-preorder-and-postorder-traversals/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Serialize and Deserialize Binary Tree",
          description:
            "Design an algorithm to convert a binary tree into a string (serialize) and then convert that string back into the original tree structure (deserialize).",
          exampleTestCase: {
            input: "root = [1, 2, 3, null, null, 4, 5]",
            output:
              "The deserialize(serialize(root)) operation should return the original tree. A possible serialization: \"1,2,N,N,3,4,N,N,5,N,N,\" (using 'N' for null).",
          },
          followUp: [
            "Compare a preorder traversal-based serialization with a level-order (BFS) based one. What are the trade-offs in terms of implementation complexity and the readability of the serialized string?",
            "How would you handle a tree with very large integer values or string values in your serialization format?",
          ],
          topicHints: [
            "DFS",
            "BFS",
            "Recursion",
            "Queue",
            "String Manipulation",
            "Data Structures Design",
          ],
          tags: ["Tree", "Design", "DFS", "BFS"],
          hints: [
            "For serialization, a preorder traversal is a natural fit. When you encounter a node, append its value to the string. When you encounter a null child, append a special marker (like 'N' or '#').",
            "For deserialization, you can process the serialized string. A queue or a global index can help manage the parts of the string.",
            "To deserialize a preorder string, read the next value. If it's not the null marker, create a new node. Then, recursively call the deserialize function to build its left child, and then its right child.",
            "Alternatively, you can use level-order traversal (BFS) with a queue for both serialization and deserialization. This can sometimes be more intuitive to implement iteratively.",
          ],
          questionLink: {
            questionName: "Serialize and Deserialize Binary Tree",
            url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Serialize and Deserialize BST",
              url: "https://leetcode.com/problems/serialize-and-deserialize-bst/",
            },
            {
              questionName: "Serialize and Deserialize N-ary Tree",
              url: "https://leetcode.com/problems/serialize-and-deserialize-n-ary-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Serialize and Deserialize BST",
          description:
            "Design an algorithm to serialize a Binary Search Tree (BST) into a string and deserialize it back. The encoded string should be as compact as possible.",
          exampleTestCase: {
            input: "root = [41, 20, 65, 11, 29, 50, 91]",
            output:
              'A compact serialization could be just the preorder traversal: "41,20,11,29,65,50,91". The deserialize function can reconstruct the BST from this without needing null markers.',
          },
          followUp: [
            "Explain why a preorder traversal string is sufficient to reconstruct a BST, but not a general binary tree. What property of BSTs makes this possible?",
            "Could you use a postorder traversal for a compact serialization as well? How would the deserialization logic change?",
          ],
          topicHints: [
            "Pre-order Traversal",
            "Recursion",
            "BST Properties",
            "Data Structures Design",
          ],
          tags: ["Tree", "Design", "DFS", "BST"],
          hints: [
            "Can you leverage the properties of a BST to avoid storing null markers?",
            "A preorder traversal of a BST has a special property. All values in the left subtree of a node appear immediately after it and are smaller. All values in the right subtree appear after the left subtree's block and are larger.",
            "For deserialization, you can reconstruct the tree from the preorder traversal. A recursive helper function that takes upper and lower bounds for the node values can work. The function would build a node and then recursively call itself for the left and right children with updated bounds.",
          ],
          questionLink: {
            questionName: "Serialize and Deserialize BST",
            url: "https://leetcode.com/problems/serialize-and-deserialize-bst/",
          },
          similarQuestions: [
            {
              questionName: "Serialize and Deserialize Binary Tree",
              url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "All Possible Full Binary Trees",
          description:
            "Given an integer n, return a list of all possible full binary trees with n nodes. A full binary tree is a binary tree where every node has either 0 or 2 children.",
          exampleTestCase: {
            input: "n = 7",
            output:
              "A list containing 5 different full binary tree structures.",
          },
          followUp: [
            "This problem has an optimal substructure suitable for dynamic programming. Explain the recurrence relation. How does the number of possible trees for n nodes relate to the number of trees for smaller subproblems?",
            "The number of such trees is related to Catalan numbers. Can you find this connection?",
          ],
          topicHints: [
            "Recursion",
            "Dynamic Programming",
            "Memoization",
            "Tree Generation",
          ],
          tags: ["Tree", "Recursion", "DP"],
          hints: [
            "Notice that a full binary tree must have an odd number of nodes. If n is even, what should you return?",
            "This problem has a recursive structure. A full binary tree with n nodes consists of a root, a left full binary subtree, and a right full binary subtree.",
            "If the left subtree has i nodes, the right subtree must have n - 1 - i nodes. Both i and n - 1 - i must be odd numbers.",
            "You can iterate through all possible sizes for the left subtree (e.g., i = 1, 3, 5, ...). For each i, recursively generate all possible left subtrees of size i and all possible right subtrees of size n - 1 - i. Then, combine them. Use memoization to store the results for each n to avoid re-computation.",
          ],
          questionLink: {
            questionName: "All Possible Full Binary Trees",
            url: "https://leetcode.com/problems/all-possible-full-binary-trees/",
          },
          similarQuestions: [
            {
              questionName: "Unique Binary Search Trees",
              url: "https://leetcode.com/problems/unique-binary-search-trees/",
            },
            {
              questionName: "Unique Binary Search Trees II",
              url: "https://leetcode.com/problems/unique-binary-search-trees-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Lowest Common Ancestor (LCA)",
      problems: [
        {
          name: "Lowest Common Ancestor of a Binary Tree",
          description:
            "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes, p and q. The LCA is defined as the lowest node in the tree that has both p and q as descendants.",
          exampleTestCase: {
            input:
              "root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], p = 5, q = 1",
            output: "3",
          },
          followUp: [
            "The standard recursive solution is elegant. How would you solve this problem if you were not allowed to use recursion? (Hint: consider building a parent pointer map and then traversing upwards from p and q).",
            "What if the problem statement did not guarantee that both p and q are present in the tree? How would you modify your code to handle this?",
          ],
          topicHints: ["Recursion", "DFS", "Tree Traversal"],
          tags: ["Tree", "DFS", "Recursion"],
          hints: [
            "Think recursively. The base cases for the recursion are: if the current node is null, or if it's one of the target nodes (p or q).",
            "For any given node, recursively search for p and q in its left and right subtrees.",
            "There are three possibilities for the results from the left and right recursive calls: 1. One returns a non-null node, and the other returns null. This means the non-null node is the LCA (or contains it). 2. Both return non-null nodes. This means the current node is the split point and is the LCA. 3. Both return null. This means neither p nor q were found in this subtree.",
          ],
          questionLink: {
            questionName: "Lowest Common Ancestor of a Binary Tree",
            url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
          },
          similarQuestions: [
            {
              questionName: "Lowest Common Ancestor of a Binary Search Tree",
              url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Lowest Common Ancestor of a Binary Search Tree",
          description:
            "Given a Binary Search Tree (BST), find the lowest common ancestor (LCA) of two given nodes in the BST.",
          exampleTestCase: {
            input:
              "root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8",
            output: "6",
          },
          followUp: [
            "Compare the time and space complexity of solving this on a BST versus a general binary tree.",
            "Can this be solved iteratively in a clean way? (The hints above lead directly to an iterative solution).",
          ],
          topicHints: [
            "BST Properties",
            "Recursion",
            "Iteration",
            "Tree Traversal",
          ],
          tags: ["Tree", "BST", "DFS"],
          hints: [
            "You can solve this much more efficiently than the general binary tree version by using the BST property.",
            "Start at the root. Compare the values of p and q with the current node's value.",
            "If both p and q are smaller than the current node, the LCA must be in the left subtree.",
            "If both p and q are larger than the current node, the LCA must be in the right subtree.",
            "If one is smaller and one is larger (or one is equal to the current node), then the current node is the 'split point' and must be the LCA.",
          ],
          questionLink: {
            questionName: "Lowest Common Ancestor of a Binary Search Tree",
            url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Lowest Common Ancestor of a Binary Tree",
              url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Common Pattern",
        },
        {
          name: "Kth Ancestor of a Tree Node",
          description:
            "You are given a tree with n nodes. Implement a class that allows you to find the k-th ancestor of any given node. If there is no such ancestor, return -1. The key is to handle many queries efficiently after an initial setup.",
          exampleTestCase: {
            input:
              "Tree with parent = [-1, 0, 0, 1, 1, 2, 2]. query(node = 3, k = 1)",
            output: "0",
          },
          followUp: [
            "Explain the core idea behind binary lifting, which preprocesses the tree in O(n log n) to answer each query in O(log k).",
            "How can you use the same binary lifting table to find the LCA of two nodes in O(log n)?",
          ],
          topicHints: [
            "Binary Lifting",
            "Dynamic Programming",
            "Tree Preprocessing",
            "Bit Manipulation",
          ],
          tags: ["Tree", "DP", "Design"],
          hints: [
            "A naive approach of climbing the parent pointers one by one k times for each query is too slow. We need to preprocess the tree.",
            "Think about powers of 2. Can we precompute the 1st, 2nd, 4th, 8th, ... ancestor for every node?",
            "This technique is called Binary Lifting. Create a table up[i][j] which stores the 2^j-th ancestor of node i. up[i][0] is just parent[i]. How can you compute up[i][j] using values for j-1?",
            "up[i][j] = up[ up[i][j-1] ][j-1]. Once this table is built, any k can be represented as a sum of powers of 2. You can find the k-th ancestor by 'jumping' up the tree by these powers of 2.",
          ],
          questionLink: {
            questionName: "Kth Ancestor of a Tree Node",
            url: "https://leetcode.com/problems/kth-ancestor-of-a-tree-node/",
          },
          similarQuestions: [
            {
              questionName: "LCA using Binary Lifting",
              url: "https://www.geeksforgeeks.org/lca-using-binary-lifting/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Advanced Tree Structures",
      problems: [
        {
          name: "Implement Binary Tree",
          description:
            "Implement a basic binary tree class or structure. It should support node creation, insertion (e.g., simple insertion to the first available spot in level order), and provide methods for standard traversals (preorder, inorder, postorder).",
          exampleTestCase: {
            input:
              "Operations: create_tree(), insert(5), insert(3), insert(8), inorder_traversal()",
            output: "[3, 5, 8]",
          },
          followUp: [
            "Add a method to find the height of the tree and a method to search for a given value. Discuss the worst-case time complexity of your insertion and search methods.",
            "Implement an iterative version of the inorder traversal using a stack.",
          ],
          topicHints: [
            "Data Structures Design",
            "Pointers/References",
            "Recursion",
            "Queue",
          ],
          tags: ["Tree", "Design", "Implementation"],
          hints: [
            "Start with a Node class that contains a value, and pointers to a left and a right child.",
            "For simple insertion, you can use a queue (BFS) to find the first node that has a vacant child spot (left or right).",
            "Implement the three main DFS traversals (preorder, inorder, postorder) recursively. The order of visiting the node and its children defines each traversal.",
          ],
          questionLink: {
            questionName: "Binary Tree Data Structure",
            url: "https://www.geeksforgeeks.org/binary-tree-data-structure/",
          },
          similarQuestions: [
            {
              questionName: "Binary Tree Inorder Traversal",
              url: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
            },
          ],
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement Binary Search Tree (BST)",
          description:
            "Implement a complete Binary Search Tree (BST) class. It should support insertion, deletion, and search operations while maintaining the BST property.",
          exampleTestCase: {
            input:
              "Operations: insert(10), insert(5), insert(15), insert(12), delete(10), search(12)",
            output: "true (for the search operation after deletion).",
          },
          followUp: [
            "Explain the three cases for deleting a node from a BST and why finding the in-order successor or predecessor is necessary for the most complex case.",
            "What happens to the performance of a BST if you insert elements that are already sorted? How do self-balancing trees like AVL or Red-Black trees solve this?",
          ],
          topicHints: ["Data Structures Design", "BST Properties", "Recursion"],
          tags: ["Tree", "BST", "Design", "Implementation"],
          hints: [
            "Insertion and search are straightforward recursive operations. Compare the target value with the current node's value to decide whether to go left or right.",
            "Deletion is the trickiest part. Consider three cases: the node to be deleted is a leaf, has one child, or has two children.",
            "For a node with two children, you need to replace it with its in-order successor (the smallest node in its right subtree) or its in-order predecessor (the largest node in its left subtree).",
            "After replacing the node's value, you must then recursively delete the successor/predecessor from its original position.",
          ],
          questionLink: {
            questionName: "Binary Search Tree | Set 2 (Delete)",
            url: "https://www.geeksforgeeks.org/binary-search-tree-set-2-delete/",
          },
          similarQuestions: [
            {
              questionName: "Insert into a Binary Search Tree",
              url: "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
            },
            {
              questionName: "Delete Node in a BST",
              url: "https://leetcode.com/problems/delete-node-in-a-bst/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
        },
        {
          name: "Implement AVL Tree",
          description:
            "Implement a self-balancing AVL Tree. The implementation should handle insertions and deletions, performing the necessary single or double rotations (LL, RR, LR, RL) to maintain the balance factor of every node between -1, 0, and 1.",
          exampleTestCase: {
            input: "Operations: insert(10), insert(20), insert(30)",
            output:
              "After inserting 30, a left rotation at node 10 is triggered. The final tree root is 20, with 10 as its left child and 30 as its right child.",
          },
          followUp: [
            "Explain the difference between a single rotation and a double rotation. Why is a double rotation necessary for the 'Left-Right' and 'Right-Left' cases?",
            "Walk through the deletion of a node that requires a rebalancing rotation.",
          ],
          topicHints: [
            "Self-Balancing Trees",
            "Rotations",
            "Balance Factor",
            "Data Structures Design",
          ],
          tags: ["Tree", "AVL Tree", "Design", "Implementation"],
          hints: [
            "Augment your BST node to store its height.",
            "After a standard BST insertion/deletion, traverse back up the tree (via recursion's call stack) to the root.",
            "At each node on the path back up, update its height and calculate its balance factor (height of left subtree - height of right subtree).",
            "If the balance factor is > 1 or < -1, a rotation is needed. The type of rotation (single or double) depends on the balance factor of the child node in the taller subtree.",
          ],
          questionLink: {
            questionName: "AVL Tree | Set 1 (Insertion)",
            url: "https://www.geeksforgeeks.org/avl-tree-set-1-insertion/",
          },
          similarQuestions: [
            {
              questionName: "Balanced Binary Tree",
              url: "https://leetcode.com/problems/balanced-binary-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Implement Red-Black Tree",
          description:
            "Implement a Red-Black Tree, a self-balancing BST. The implementation must maintain the five core properties of a Red-Black Tree through recoloring and rotations upon insertion and deletion.",
          exampleTestCase: {
            input: "Operations: insert(10), insert(20), insert(5), insert(15)",
            output:
              "The tree remains balanced according to Red-Black Tree rules after each insertion, involving potential recoloring and rotations.",
          },
          followUp: [
            "What are the five defining properties of a Red-Black Tree? How do these properties guarantee a logarithmic height?",
            "Compare AVL trees and Red-Black trees. When might one be preferred over the other? (Hint: consider the relative frequency of insertions vs. lookups).",
          ],
          topicHints: [
            "Self-Balancing Trees",
            "Rotations",
            "Recoloring",
            "Data Structures Design",
          ],
          tags: ["Tree", "Red-Black Tree", "Design", "Implementation"],
          hints: [
            "Augment your BST node to store a color (RED or BLACK).",
            "A new node is always inserted as RED. This might violate the 'no red-red parent-child' property.",
            "The fix-up logic after insertion depends on the color of the new node's 'uncle' (the sibling of its parent).",
            "If the uncle is RED, you perform a 'recoloring' and move the problem up the tree. If the uncle is BLACK, you perform rotations (similar to AVL trees) and recoloring to fix the properties.",
          ],
          questionLink: {
            questionName: "Red-Black Tree | Set 1 (Introduction)",
            url: "https://www.geeksforgeeks.org/red-black-tree-set-1-introduction-2/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Implement B-Tree",
          description:
            "Implement a B-Tree, a self-balancing tree data structure that maintains sorted data and allows searches, sequential access, insertions, and deletions in logarithmic time. It is optimized for systems that read and write large blocks of data.",
          exampleTestCase: {
            input:
              "Given a B-Tree of order 5 (max 4 keys per node), insert(10), insert(20), insert(5), insert(6), insert(12). The last insertion insert(12) would cause a node to split.",
            output: "A balanced B-Tree structure reflecting the split.",
          },
          followUp: [
            "How do B-Trees differ from BSTs, and why are they preferred for database indexing and file systems?",
            "Explain the process of deleting a key from a B-Tree, including cases that require merging nodes or borrowing keys from siblings.",
          ],
          topicHints: [
            "B-Tree",
            "Database Indexing",
            "File Systems",
            "Node Splitting/Merging",
          ],
          tags: ["Tree", "B-Tree", "Design", "Implementation"],
          hints: [
            "A B-Tree node is different from a BST node. It contains an array of keys and an array of child pointers.",
            "Insertion always happens at a leaf node. Traverse down the tree to find the correct leaf.",
            "If the leaf node is full after insertion, it must be 'split'. The median key is moved up to the parent node, and the remaining keys are split into two new sibling nodes.",
            "This splitting process can propagate up the tree, potentially all the way to the root, which is how the tree grows in height.",
          ],
          questionLink: {
            questionName: "Introduction of B-Tree",
            url: "https://www.geeksforgeeks.org/introduction-of-b-tree-2/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Implement Splay Tree",
          description:
            "Implement a Splay Tree, a self-adjusting binary search tree with the additional property that recently accessed elements are quick to access again. It performs basic operations such as insertion, look-up and removal in O(log n) amortized time.",
          exampleTestCase: {
            input: "Operations: insert(10), insert(5), insert(15), search(5)",
            output:
              "After search(5), the node with value 5 becomes the new root of the tree through a series of 'splay' operations (rotations).",
          },
          followUp: [
            "What are the three types of splay operations (Zig, Zig-Zig, and Zig-Zag)? Explain when each is used.",
            "Explain what 'amortized O(log n) time' means in the context of a Splay Tree. Can a single operation be slow?",
          ],
          topicHints: [
            "Self-Adjusting Trees",
            "Splaying",
            "Rotations",
            "Amortized Analysis",
          ],
          tags: ["Tree", "Splay Tree", "Design", "Implementation"],
          hints: [
            "The core operation is splay(node). After any access (search, insert, delete), you splay the accessed/inserted/parent-of-deleted node to the root.",
            "The splay operation consists of a sequence of rotations. The type of rotation depends on the configuration of the node, its parent, and its grandparent.",
            "The three cases are: Zig (parent is root), Zig-Zig (node and parent are both left/right children), and Zig-Zag (node is a right child of a left child, or vice-versa).",
            "Unlike AVL trees, splay trees don't store height or balance factors. The self-balancing is a side effect of the splaying process itself.",
          ],
          questionLink: {
            questionName: "Splay Tree | Set 1 (Insertion)",
            url: "https://www.geeksforgeeks.org/splay-tree-set-1-insertion/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Implement Suffix Tree",
          description:
            "Build a Suffix Tree for a given string. A Suffix Tree is a compressed trie containing all the suffixes of the given text as their keys and positions in the text as their values. Ukkonen's algorithm allows for linear time construction.",
          exampleTestCase: {
            input: '"banana$"',
            output:
              'A compressed trie structure representing all suffixes ("banana$", "anana$", "nana$", etc.).',
          },
          followUp: [
            "Name two string problems that can be solved efficiently once a Suffix Tree has been built for a text. (e.g., longest repeated substring, string matching).",
            "What is a 'suffix link' and what role does it play in achieving the O(n) construction time?",
          ],
          topicHints: [
            "Suffix Tree",
            "Ukkonen's Algorithm",
            "String Algorithms",
            "Compressed Trie",
          ],
          tags: ["String", "Trie", "Suffix Tree", "Implementation"],
          hints: [
            "A naive approach is to build a standard trie of all n suffixes, which takes O(n^2) time. A Suffix Tree is a 'compressed' version of this.",
            "Ukkonen's algorithm builds the tree online in O(n) time. It processes the string character by character, extending the implicit suffix tree at each step.",
            "The algorithm cleverly uses 'suffix links' to jump between internal nodes, which avoids re-traversing the tree from the root for each new suffix.",
            "Understanding the concepts of 'active point' (active edge, active length) and the three extension rules is key to implementing Ukkonen's algorithm.",
          ],
          questionLink: {
            questionName: "Ukkonen's Suffix Tree Construction",
            url: "https://www.geeksforgeeks.org/ukkonens-suffix-tree-construction-part-1/",
          },
          similarQuestions: [
            {
              questionName: "Suffix Structures (Codeforces EDU)",
              url: "https://codeforces.com/edu/course/2/lesson/2",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Implement Leftist Heap",
          description:
            "Implement a Leftist Heap (or Leftist Tree), a priority queue variant implemented with a binary tree. They are notable because they support merging two heaps in O(log n) time.",
          exampleTestCase: {
            input:
              "Operations: heap1 = {3, 10, 8}, heap2 = {5, 12, 7}, merge(heap1, heap2)",
            output: "A single valid Leftist Heap containing all six elements.",
          },
          followUp: [
            "What is the 'null path length' (npl) or 's-value' in a Leftist Heap, and what role does the 'leftist property' play in maintaining the heap's structure?",
            "How do you implement insert and deleteMin using the merge operation?",
          ],
          topicHints: [
            "Priority Queue",
            "Heap",
            "Mergeable Heap",
            "Data Structures Design",
          ],
          tags: ["Heap", "Design", "Implementation"],
          hints: [
            "A Leftist Heap is a binary tree that satisfies the heap property (e.g., parent value is smaller than children's values for a min-heap).",
            "It has an additional property: for any node x, the 'null path length' of its left child is greater than or equal to the null path length of its right child. The null path length (npl) is the length of the shortest path to a null descendant.",
            "The core operation is merge. To merge two heaps, you recursively merge the root of the first heap with the right subtree of the second heap (assuming the second heap's root is smaller).",
            "After the recursive merge, you might need to swap the left and right children of the root to maintain the leftist property.",
          ],
          questionLink: {
            questionName: "Leftist Heap",
            url: "https://www.geeksforgeeks.org/leftist-heap/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Merge K Sorted Lists",
          description:
            "You are given an array of k linked-lists, each sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
          exampleTestCase: {
            input: "lists = [[1, 4, 5], [1, 3, 4], [2, 6]]",
            output: "[1, 1, 2, 3, 4, 4, 5, 6]",
          },
          followUp: [
            "While a Leftist Heap could be used, why is a standard binary min-heap typically sufficient and easier to implement for this specific problem?",
            "Analyze the time and space complexity of the priority queue approach. The time complexity depends on k (number of lists) and N (total number of nodes).",
          ],
          topicHints: [
            "Heap",
            "Priority Queue",
            "Linked List",
            "Divide and Conquer",
          ],
          tags: ["Heap", "Linked List", "Priority Queue"],
          hints: [
            "A naive approach is to collect all nodes into one list and then sort it. This is inefficient.",
            "A better approach is to use a data structure that can efficiently give you the minimum element among the current heads of all k lists.",
            "A min-priority queue (min-heap) is perfect for this. Insert the head node of each of the k lists into the priority queue.",
            "Repeatedly extract the minimum node from the priority queue, add it to your result list, and if that node has a next pointer, insert the next node into the priority queue. Continue until the queue is empty.",
          ],
          questionLink: {
            questionName: "Merge K Sorted Lists",
            url: "https://leetcode.com/problems/merge-k-sorted-lists/",
          },
          similarQuestions: [
            {
              questionName: "Merge Sorted Array",
              url: "https://leetcode.com/problems/merge-sorted-array/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Tries (Prefix Trees)",
      problems: [
        {
          name: "Implement Trie (Prefix Tree)",
          description:
            "Implement a Trie data structure with three methods: insert(word) to add a word, search(word) to check if a word exists in its entirety, and startsWith(prefix) to check if any word starts with the given prefix.",
          exampleTestCase: {
            input:
              'Operations: insert("apple"), search("apple"), search("app"), startsWith("app"), insert("app"), search("app")',
            output: "true, false, true, true",
          },
          followUp: [
            "How would you modify the Trie node structure to also support deleting a word? What are the complexities involved in ensuring nodes are only removed if they are no longer part of any other word?",
            "How could you adapt the Trie to store the frequency of each word?",
          ],
          topicHints: [
            "Data Structures Design",
            "Trie",
            "Hash Table",
            "Pointers",
          ],
          tags: ["Trie", "Design", "Implementation"],
          hints: [
            "The core of a Trie is the TrieNode. Each node should contain an array or hash map of pointers to its children (one for each possible character) and a boolean flag isEndOfWord.",
            "To insert a word, iterate through its characters. For each character, traverse to the corresponding child node. If a child node doesn't exist, create it. After the last character, set the isEndOfWord flag on the final node to true.",
            "search is similar to insert, but you just traverse. If you ever can't find a child node for a character, the word doesn't exist. If you reach the end, you must check the isEndOfWord flag.",
            "startsWith is almost identical to search, but you don't need to check the isEndOfWord flag at the end.",
          ],
          questionLink: {
            questionName: "Implement Trie (Prefix Tree)",
            url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
          },
          similarQuestions: [
            {
              questionName: "Add and Search Word - Data structure design",
              url: "https://leetcode.com/problems/add-and-search-word-data-structure-design/",
            },
            {
              questionName: "Word Search II",
              url: "https://leetcode.com/problems/word-search-ii/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Add and Search Word - Data structure design",
          description:
            "Design a data structure that supports adding new words and finding if a string matches any previously added word. The search query can contain the wildcard character '.' which can match any single letter.",
          exampleTestCase: {
            input:
              'Operations: addWord("bad"), addWord("dad"), search("pad"), search("bad"), search(".ad"), search("b..")',
            output: "false, true, true, true",
          },
          followUp: [
            "Discuss the worst-case time complexity of the search operation when the search term contains multiple wildcards. How does it differ from a standard Trie search?",
            "Could you implement the search iteratively? What data structure would you need?",
          ],
          topicHints: [
            "Trie",
            "Recursion",
            "DFS",
            "Backtracking",
            "Data Structures Design",
          ],
          tags: ["Trie", "Design", "DFS", "Backtracking"],
          hints: [
            "A Trie is the perfect data structure for this. The addWord method is the same as a standard Trie insertion.",
            "The search method needs to be modified. When you encounter a normal character, you traverse to the corresponding child as usual.",
            "When you encounter a '.' (wildcard), you can't just go down one path. You must try *all* existing children of the current node.",
            "This suggests a recursive, DFS-style search. The search function will take the current node and the index of the character in the word. If the character is a '.', it will iterate through all children and recursively call itself on each one.",
          ],
          questionLink: {
            questionName: "Add and Search Word - Data structure design",
            url: "https://leetcode.com/problems/add-and-search-word-data-structure-design/",
          },
          similarQuestions: [
            {
              questionName: "Implement Trie (Prefix Tree)",
              url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Word Search II",
          description:
            "Given an m x n board of characters and a list of words, find all words from the list that can be formed on the board. A word is formed by sequentially adjacent cells (horizontally or vertically), and the same letter cell cannot be used more than once per word.",
          exampleTestCase: {
            input:
              'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
            output: '["eat", "oath"]',
          },
          followUp: [
            "A key optimization is to remove words from the Trie once they are found to avoid duplicate results and prune the search space. How would you implement this 'pruning' within your backtracking algorithm?",
            "What is the time complexity of this approach? Consider the size of the board and the total number of characters in all dictionary words.",
          ],
          topicHints: [
            "Trie",
            "DFS",
            "Backtracking",
            "Matrix Traversal",
            "Data Structures Design",
          ],
          tags: ["Trie", "Backtracking", "DFS", "Matrix"],
          hints: [
            "A naive approach of running DFS for every single word on the board is too slow. We can do better by searching for all words simultaneously.",
            "Build a Trie from all the words in the dictionary.",
            "Now, perform a single DFS/backtracking search from every cell on the board. The DFS function will take the current board position and the current Trie node.",
            "As you move from cell to cell on the board, you also move from Trie node to Trie node. If you ever reach a Trie node that marks the end of a word, you've found a match.",
            "To optimize, once a word is found, you can 'prune' it from the Trie (e.g., by setting its end-of-word marker to null) to avoid finding it again and to remove now-unnecessary branches.",
          ],
          questionLink: {
            questionName: "Word Search II",
            url: "https://leetcode.com/problems/word-search-ii/",
          },
          similarQuestions: [
            {
              questionName: "Word Search",
              url: "https://leetcode.com/problems/word-search/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Replace Words",
          description:
            "In English, we have a concept called 'root' words, which can be followed by a 'successor' to form a longer word. Given a dictionary of roots and a sentence, replace all successors in the sentence with their shortest possible root.",
          exampleTestCase: {
            input:
              'dictionary = ["cat", "bat", "rat"], sentence = "the cattle was rattled by the battery"',
            output: '"the cat was rat by the bat"',
          },
          followUp: [
            "Why is a Trie a more efficient data structure for this problem than a Hash Set? Explain the time complexity difference for processing each word in the sentence.",
            "What if the rule was to replace a word with its *longest* possible root? How would your algorithm change?",
          ],
          topicHints: ["Trie", "Hash Table", "String Manipulation"],
          tags: ["Trie", "String", "Hash Table"],
          hints: [
            "You need an efficient way to check if a word in the sentence starts with any of the roots in the dictionary.",
            "A Trie is perfect for this. Insert all the root words from the dictionary into a Trie.",
            "For each word in the sentence, traverse the Trie character by character.",
            "As you traverse the Trie, if you ever hit a node that marks the end of a root word, you've found the shortest possible root for the current word. You can stop and use that root for the replacement. If you reach the end of the word without finding a root, you use the original word.",
          ],
          questionLink: {
            questionName: "Replace Words",
            url: "https://leetcode.com/problems/replace-words/",
          },
          similarQuestions: [
            {
              questionName: "Implement Trie (Prefix Tree)",
              url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum XOR of Two Numbers in an Array",
          description:
            "Given an integer array nums, return the maximum result of nums[i] XOR nums[j], where i <= j.",
          exampleTestCase: {
            input: "nums = [3, 10, 5, 25, 2, 8]",
            output: "28 (Because 5 XOR 25 = 28)",
          },
          followUp: [
            "Explain how a Trie of binary representations helps solve this. For each number, how do you traverse the Trie to greedily find the other number that will maximize the XOR result, bit by bit?",
            "What is the time complexity of this Trie-based solution?",
          ],
          topicHints: ["Trie", "Bit Manipulation", "Greedy"],
          tags: ["Trie", "Bit Manipulation", "Greedy"],
          hints: [
            "A brute-force O(n^2) approach is too slow. We need a way to efficiently find the best 'partner' for each number.",
            "To maximize an XOR result, we want the most significant bits (MSBs) to be different. For example, if our number has a 0 at the MSB, we'd ideally want to XOR it with a number that has a 1 at the MSB.",
            "This suggests a Trie structure. But instead of characters, the Trie will be built on the binary representations of the numbers. Each level of the Trie corresponds to a bit position.",
            "First, build the Trie by inserting the binary representation of every number. Then, for each number in the array, traverse the Trie from the MSB. At each bit, greedily try to go down the path opposite to the current number's bit. If that path exists, you add a 1 to that bit position in your result and go down that path. If not, you must go down the same path and add a 0.",
          ],
          questionLink: {
            questionName: "Maximum XOR of Two Numbers in an Array",
            url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
          },
          similarQuestions: [
            {
              questionName: "Maximum XOR with an Element from Array",
              url: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Concatenated Words",
          description:
            "Given an array of strings words (without duplicates), return all the concatenated words in the given list of words. A concatenated word is defined as a string that is comprised entirely of at least two shorter words in the given array.",
          exampleTestCase: {
            input:
              'words = ["cat", "cats", "catsdogcats", "dog", "dogcatsdog", "hippopotamuses", "rat", "ratcatdogcat"]',
            output: '["catsdogcats", "dogcatsdog", "ratcatdogcat"]',
          },
          followUp: [
            "This problem can be solved with dynamic programming for each word, checking against a set of the other words. How does using a Trie to store the dictionary of words optimize the DP state transitions?",
            "Sorting the words by length before processing can be a useful optimization. Why?",
          ],
          topicHints: [
            "Trie",
            "Dynamic Programming",
            "DFS",
            "Memoization",
            "String",
          ],
          tags: ["Trie", "DP", "DFS", "String"],
          hints: [
            "This problem is a variation of 'Word Break'. For each word, we need to determine if it can be formed by concatenating other words from the same list.",
            "First, put all the words into a data structure for efficient lookup. A Trie or a Hash Set works. A Trie is often preferred for prefix-based searching.",
            "Iterate through each word in the input list. For each word, use DFS with memoization (or dynamic programming) to check if it can be segmented into other words from the dictionary.",
            "The base case for the DFS/DP is that an empty string is a valid segmentation. The state dp[i] could represent whether the suffix of the word starting at index i can be segmented.",
            "A key detail: a word can only be a concatenated word if it's formed by at least *two* other words. This means the initial call to your checking function should verify a segmentation into at least two parts.",
          ],
          questionLink: {
            questionName: "Concatenated Words",
            url: "https://leetcode.com/problems/concatenated-words/",
          },
          similarQuestions: [
            {
              questionName: "Word Break",
              url: "https://leetcode.com/problems/word-break/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Map Sum Pairs",
          description:
            "Design a map that supports two methods: insert(key, val) which maps the string key to the integer val, and sum(prefix) which returns the sum of all values of keys that have the given prefix.",
          exampleTestCase: {
            input:
              'Operations: insert("apple", 3), sum("ap"), insert("app", 2), sum("ap")',
            output: "3, 5",
          },
          followUp: [
            "How would you handle the case where a key is inserted multiple times with different values? The new value should overwrite the old one. How does this affect the sum values in the Trie nodes?",
            "Could you implement this with a standard hash map? What would be the time complexity of the sum operation?",
          ],
          topicHints: ["Trie", "Data Structures Design", "Hash Table"],
          tags: ["Trie", "Design", "Hash Table"],
          hints: [
            "A standard hash map can handle insert, but sum would be inefficient as you'd have to iterate through all keys.",
            "A Trie is a better fit. The TrieNode needs to be modified. What information should each node store to help with the sum?",
            "Each TrieNode should store a sum value, which represents the sum of all words passing through that node.",
            "When you insert(key, val), you traverse the Trie. At every node along the path, you add val to its sum. If the key already exists, you must first subtract the old value before adding the new one.",
            "To calculate sum(prefix), simply traverse the Trie according to the prefix. The sum value stored at the node where the prefix ends is your answer.",
          ],
          questionLink: {
            questionName: "Map Sum Pairs",
            url: "https://leetcode.com/problems/map-sum-pairs/",
          },
          similarQuestions: [
            {
              questionName: "Implement Trie (Prefix Tree)",
              url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Longest Word in Dictionary",
          description:
            "Given an array of strings words, find the longest word in words that can be built one character at a time by other words in words. If there is more than one possible answer, return the one with the smallest lexicographical order.",
          exampleTestCase: {
            input: 'words = ["w", "wo", "wor", "worl", "world"]',
            output: '"world"',
          },
          followUp: [
            "Explain how a single DFS or BFS traversal starting from the root of a Trie built from the words can solve this problem efficiently.",
            "What if the problem asked for any longest word, without the lexicographical requirement? Would that simplify the algorithm?",
          ],
          topicHints: ["Trie", "DFS", "BFS", "Sorting", "Hash Table"],
          tags: ["Trie", "String", "DFS", "BFS"],
          hints: [
            "For a word to be 'buildable', all of its prefixes must also exist as words in the dictionary. For example, for 'world' to be valid, 'w', 'wo', 'wor', and 'worl' must all be in the input list.",
            "A Trie is a natural fit. Insert all the words from the input array into a Trie.",
            "You can now traverse the Trie to find the answer. A DFS or BFS approach would work.",
            "Start a traversal from the root. You can only proceed to a child node if that node represents a complete word (i.e., its isEndOfWord flag is true). Keep track of the longest, lexicographically smallest word found so far during the traversal.",
          ],
          questionLink: {
            questionName: "Longest Word in Dictionary",
            url: "https://leetcode.com/problems/longest-word-in-dictionary/",
          },
          similarQuestions: [
            {
              questionName: "Concatenated Words",
              url: "https://leetcode.com/problems/concatenated-words/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Design Search Autocomplete System",
          description:
            "Design a search autocomplete system that returns the top 3 hottest sentences for a given prefix. Hotness is defined by frequency. The system must also handle new sentences being typed.",
          exampleTestCase: {
            input:
              'User types \'i\', system returns ["i love you", "island", "i love leetcode"]. User types \' \', system returns ["i love you", "i love leetcode"].',
            output: "The corresponding list of suggestions at each step.",
          },
          followUp: [
            "Discuss the data structures needed. A Trie is good for prefix matching, but how do you efficiently store and retrieve the 'top 3' sentences at each Trie node?",
            "How would you scale this system if the number of sentences was massive (billions)? What challenges would arise?",
          ],
          topicHints: [
            "Trie",
            "Heap (Priority Queue)",
            "Sorting",
            "Data Structures Design",
            "System Design",
            "Hash Table",
          ],
          tags: ["Trie", "Design", "Heap", "System Design"],
          hints: [
            "You'll need a way to store all the sentences and their frequencies, and a way to efficiently find all sentences with a given prefix. A Trie is perfect for this.",
            "What should each TrieNode store? Besides children pointers, it needs to store information about the sentences that pass through it. Storing a list or map of full sentences and their frequencies at each node seems appropriate.",
            "When the user types a character, you traverse the Trie. The suggestions are the top 3 hottest sentences stored at the current Trie node.",
            "How do you get the 'top 3'? Sorting the list of all sentences at a node every time is too slow. A min-heap of size 3 or a sorted list that you maintain with each update would be more efficient.",
            "When a sentence is chosen (by typing '#'), its frequency needs to be updated throughout the Trie nodes that form its path.",
          ],
          questionLink: {
            questionName: "Design Search Autocomplete System",
            url: "https://leetcode.com/problems/design-search-autocomplete-system/",
          },
          similarQuestions: [
            {
              questionName: "Implement Trie (Prefix Tree)",
              url: "https://leetcode.com/problems/implement-trie-prefix-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Stream of Characters",
          description:
            "Design an algorithm that takes a stream of characters and checks if any suffix of the characters queried so far matches any word in a given dictionary.",
          exampleTestCase: {
            input:
              "words = [\"cd\", \"f\", \"kl\"]. Queries: 'a', 'b', 'c', 'd', 'e', 'f'.",
            output:
              'false, false, false, true (suffix "cd"), false, true (suffix "f").',
          },
          followUp: [
            "This problem is tricky. Why is it more efficient to build a Trie of the *reversed* words and check the *reversed* stream of recent characters against it?",
            "This problem is related to the Aho-Corasick algorithm. Can you explain the high-level idea of that algorithm and how it could apply here?",
          ],
          topicHints: [
            "Trie",
            "Data Structures Design",
            "String Matching",
            "Stream Processing",
          ],
          tags: ["Trie", "Design", "String"],
          hints: [
            "A naive approach of checking every suffix of the current stream against every word in the dictionary is too slow.",
            "We need to check for dictionary words ending at the current character. This sounds like matching from right to left.",
            "What if we built a Trie of the dictionary words in *reverse*?",
            "Now, as characters stream in, keep a buffer of the last k characters (where k is the max word length). For each new character, traverse the Trie of reversed words using the stream of characters in reverse. If you ever hit a node that marks the end of a (reversed) word, you've found a match.",
          ],
          questionLink: {
            questionName: "Stream of Characters",
            url: "https://leetcode.com/problems/stream-of-characters/",
          },
          similarQuestions: [],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Longest Repeating Substring",
          description:
            "Given a string S, find the length of the longest substring that appears at least twice. These two occurrences may overlap.",
          exampleTestCase: {
            input: 'S = "banana"',
            output: '3 (The substring "ana" appears twice).',
          },
          followUp: [
            "This can be solved with a Suffix Tree or Suffix Automaton for optimal complexity. How would you solve it with a simpler approach using binary search on the answer and a rolling hash?",
            "What is the time and space complexity of the DP solution where dp[i][j] is the length of the longest common suffix of the prefixes S[0...i-1] and S[0...j-1]?",
          ],
          topicHints: [
            "Suffix Tree",
            "Suffix Array",
            "Binary Search",
            "Rolling Hash",
            "Dynamic Programming",
            "String",
          ],
          tags: ["String", "Binary Search", "DP", "Rolling Hash"],
          hints: [
            "A brute-force check of all substrings takes O(n^3). We can do much better.",
            "This problem asks for the *length* of the substring. This often suggests that we can binary search on the answer (the length).",
            "Let's say we want to check if a repeating substring of length L exists. How can we do this efficiently?",
            "We can generate all substrings of length L and store them in a hash set. If we ever try to insert a substring that's already in the set, we've found a repeat.",
            "Generating all substrings and their hashes can be done efficiently in O(n) using a **rolling hash** technique. This makes the check for a given length L take O(n) time. The overall binary search approach would be O(n log n).",
          ],
          questionLink: {
            questionName: "Longest Repeating Substring",
            url: "https://leetcode.com/problems/longest-repeating-substring/",
          },
          similarQuestions: [
            {
              questionName: "Repeated Substring Pattern",
              url: "https://leetcode.com/problems/repeated-substring-pattern/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Word Break",
          description:
            "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.",
          exampleTestCase: {
            input: 's = "leetcode", wordDict = ["leet", "code"]',
            output: "true",
          },
          followUp: [
            "The standard solution uses 1D Dynamic Programming. How can you use a Trie (built from the dictionary) to optimize the inner loop of the DP solution, which checks for all possible prefixes at each position i?",
            "How would you modify the solution to return one valid segmentation (the string with spaces), if one exists?",
          ],
          topicHints: [
            "Dynamic Programming",
            "Trie",
            "Memoization",
            "BFS",
            "Hash Table",
          ],
          tags: ["DP", "String", "Trie", "BFS"],
          hints: [
            "This problem has optimal substructure and overlapping subproblems, making it a classic candidate for dynamic programming.",
            "Let dp[i] be a boolean value indicating whether the prefix s[0...i-1] can be segmented.",
            "The recurrence relation would be: dp[i] is true if there exists some j < i such that dp[j] is true AND the substring s[j...i-1] is in the dictionary.",
            "The base case is dp[0] = true (representing an empty prefix). The final answer is dp[n].",
            "To make dictionary lookups fast, store the wordDict in a Hash Set.",
          ],
          questionLink: {
            questionName: "Word Break",
            url: "https://leetcode.com/problems/word-break/",
          },
          similarQuestions: [
            {
              questionName: "Word Break II",
              url: "https://leetcode.com/problems/word-break-ii/",
            },
            {
              questionName: "Concatenated Words",
              url: "https://leetcode.com/problems/concatenated-words/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Segment Trees & Range Queries",
      problems: [
        {
          name: "Implement Segment Tree",
          description:
            "Implement a Segment Tree data structure. It should support building the tree from an array, updating a single element, and querying for the sum (or min/max/etc.) of a given range [i, j].",
          exampleTestCase: {
            input:
              "array = [1, 3, 5, 7, 9, 11]. Operations: query(1, 3), update(1, 2), query(1, 3)",
            output: "15 (3+5+7), then 14 (2+5+7).",
          },
          followUp: [
            "Explain the space and time complexity for building the tree, updating an element, and performing a range query. Why is the space complexity O(n)?",
            "How would you adapt the Segment Tree to handle Range Minimum Queries (RMQ) instead of Range Sum Queries?",
          ],
          topicHints: [
            "Segment Tree",
            "Recursion",
            "Divide and Conquer",
            "Data Structures Design",
          ],
          tags: ["Segment Tree", "Design", "Implementation"],
          hints: [
            "A segment tree is a binary tree used for storing information about intervals or segments. Each node represents an interval.",
            "The root represents the entire array [0, n-1]. A node representing [L, R] has a left child representing [L, mid] and a right child representing [mid+1, R], where mid = (L+R)/2.",
            "The build operation is a recursive function. For a leaf node (where L==R), store the array element. For an internal node, store the combination (e.g., sum) of its children's values.",
            "The update and query operations are also recursive. They traverse the tree, deciding whether to go left, right, or both, based on how the query range overlaps with the node's range.",
          ],
          questionLink: {
            questionName: "Segment Tree | Set 1 (Sum of given range)",
            url: "https://www.geeksforgeeks.org/segment-tree-set-1-sum-of-given-range/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query - Mutable",
              url: "https://leetcode.com/problems/range-sum-query-mutable/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Range Sum Query - Mutable",
          description:
            "Given an integer array nums, handle two types of queries: update the value of an element in nums, and calculate the sum of the elements of nums between indices left and right inclusive.",
          exampleTestCase: {
            input:
              "nums = [1, 3, 5]. Operations: sumRange(0, 2), update(1, 2), sumRange(0, 2)",
            output: "9, 8",
          },
          followUp: [
            "Compare the performance and implementation complexity of solving this problem using a Segment Tree versus a Fenwick Tree (Binary Indexed Tree). When would you prefer one over the other?",
            "How would the solution change if you needed to find the product of a range instead of the sum? What about XOR sum?",
          ],
          topicHints: [
            "Segment Tree",
            "Fenwick Tree (BIT)",
            "Data Structures Design",
          ],
          tags: ["Segment Tree", "Fenwick Tree", "Design"],
          hints: [
            "A naive approach of re-calculating the sum for each query is O(n), and updating is O(1). This is too slow if there are many queries.",
            "We need a data structure that can do both operations in sub-linear time. A Segment Tree or a Fenwick Tree (BIT) are the standard solutions.",
            "For a Segment Tree, the build operation creates the tree of sums. update(index, val) finds the corresponding leaf and updates its value, then propagates the change up to the root. sumRange(left, right) queries the tree for the sum of the given interval.",
            "For a Fenwick Tree, update adds a delta to an element and updates all responsible nodes. sumRange(left, right) is calculated as query(right) - query(left - 1), where query(i) gives the prefix sum up to i.",
          ],
          questionLink: {
            questionName: "Range Sum Query - Mutable",
            url: "https://leetcode.com/problems/range-sum-query-mutable/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query - Immutable",
              url: "https://leetcode.com/problems/range-sum-query-immutable/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Range Sum Query 2D - Mutable",
          description:
            "Given a 2D matrix, handle two types of queries: update the value of a cell, and calculate the sum of the elements of the matrix inside the rectangle defined by its upper left corner (row1, col1) and lower right corner (row2, col2).",
          exampleTestCase: {
            input:
              "A matrix [[3, 0, 1], [5, 6, 3], [1, 2, 0]]. Operations: sumRegion(1, 1, 2, 2), update(2, 2, 2).",
            output: "11 (6+3+2+0), then after update the sum would change.",
          },
          followUp: [
            "Explain the high-level idea of extending a 1D Fenwick tree to 2D. How do the update and query operations work?",
            "Compare the space complexity of a 2D Fenwick Tree vs. a 2D Segment Tree for an N x M matrix.",
          ],
          topicHints: [
            "2D Segment Tree",
            "2D Fenwick Tree (BIT)",
            "Data Structures Design",
          ],
          tags: ["Segment Tree", "Fenwick Tree", "Design", "Matrix"],
          hints: [
            "This is the 2D version of the previous problem. A naive approach is too slow.",
            "You can extend the 1D data structures. One way is a 2D Fenwick Tree. This would be a 2D array where you apply the Fenwick Tree logic along both rows and columns.",
            "For a 2D Fenwick Tree, the update(row, col, val) operation would involve a nested loop, updating tree[i][j] for all i >= row and j >= col that are 'responsible' in the Fenwick sense.",
            "A range sum from (r1, c1) to (r2, c2) can be calculated using the principle of inclusion-exclusion with 4 calls to a prefixSum(row, col) function. prefixSum(r, c) gives the sum of the rectangle from (0,0) to (r,c).",
            "Alternatively, a 2D Segment Tree can be used, which is essentially a 'Segment Tree of Segment Trees'.",
          ],
          questionLink: {
            questionName: "Range Sum Query 2D - Mutable",
            url: "https://leetcode.com/problems/range-sum-query-2d-mutable/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query 2D - Immutable",
              url: "https://leetcode.com/problems/range-sum-query-2d-immutable/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Count of Smaller Numbers After Self",
          description:
            "You are given an integer array nums and you have to return a new counts array. The counts[i] is the number of smaller elements to the right of nums[i].",
          exampleTestCase: {
            input: "nums = [5, 2, 6, 1]",
            output: "[2, 1, 1, 0]",
          },
          followUp: [
            "This problem can also be solved by modifying the Merge Sort algorithm. During the merge step, when an element from the right half is moved before an element from the left half, what does that tell you about the relationship between those elements?",
            "How would you solve this using a balanced Binary Search Tree (like an AVL tree) where each node is augmented to store the size of its left subtree?",
          ],
          topicHints: [
            "Fenwick Tree (BIT)",
            "Segment Tree",
            "Merge Sort",
            "Binary Search Tree",
            "Divide and Conquer",
          ],
          tags: ["Fenwick Tree", "Segment Tree", "Merge Sort", "BST", "Hard"],
          hints: [
            "A brute-force O(n^2) solution is straightforward but will time out.",
            "If we process the input array nums from right to left, for each element x, we need to ask: 'How many elements that I have seen so far are smaller than x?'",
            "This requires a data structure that can efficiently add a number and query the count of numbers smaller than a given value.",
            "A Fenwick Tree (BIT) or a Segment Tree can solve this. First, we need to handle the values, which can be large or negative. We can 'coordinate compress' them by mapping them to their rank (0, 1, 2, ...).",
            "Iterate nums from right to left. For each num, query the BIT/Segment Tree for the count of elements smaller than it (i.e., sum up to rank(num) - 1). Then, update the BIT/Segment Tree at rank(num) to mark that we have seen this number.",
          ],
          questionLink: {
            questionName: "Count of Smaller Numbers After Self",
            url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
          },
          similarQuestions: [
            {
              questionName: "Reverse Pairs",
              url: "https://leetcode.com/problems/reverse-pairs/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Reverse Pairs",
          description:
            "Given an integer array nums, return the number of reverse pairs in the array. A reverse pair is a pair of indices (i, j) such that i < j and nums[i] > 2 * nums[j].",
          exampleTestCase: {
            input: "nums = [1, 3, 2, 3, 1]",
            output:
              "2 (The pairs are (1, 4) where 3 > 2*1 and (2, 4) where 2 > 2*1).",
          },
          followUp: [
            "This can also be solved with a Fenwick Tree or Segment Tree, similar to 'Count of Smaller Numbers After Self'. What would you query for in the data structure?",
            "What is the time and space complexity of the Merge Sort approach?",
          ],
          topicHints: [
            "Merge Sort",
            "Fenwick Tree (BIT)",
            "Segment Tree",
            "Divide and Conquer",
          ],
          tags: [
            "Merge Sort",
            "Fenwick Tree",
            "Segment Tree",
            "Divide and Conquer",
          ],
          hints: [
            "This is similar to counting inversions, but with a stricter condition (> 2 *).",
            "A modified Merge Sort algorithm is a very elegant way to solve this. The core idea is that reverse pairs can be of three types: both elements in the left half, both in the right half, or one in the left and one in the right.",
            "The first two types are handled by recursive calls. The third type is counted during the merge step.",
            "In the merge step, for each element nums[i] in the left half, you need to count how many elements nums[j] in the right half satisfy nums[i] > 2 * nums[j]. You can do this with a separate pointer before performing the standard merge process.",
          ],
          questionLink: {
            questionName: "Reverse Pairs",
            url: "https://leetcode.com/problems/reverse-pairs/",
          },
          similarQuestions: [
            {
              questionName: "Count of Smaller Numbers After Self",
              url: "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "The Skyline Problem",
          description:
            "A city's skyline is the outer contour of the silhouette formed by all the buildings in that city when viewed from a distance. Given the locations and heights of all the buildings, return the skyline formed by these buildings.",
          exampleTestCase: {
            input: "buildings = [[2, 9, 10], [3, 7, 15], [5, 12, 12]]",
            output:
              "[[2, 10], [3, 15], [7, 12], [12, 0]] which are the 'critical points' of the skyline.",
          },
          followUp: [
            "Explain the role of the sweep-line and why both start-points and end-points of buildings are considered 'critical events'.",
            "Why is it important to handle the sorting of critical points at the same x-coordinate in a specific order (e.g., process left edges before right edges)?",
          ],
          topicHints: [
            "Sweep-line Algorithm",
            "Heap (Priority Queue)",
            "Segment Tree",
            "Divide and Conquer",
          ],
          tags: ["Sweep-line", "Heap", "Segment Tree", "Hard"],
          hints: [
            "The skyline only changes at the left and right edges of buildings. These are the 'critical points'.",
            "We can model this as a sweep-line algorithm. Deconstruct each building [left, right, height] into two events: a 'start' event at left with height h, and an 'end' event at right with height h.",
            "Process these events in sorted order of their x-coordinate. To handle events at the same x-coordinate correctly, process start events before end events. A start event for a taller building should be processed before a start event for a shorter one.",
            "As you sweep across the x-axis, you need a way to know the current maximum height of all 'active' buildings. A max-heap (priority queue) or a balanced BST (like a multiset in C++) is perfect for this.",
            "When you process a start event, add its height to the data structure. When you process an end event, remove its height. After each event, if the current max height in your data structure changes from the previous max height, you have found a new critical point for the skyline.",
          ],
          questionLink: {
            questionName: "The Skyline Problem",
            url: "https://leetcode.com/problems/the-skyline-problem/",
          },
          similarQuestions: [
            {
              questionName: "Meeting Rooms II",
              url: "https://leetcode.com/problems/meeting-rooms-ii/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Range Minimum Query (Segment Tree)",
          description:
            "Implement a data structure that supports two operations on an array: updating a value at a specific index, and finding the minimum value in a given range [i, j].",
          exampleTestCase: {
            input:
              "array = [2, 5, 1, 4, 9]. Operations: query(1, 3), update(2, 0), query(1, 3)",
            output: "1, then 0.",
          },
          followUp: [
            "How does the implementation of a Segment Tree for Range Minimum Query differ from one for Range Sum Query?",
            "Can a Fenwick Tree be easily adapted to solve Range Minimum Queries? Why or why not? (Hint: consider the invertibility of the min operation).",
          ],
          topicHints: ["Segment Tree", "Data Structures Design", "Recursion"],
          tags: ["Segment Tree", "Design", "Implementation"],
          hints: [
            "This is a direct application of a Segment Tree.",
            "The structure is the same as a range sum Segment Tree. Each node represents an interval.",
            "The only difference is the 'merge' logic. For a range sum tree, an internal node stores the sum of its children. For a range minimum tree, what should it store?",
            "An internal node should store the minimum of its children's values. The query and update logic remains structurally identical, just replacing + with min().",
          ],
          questionLink: {
            questionName: "Segment Tree | Set 1 (Range Minimum Query)",
            url: "https://www.geeksforgeeks.org/segment-tree-set-1-range-minimum-query/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query - Mutable",
              url: "https://leetcode.com/problems/range-sum-query-mutable/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Range Maximum Query with Lazy Propagation",
          description:
            "Implement a Segment Tree that supports two operations: updating a *range* of values (e.g., add x to all elements in [i, j]) and querying for the maximum value in a range [i, j].",
          exampleTestCase: {
            input:
              "array = [1, 3, 2, 8, 6]. Operations: range_update(1, 3, 5), query(0, 4)",
            output: "The new array becomes [1, 8, 7, 13, 6]. The max is 13.",
          },
          followUp: [
            "Explain the concept of 'lazy propagation.' When is a lazy update pushed down to the children nodes, and why is this technique essential for achieving O(log n) time complexity for range updates?",
            "How would the lazy propagation logic change if the range update was 'set all values in range to x' instead of 'add x to all values'?",
          ],
          topicHints: [
            "Segment Tree",
            "Lazy Propagation",
            "Range Updates",
            "Data Structures Design",
          ],
          tags: ["Segment Tree", "Lazy Propagation", "Design"],
          hints: [
            "Point updates on a Segment Tree are O(log n). A naive range update would be O(n log n). We need to do better.",
            "This is the classic use case for **Lazy Propagation**. Augment each node in your Segment Tree with a lazy field, initialized to 0.",
            "When you perform a range_update(L, R, val), as you traverse the tree, if a node's range is fully contained within [L, R], you don't go down to its children. Instead, you update that node's value and add val to its lazy tag.",
            "The 'lazy' tag needs to be 'pushed down' to the children before you traverse into them for a query or a further update. The push_down function applies the parent's lazy value to its children's values and lazy tags, then clears the parent's lazy tag.",
          ],
          questionLink: {
            questionName: "Lazy Propagation in Segment Tree",
            url: "https://www.geeksforgeeks.org/lazy-propagation-in-segment-tree/",
          },
          similarQuestions: [
            {
              questionName: "Segment Tree (Codeforces EDU)",
              url: "https://codeforces.com/edu/course/2/lesson/4",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "2D Range Sum Query with Segment Tree",
          description:
            "Extend the concept of a 1D Segment Tree to handle 2D matrices. The structure should support updating a cell's value and querying the sum of a rectangular sub-matrix.",
          exampleTestCase: {
            input: "See 'Range Sum Query 2D - Mutable' (Question 33).",
            output: "See 'Range Sum Query 2D - Mutable' (Question 33).",
          },
          followUp: [
            "A 2D Segment Tree can be visualized as a 'tree of trees.' Explain this structure. What is the time and space complexity of building and querying such a structure for an N x M matrix?",
            "Compare this approach to a 2D Fenwick Tree in terms of implementation complexity and performance.",
          ],
          topicHints: [
            "2D Segment Tree",
            "Data Structures Design",
            "Recursion",
          ],
          tags: ["Segment Tree", "Design", "Matrix"],
          hints: [
            "A 2D Segment Tree can be visualized as a 'Segment Tree of Segment Trees'.",
            "The 'outer' Segment Tree is built over the rows. Each node in this outer tree, instead of storing a simple value, stores an entire 'inner' Segment Tree.",
            "The inner Segment Tree at outer_node[i] represents the row range of outer_node[i] and is built over the columns.",
            "A query for a rectangle (r1, c1) to (r2, c2) involves querying the outer tree for the row range [r1, r2]. This query will itself recursively call range sum queries on the inner trees for the column range [c1, c2].",
          ],
          questionLink: {
            questionName: "2D Segment Tree | Sub-Matrix Sum",
            url: "https://www.geeksforgeeks.org/2d-segment-tree-sub-matrix-sum/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query 2D - Mutable",
              url: "https://leetcode.com/problems/range-sum-query-2d-mutable/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Persistent Segment Tree",
          description:
            "Implement a Persistent Segment Tree (or 'Functional Segment Tree'). This data structure allows you to perform updates by creating a new version of the tree instead of modifying the old one, while efficiently sharing memory. This lets you query for information on any previous version of the array.",
          exampleTestCase: {
            input:
              "array = [1, 2, 3, 4]. Operations: update(version=0, index=2, value=5) creates version=1. query(version=0, range=[0, 3]), query(version=1, range=[0, 3]).",
            output: "10 (sum of [1,2,3,4]), 12 (sum of [1,2,5,4]).",
          },
          followUp: [
            "Explain the path-copying technique used to achieve persistence. When you update a value, which nodes do you have to create new copies of, and which can be shared with the previous version?",
            "What is the time and space complexity of an update operation in a Persistent Segment Tree?",
          ],
          topicHints: [
            "Persistent Data Structures",
            "Segment Tree",
            "Path Copying",
            "Functional Programming Concepts",
          ],
          tags: ["Segment Tree", "Persistent", "Design"],
          hints: [
            "A naive approach of copying the entire tree for each update is too slow and uses too much memory.",
            "The key idea is **path copying**. When you update a value, you only need to create new nodes for the nodes on the path from the root to the updated leaf.",
            "The update function returns the root of the *new* version of the tree. When you recurse, if a child subtree is unaffected by the update, you can simply point the new parent node to the old child node, sharing that entire subtree's memory.",
            "If a child subtree is affected, you create a new copy of that child node and recursively call update on it. You store the root of each version in an array. A query on a specific version starts from the corresponding root in that array.",
          ],
          questionLink: {
            questionName: "Persistent Segment Tree",
            url: "https://www.geeksforgeeks.org/persistent-segment-tree-single-element-updates/",
          },
          similarQuestions: [
            {
              questionName: "Persistent Data Structures (Codeforces EDU)",
              url: "https://codeforces.com/edu/course/2/lesson/5",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Fruit Into Baskets",
          description:
            "You are visiting a farm with a single row of fruit trees. You have two baskets, and each can only hold a single type of fruit. Starting from any tree, you must pick one fruit from every tree while moving to the right. Find the maximum number of fruits you can pick.",
          exampleTestCase: {
            input: "fruits = [1, 2, 3, 2, 2]",
            output:
              "4 (The subarray is [2, 3, 2, 2], which has two types of fruit: 2 and 3).",
          },
          followUp: [
            "The problem is equivalent to finding the 'longest subarray with at most 2 distinct elements'. Why does the sliding window approach work perfectly for this?",
            "How would you solve this problem if you could have K baskets instead of 2?",
          ],
          topicHints: ["Sliding Window", "Two Pointers", "Hash Table", "Array"],
          tags: ["Sliding Window", "Array", "Hash Table"],
          hints: [
            "This problem is equivalent to finding the 'longest subarray with at most 2 distinct elements'.",
            "This is a classic **sliding window** problem.",
            "Use two pointers, left and right, to define the current window. Use a hash map to keep track of the counts of fruit types within the window.",
            "Expand the window by moving the right pointer. As you do, update the fruit counts in the map.",
            "If at any point the number of distinct fruits in your map exceeds 2, you must shrink the window from the left. Move the left pointer to the right, decrementing the count of the fruit at that position, and removing it from the map if its count becomes zero.",
          ],
          questionLink: {
            questionName: "Fruit Into Baskets",
            url: "https://leetcode.com/problems/fruit-into-baskets/",
          },
          similarQuestions: [
            {
              questionName: "Longest Substring Without Repeating Characters",
              url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Fenwick Tree (Binary Indexed Tree)",
      problems: [
        {
          name: "Implement Binary Indexed Tree (Fenwick Tree)",
          description:
            "Implement a Binary Indexed Tree (BIT) or Fenwick Tree. It should support two operations: updating a value at a specific index and calculating the prefix sum up to a given index, both in O(log n) time.",
          exampleTestCase: {
            input:
              "array = [1, 3, 5, 7, 9, 11]. Operations: prefix_sum(3), update(1, 2), prefix_sum(3)",
            output: "16 (1+3+5+7), then 18 (1+5+5+7).",
          },
          followUp: [
            "Explain the bit manipulation trick i & -i. What does it isolate and why is it fundamental to the BIT's structure?",
            "Can a Fenwick tree be used for Range Minimum Queries? Why is it more complicated than for Range Sum Queries?",
          ],
          topicHints: [
            "Fenwick Tree (BIT)",
            "Bit Manipulation",
            "Prefix Sums",
            "Data Structures Design",
          ],
          tags: ["Fenwick Tree", "Design", "Bit Manipulation"],
          hints: [
            "A Fenwick tree is an array-based data structure where each index i is 'responsible' for storing the sum of a specific range of elements from the original array.",
            "The key is understanding which range each index is responsible for. This is determined by the last set bit of the index. The operation i & -i (or i & (~i + 1)) isolates this last set bit.",
            "To get a prefix_sum(i), you start at index i+1 in the BIT and repeatedly jump to the parent index by turning off the last set bit (index -= index & -index) until you reach 0, summing the values along the way.",
            "To update the value at i by a delta, you start at index i+1 in the BIT and repeatedly jump to the next responsible index by adding the last set bit (index += index & -index) until you are out of bounds, adding delta at each step.",
          ],
          questionLink: {
            questionName: "Binary Indexed Tree or Fenwick Tree",
            url: "https://www.geeksforgeeks.org/binary-indexed-tree-or-fenwick-tree-2/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Query - Mutable",
              url: "https://leetcode.com/problems/range-sum-query-mutable/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Binary Indexed Tree - Range Sum",
          description:
            "Using a Fenwick Tree, implement a class that supports point updates and range sum queries. A range sum sum(i, j) can be calculated as prefix_sum(j) - prefix_sum(i-1).",
          exampleTestCase: {
            input:
              "array = [1, 3, 5]. Operations: sumRange(0, 2), update(1, 2), sumRange(0, 2)",
            output: "9, 8",
          },
          followUp: [
            "A standard Fenwick tree supports point updates and prefix sum queries. How can you augment a Fenwick tree to support *range updates* and *point queries*? (Hint: involves updating two positions in the BIT for each range update).",
            "How can you extend that idea to support *range updates* and *range queries*? (Hint: involves two Fenwick trees).",
          ],
          topicHints: [
            "Fenwick Tree (BIT)",
            "Prefix Sums",
            "Data Structures Design",
          ],
          tags: ["Fenwick Tree", "Design"],
          hints: [
            "This is the primary application of a Fenwick Tree. You need two core functions: update(index, delta) and query(index) which gives the prefix sum up to index.",
            "The update in the problem is 'set value', while the BIT update is 'add delta'. You'll need to store the original array to calculate the delta (newValue - oldValue) before calling the BIT update function.",
            "The sumRange(left, right) function is not a core part of the BIT. It's implemented using the query function.",
            "sumRange(left, right) is simply query(right) - query(left - 1). Be careful with the off-by-one for the left boundary.",
          ],
          questionLink: {
            questionName: "Range Sum Query - Mutable",
            url: "https://leetcode.com/problems/range-sum-query-mutable/",
          },
          similarQuestions: [
            {
              questionName: "BIT with Range Updates",
              url: "https://www.geeksforgeeks.org/binary-indexed-tree-range-updates-point-queries/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Advanced Tree Algorithms",
      problems: [
        {
          name: "Binary Lifting for LCA",
          description:
            "Preprocess a tree to answer Lowest Common Ancestor (LCA) queries in O(log n) time. This involves creating a table up[i][j] that stores the 2^j-th ancestor of node i.",
          exampleTestCase: {
            input: "A tree and two nodes u, v.",
            output: "The LCA of u and v.",
          },
          followUp: [
            "After preprocessing, how do you use the up table to find the LCA? Explain the steps: bring nodes to the same depth, then binary lift them upwards simultaneously until their parents are the same.",
            "How can you use the same binary lifting table to find the distance between two nodes u and v?",
          ],
          topicHints: [
            "Binary Lifting",
            "LCA",
            "Dynamic Programming",
            "Tree Preprocessing",
            "DFS",
          ],
          tags: ["Tree", "LCA", "Binary Lifting", "DP"],
          hints: [
            "First, run a DFS from the root to compute the depth of every node and the immediate parent of every node (up[i][0]).",
            "Build the binary lifting table up[i][j] using dynamic programming. The 2^j-th ancestor of i is the 2^(j-1)-th ancestor of its 2^(j-1)-th ancestor.",
            "To find LCA(u, v), first bring the deeper node up until both nodes are at the same depth.",
            "If they are now the same node, that's the LCA. Otherwise, lift both nodes up simultaneously by powers of 2 (from largest to smallest) as long as their ancestors are not the same.",
            "The LCA is the parent of the final nodes you reach after the simultaneous lifting.",
          ],
          questionLink: {
            questionName: "LCA using Binary Lifting",
            url: "https://www.geeksforgeeks.org/lca-using-binary-lifting/",
          },
          similarQuestions: [
            {
              questionName: "Kth Ancestor of a Tree Node",
              url: "https://leetcode.com/problems/kth-ancestor-of-a-tree-node/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Heavy-Light Decomposition",
          description:
            "Decompose a tree into a set of vertex-disjoint paths (heavy paths) in such a way that a path from any node to the root will cross at most O(log n) light paths. This allows path queries to be answered efficiently using a data structure like a Segment Tree on the linearized paths.",
          exampleTestCase: {
            input:
              "A tree with values on nodes/edges. A query for the max value on the path between nodes u and v.",
            output: "The maximum value on the path.",
          },
          followUp: [
            "What defines a 'heavy edge' versus a 'light edge'? How does this decomposition guarantee the O(log n) path-crossing property?",
            "Explain how you would structure the Segment Tree to handle queries on edge weights instead of node values.",
          ],
          topicHints: [
            "Heavy-Light Decomposition (HLD)",
            "Segment Tree",
            "DFS",
            "LCA",
            "Tree Algorithms",
          ],
          tags: ["Tree", "Heavy-Light Decomposition", "Segment Tree"],
          hints: [
            "The algorithm has two main DFS passes. The first DFS computes the subtree size for every node.",
            "Based on subtree sizes, for each node, identify its 'heavy child' - the child whose subtree is the largest. The edge connecting a node to its heavy child is a 'heavy edge'. All other edges are 'light edges'.",
            "The second DFS decomposes the tree into 'heavy paths' (chains of connected heavy edges). It also linearizes the tree into an array that can be used by a data structure like a Segment Tree.",
            "To query the path between u and v, find their LCA. Then, query the segments corresponding to the path from u to LCA and v to LCA. You repeatedly query the heavy path the current node is on, then jump up to the parent of that path's head via a light edge, until you reach the LCA's path.",
          ],
          questionLink: {
            questionName: "Heavy-Light Decomposition",
            url: "https://www.geeksforgeeks.org/heavy-light-decomposition/",
          },
          similarQuestions: [
            {
              questionName: "Heavy-Light Decomposition (Codeforces EDU)",
              url: "https://codeforces.com/edu/course/2/lesson/7",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Centroid Decomposition",
          description:
            "Decompose a tree by recursively finding its centroid (a node whose removal splits the tree into subtrees of size at most n/2), making it the root of a 'centroid tree,' and then decomposing the remaining subtrees. This is useful for problems involving paths.",
          exampleTestCase: {
            input:
              "A tree. A query to count pairs of nodes (u, v) with distance(u, v) <= K.",
            output: "The total count of such pairs.",
          },
          followUp: [
            "Why is the height of the resulting centroid tree guaranteed to be O(log n)?",
            "How does this 'divide and conquer on trees' approach help in solving problems like counting paths of a certain length?",
          ],
          topicHints: [
            "Centroid Decomposition",
            "Divide and Conquer",
            "DFS",
            "Tree Algorithms",
          ],
          tags: ["Tree", "Centroid Decomposition", "Divide and Conquer"],
          hints: [
            "A centroid of a tree is a node that, if removed, splits the tree into a forest where each resulting subtree has at most n/2 nodes.",
            "The algorithm is recursive: 1. Find the centroid of the current tree. 2. Process all paths that pass through the centroid. 3. For each subtree formed by removing the centroid, recursively call the decomposition algorithm.",
            "To find the centroid, first run a DFS to find subtree sizes. Then run another DFS; a node u is a centroid if for all its children v, size(v) <= n/2 and size(parent_tree) - size(u) <= n/2.",
            "For the example problem (counting paths), after finding the centroid c, you run a DFS from c to find all path lengths from c. Then, you can combine these path lengths to count pairs. You must subtract pairs that are entirely within one of the subtrees, which will be counted in the recursive calls.",
          ],
          questionLink: {
            questionName: "Centroid Decomposition of Tree",
            url: "https://www.geeksforgeeks.org/centroid-decomposition-of-tree/",
          },
          similarQuestions: [
            {
              questionName: "Xenia and Tree (Codeforces)",
              url: "https://codeforces.com/problemset/problem/342/E",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Link-Cut Trees",
          description:
            "Implement a Link-Cut Tree (LCT), a data structure that maintains a forest of rooted trees and supports operations like adding an edge (link), removing an edge (cut), and querying information about the path between two nodes (e.g., path sum/min/max).",
          exampleTestCase: {
            input:
              "Operations: link(u, v), cut(u), path_query(x, y) on a dynamic graph.",
            output:
              "The results of the queries on the changing tree structure.",
          },
          followUp: [
            "LCTs represent a tree as a collection of disjoint paths using splay trees. What is the high-level idea behind the access(u) operation?",
            "What makes LCTs so powerful for dynamic connectivity problems on trees?",
          ],
          topicHints: [
            "Link-Cut Tree (LCT)",
            "Splay Tree",
            "Dynamic Connectivity",
            "Data Structures Design",
            "Amortized Analysis",
          ],
          tags: ["Tree", "Link-Cut Tree", "Splay Tree", "Data Structures"],
          hints: [
            "LCTs represent a forest of trees. Each tree is decomposed into disjoint 'preferred paths'.",
            "Each preferred path is stored in a self-balancing binary search tree, like a Splay Tree, ordered by depth.",
            "The fundamental operation is access(u). This operation restructures the representation so that the path from the root of the tree containing u to u itself becomes a single preferred path (a single splay tree).",
            "link(u, v) is implemented by making u a child of v. This involves an access(u) and an access(v). cut(u) disconnects u from its parent. path_query(u, v) can be done after making v the root and performing access(u).",
          ],
          questionLink: {
            questionName: "Link-Cut Tree | Set 1 (Introduction)",
            url: "https://www.geeksforgeeks.org/link-cut-tree-set-1-introduction/",
          },
          similarQuestions: [
            {
              questionName: "Dynamic Connectivity Problem (Codeforces)",
              url: "https://codeforces.com/problemset/problem/117/D",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Euler Tour Technique",
          description:
            "Convert tree problems into array problems by performing an Euler tour (or DFS traversal) of the tree. This tour records the entry and exit time for each node, effectively 'flattening' the tree into an array where each subtree corresponds to a contiguous subarray.",
          exampleTestCase: {
            input:
              "A tree with values at nodes. A query to find the sum of values in the subtree of node u.",
            output:
              "The subtree sum, found by querying a range in the flattened array.",
          },
          followUp: [
            "How can you use the entry and exit times from an Euler tour to determine if node u is an ancestor of node v?",
            "There's another variant of Euler tour where you record the node every time you pass it (both going down and coming up). How can this variant be used to solve LCA problems?",
          ],
          topicHints: [
            "Euler Tour",
            "DFS",
            "Tree Flattening",
            "Segment Tree",
            "Fenwick Tree",
          ],
          tags: ["Tree", "Euler Tour", "DFS", "Segment Tree"],
          hints: [
            "Perform a DFS traversal of the tree. Maintain a global timer. When you first visit a node u, record its entry_time. When you are finished visiting all of u's children and are about to return, record its exit_time.",
            "Create a 'flattened' array where the value of node u is placed at the position corresponding to its entry_time.",
            "The key insight is that all nodes in the subtree of u will have entry times between entry_time[u] and exit_time[u].",
            "Therefore, a subtree query on node u becomes a range query on the flattened array from index entry_time[u] to exit_time[u]. This can be solved efficiently with a Fenwick Tree or Segment Tree.",
          ],
          questionLink: {
            questionName: "Euler Tour of a Tree",
            url: "https://www.geeksforgeeks.org/euler-tour-of-a-tree/",
          },
          similarQuestions: [
            {
              questionName: "Various Tree Algorithms (Codeforces Blog)",
              url: "https://codeforces.com/blog/entry/18051",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Tree Isomorphism",
          description:
            "Given two trees, determine if they are isomorphic, meaning they are structurally identical, regardless of node labels. One tree can be transformed into the other by swapping the left and right children of any number of nodes.",
          exampleTestCase: {
            input: "tree1 = [1, 2, 3], tree2 = [4, 5, 6]",
            output: "true",
          },
          followUp: [
            "A common approach is to find a canonical representation (e.g., a unique string) for each tree. Explain how you can generate such a string recursively for a rooted tree. How do you handle unrooted trees?",
            "Can this problem be solved with tree hashing instead of string manipulation?",
          ],
          topicHints: [
            "Tree Hashing",
            "Canonical Representation",
            "Recursion",
            "Graph Theory",
            "String",
          ],
          tags: ["Tree", "Graph", "Hashing", "String"],
          hints: [
            "The goal is to find a 'canonical representation' (e.g., a unique string) for each tree. If the canonical strings are identical, the trees are isomorphic.",
            "For a rooted tree, you can define this representation recursively. The string for a node is '(' + (string for left child) + ')' + '(' + (string for right child) + ')'.",
            "To make it canonical, you must always place the lexicographically smaller child string before the larger one before concatenating.",
            "For unrooted trees, the problem is harder. You need to find the 'center' or 'bicenter' of the tree and root the tree there to generate the canonical string. A tree has one center or two adjacent centers.",
          ],
          questionLink: {
            questionName: "Tree Isomorphism Problem",
            url: "https://www.geeksforgeeks.org/tree-isomorphism-problem/",
          },
          similarQuestions: [
            {
              questionName: "Same Tree",
              url: "https://leetcode.com/problems/same-tree/",
            },
            {
              questionName: "Symmetric Tree",
              url: "https://leetcode.com/problems/symmetric-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "LCA using Euler Tour + RMQ",
          description:
            "Solve the Lowest Common Ancestor (LCA) problem by reducing it to a Range Minimum Query (RMQ) problem. This involves performing an Euler tour, storing the depth of each visited node in an array, and then using a Sparse Table or Segment Tree to find the node with the minimum depth in the range between the first occurrences of the two query nodes.",
          exampleTestCase: {
            input: "A tree and two nodes u, v.",
            output: "The LCA of u and v.",
          },
          followUp: [
            "Compare this approach to Binary Lifting for LCA. What are the trade-offs in terms of preprocessing time, query time, and implementation complexity?",
            "Why does finding the minimum depth in the Euler tour between u and v correctly identify the LCA?",
          ],
          topicHints: [
            "LCA",
            "Euler Tour",
            "Range Minimum Query (RMQ)",
            "Sparse Table",
            "DFS",
          ],
          tags: ["Tree", "LCA", "Euler Tour", "RMQ", "Sparse Table"],
          hints: [
            "Perform an Euler tour where you record each node every time you pass it (down and up). You will have a tour of length 2n-1.",
            "Create two arrays: one with the nodes in the order of the tour (tour_nodes), and another with their corresponding depths (tour_depths). Also, record the index of the *first* time each node appears in the tour.",
            "The key insight: the LCA of nodes u and v is the node with the minimum depth in the tour between the first occurrence of u and the first occurrence of v.",
            "This reduces the problem to finding the minimum value in a range of the tour_depths array. This is a classic Range Minimum Query (RMQ) problem.",
            "Since the array is static, RMQ can be solved very efficiently (O(1) per query) after an O(n log n) preprocessing step using a Sparse Table.",
          ],
          questionLink: {
            questionName: "Find LCA in Binary Tree using RMQ",
            url: "https://www.geeksforgeeks.org/find-lca-in-binary-tree-using-rmq/",
          },
          similarQuestions: [
            {
              questionName: "Lowest Common Ancestor of a Binary Tree",
              url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Sum of Distances in Tree",
          description:
            "Given a connected tree with n nodes, return an array answer of length n where answer[i] is the sum of the distances between the i-th node in the tree and all other nodes.",
          exampleTestCase: {
            input: "n = 6, edges = [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]]",
            output: "[8, 12, 6, 10, 10, 10]",
          },
          followUp: [
            "This technique is often called 'rerooting' or 'DP on trees'. Explain the recurrence used in the second DFS to calculate answer[child] based on answer[parent].",
            "What would happen if the graph had cycles? Why is the tree structure essential for this two-pass DFS approach?",
          ],
          topicHints: [
            "DFS",
            "Dynamic Programming on Trees",
            "Rerooting Technique",
            "Graph",
          ],
          tags: ["Tree", "Graph", "DFS", "DP"],
          hints: [
            "A naive approach of running a BFS/DFS from every node to calculate all distances would be O(n^2), which is too slow.",
            "This can be solved with two DFS traversals. The first is a post-order traversal (from children to parent).",
            "In the first DFS, for each node u, calculate two things: count[u] (the number of nodes in its subtree, including itself) and res[u] (the sum of distances from u to all other nodes in its own subtree). res[u] can be calculated from the res and count values of its children.",
            "The second DFS is a pre-order traversal (from parent to children). It uses the results from the first DFS to calculate the final answer for each node.",
            "For the second DFS, when moving from a parent p to a child c, the answer for c can be derived from the answer for p. The distances to nodes in c's subtree decrease by 1, and the distances to nodes outside c's subtree increase by 1.",
          ],
          questionLink: {
            questionName: "Sum of Distances in Tree",
            url: "https://leetcode.com/problems/sum-of-distances-in-tree/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Height Trees",
              url: "https://leetcode.com/problems/minimum-height-trees/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
        },
        {
          name: "Maximum Genetic Difference Query",
          description:
            "You are given a tree representing a family hierarchy and a set of queries. Each query consists of a node u and a value v. For each query, you need to find a node x on the path from the root to u that maximizes the XOR value x.val XOR v.",
          exampleTestCase: {
            input: "parents = [-1, 0, 0, 2], queries = [[3, 2], [1, 2]]",
            output: "[3, 2]",
          },
          followUp: [
            "Explain how an offline approach works: traverse the tree with DFS, and at each node u, answer all queries related to u by using a Trie that contains the values of all nodes currently in the DFS path.",
            "Why is it necessary to remove a node's value from the Trie upon exiting its DFS call?",
          ],
          topicHints: [
            "DFS",
            "Trie",
            "Bit Manipulation",
            "Offline Queries",
            "Tree",
          ],
          tags: ["Tree", "Trie", "DFS", "Bit Manipulation", "Offline Queries"],
          hints: [
            "An online approach (answering each query independently) would be slow. An offline approach is better.",
            "Group the queries by their node u. You can use an adjacency list for this.",
            "The problem combines a tree traversal with the 'Maximum XOR' problem. This suggests using a Trie on binary representations of the node values.",
            "Perform a single DFS on the tree. When you enter a node u, insert its value into the binary Trie. Then, for all queries associated with node u, use the Trie to find the maximum XOR value.",
            "After processing the queries for u and visiting all of its children, you must *remove* u's value from the Trie before backtracking to its parent. This ensures the Trie only ever contains values from the current path from the root.",
          ],
          questionLink: {
            questionName: "Maximum Genetic Difference Query",
            url: "https://leetcode.com/problems/maximum-genetic-difference-query/",
          },
          similarQuestions: [
            {
              questionName: "Maximum XOR of Two Numbers in an Array",
              url: "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Additional Range Query Structures",
      problems: [
        {
          name: "Sparse Table for Range Minimum Query",
          description:
            "Build a Sparse Table to answer static (the array does not change) Range Minimum Queries (RMQ) in O(1) time after an O(n log n) preprocessing step.",
          exampleTestCase: {
            input:
              "array = [7, 2, 3, 0, 5, 10, 3, 12, 18]. Operations: Preprocess, then query(1, 4).",
            output: "0",
          },
          followUp: [
            "A sparse table st[i][j] stores the minimum in the range starting at i of length 2^j. How do you use this table to answer a query for an arbitrary range [L, R] in O(1)?",
            "Why does this O(1) query technique work for min and max but not for sum? (Hint: consider the effect of the overlapping ranges).",
          ],
          topicHints: [
            "Sparse Table",
            "Dynamic Programming",
            "Range Minimum Query (RMQ)",
            "Bit Manipulation",
          ],
          tags: ["Sparse Table", "DP", "RMQ"],
          hints: [
            "A Sparse Table is a 2D array, let's call it st, where st[i][j] stores the answer (e.g., minimum) for the range starting at index i with length 2^j.",
            "You can build this table using dynamic programming. st[i][0] is just the array element array[i]. st[i][j] can be computed by taking the minimum of st[i][j-1] and st[i + 2^(j-1)][j-1].",
            "To answer a query for an arbitrary range [L, R], you need to find the largest power of 2, let's say 2^j, that is less than or equal to the range length R - L + 1.",
            "The trick for O(1) queries is that any range [L, R] can be fully covered by two (possibly overlapping) ranges of length 2^j. The answer is the minimum of st[L][j] and st[R - 2^j + 1][j].",
          ],
          questionLink: {
            questionName: "Sparse Table",
            url: "https://www.geeksforgeeks.org/sparse-table/",
          },
          similarQuestions: [
            {
              questionName: "Range Minimum Query (Codeforces EDU)",
              url: "https://codeforces.com/edu/course/2/lesson/4/practice/1",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Square Root Decomposition",
          description:
            "A technique to answer range queries on an array by dividing it into blocks of size sqrt(n). Queries that span entire blocks can use precomputed block values, and queries that are partially inside blocks handle those elements individually. This provides a trade-off, with O(sqrt(n)) time for both updates and queries.",
          exampleTestCase: {
            input:
              "array = [1, 2, 3, 4, 5, 6, 7, 8, 9], block size = 3. query(1, 7) (sum).",
            output:
              "The query would handle element at index 1 individually, use the precomputed sum for the block {3, 4, 5}, and handle elements at 6 and 7 individually.",
          },
          followUp: [
            "Compare SQRT Decomposition with Segment Trees. In what scenarios might SQRT Decomposition be easier to implement or more flexible, despite its worse time complexity?",
            "How would you handle point updates with this technique?",
          ],
          topicHints: ["SQRT Decomposition", "Range Queries", "Array"],
          tags: ["SQRT Decomposition", "Array"],
          hints: [
            "Divide the original array of size n into sqrt(n) blocks, each of size sqrt(n).",
            "Precompute the answer for each block (e.g., the sum of all elements in the block) and store it in a separate array of size sqrt(n).",
            "To answer a query for a range [L, R], the range will cover some elements in a partial block at the start, some number of full blocks in the middle, and some elements in a partial block at the end.",
            "Iterate through the elements in the partial start and end blocks. For the full blocks in between, simply use their precomputed values.",
          ],
          questionLink: {
            questionName: "SQRT Decomposition Technique",
            url: "https://www.geeksforgeeks.org/sqrt-decomposition-technique-set-1-introduction/",
          },
          similarQuestions: [
            {
              questionName: "Range Sum Queries (Codeforces EDU)",
              url: "https://codeforces.com/edu/course/2/lesson/7/practice/1",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Mo's Algorithm for Offline Range Queries",
          description:
            "An offline algorithm for answering range queries. It reorders the queries in a specific way (based on SQRT decomposition blocks) so that the 'active range' [L, R] can be shifted from one query to the next with a minimal number of additions/removals, leading to an overall complexity of O((N+Q)sqrt(N)).",
          exampleTestCase: {
            input:
              "An array and a set of range queries (e.g., count distinct elements in range).",
            output:
              "The answers to all queries (not necessarily in the original order).",
          },
          followUp: [
            "Why is it crucial that Mo's algorithm works only for offline queries?",
            "What properties must the query have for Mo's algorithm to be applicable? (Hint: you must be able to easily add and remove elements from your answer state).",
          ],
          topicHints: [
            "Mo's Algorithm",
            "Offline Queries",
            "SQRT Decomposition",
            "Array",
          ],
          tags: ["Mo's Algorithm", "Offline Queries", "SQRT Decomposition"],
          hints: [
            "Mo's algorithm only works if you can process all queries 'offline' (i.e., you have all queries beforehand).",
            "The core idea is to intelligently reorder the queries to minimize the total movement of the left and right pointers of your 'active window'.",
            "The sorting strategy is key. Divide the array into sqrt(n) blocks. Sort the queries first by the block index of their left pointer, and then for queries in the same block, sort by their right pointer.",
            "Maintain a current active range [current_L, current_R]. To answer the next query [next_L, next_R], simply extend or shrink the current window one element at a time until it matches the new query's range, updating your answer state (e.g., frequency map) with each addition/removal.",
          ],
          questionLink: {
            questionName: "Mo's Algorithm",
            url: "https://www.geeksforgeeks.org/mos-algorithm-query-square-root-decomposition-set-1-introduction/",
          },
          similarQuestions: [
            {
              questionName: "D. Powerful array (Codeforces)",
              url: "https://codeforces.com/problemset/problem/86/D",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Online Majority Element In Subarray",
          description:
            "Design a data structure that can find the majority element in a given subarray [L, R] in sub-linear time. A majority element appears more than (R - L + 1) / 2 times.",
          exampleTestCase: {
            input:
              "array = [1, 1, 2, 1, 3, 1], query(0, 3) (subarray is [1, 1, 2, 1]).",
            output: "1",
          },
          followUp: [
            "At each node in the Segment Tree, what information would you need to store to be able to 'merge' the results from two child nodes and find the majority element for the parent's range?",
            "Can this problem be solved with SQRT Decomposition? What would you precompute for each block?",
          ],
          topicHints: [
            "Segment Tree",
            "Merge Logic",
            "Boyer-Moore Voting Algorithm",
            "Data Structures Design",
          ],
          tags: ["Segment Tree", "Design", "Hard"],
          hints: [
            "A key property is that if a range [L, R] has a majority element x, then x must also be the majority element of at least one of its two halves. This is not quite right, but it points towards a merge-style data structure.",
            "Consider a Segment Tree. What information would a node need to store to solve this?",
            "Each node in the Segment Tree can store a 'candidate' majority element for its range and the 'margin' of that candidate (its count minus the count of all other elements).",
            "The merge logic is non-trivial. When merging two children nodes, the new candidate for the parent node will be the candidate from one of the children. You can determine which one by comparing their margins.",
            "After finding a candidate for the query range [L, R] from the Segment Tree, you must perform a final verification step (e.g., using binary search on a precomputed list of indices for that candidate value) to count its true frequency in [L, R] and confirm it's a majority.",
          ],
          questionLink: {
            questionName: "Majority element in a range",
            url: "https://www.geeksforgeeks.org/majority-element-in-a-range/",
          },
          similarQuestions: [
            {
              questionName: "Majority Element",
              url: "https://leetcode.com/problems/majority-element/",
            },
          ],
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
        },
      ],
    },
    {
      name: "Huffman Coding & Compression Trees",
      problems: [
        {
          name: "Huffman Coding Implementation",
          description:
            "Implement the Huffman coding algorithm for text compression. This involves building a Huffman Tree from character frequencies, generating prefix-free codes for each character, and then encoding a given text into a binary string.",
          exampleTestCase: {
            input: 'text = "this is an example of a huffman tree"',
            output:
              "A map of characters to their binary codes (e.g., {'a': '01', ' ': '111', ...}) and the final encoded binary string.",
          },
          followUp: [
            "Why is it guaranteed that no Huffman code for one character will be a prefix of the code for another character? How does the tree structure ensure this?",
            "What is the compression ratio for a string with all unique characters versus a string with highly skewed character frequencies?",
          ],
          topicHints: [
            "Greedy Algorithm",
            "Priority Queue",
            "Heap",
            "Tree",
            "Compression",
            "String",
          ],
          tags: ["Greedy", "Heap", "Tree", "String"],
          hints: [
            "First, count the frequency of each character in the input text.",
            "Use a min-priority queue to build the Huffman Tree. Create a leaf node for each character with its frequency and insert it into the priority queue.",
            "While there is more than one node in the queue, extract the two nodes with the smallest frequencies.",
            "Create a new internal node whose frequency is the sum of the two extracted nodes' frequencies. Make the two extracted nodes its children. Insert this new internal node back into the priority queue.",
            "Once the tree is built (only one node remains in the queue), traverse it with DFS to generate the binary codes for each character (e.g., going left is '0', right is '1').",
          ],
          questionLink: {
            questionName: "Huffman Coding | Greedy Algo-3",
            url: "https://www.geeksforgeeks.org/huffman-coding-greedy-algo-3/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Cost to Connect Sticks",
              url: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Build Huffman Tree",
          description:
            "Given a set of characters and their frequencies, build the optimal Huffman Tree. The algorithm involves creating a leaf node for each character and then repeatedly extracting the two nodes with the minimum frequency from a priority queue, merging them into a new internal node, and inserting the new node back into the queue.",
          exampleTestCase: {
            input:
              "chars = ['a', 'b', 'c', 'd', 'e'], freq = [5, 9, 12, 13, 16]",
            output: "The root node of the constructed Huffman Tree.",
          },
          followUp: [
            "Prove that the Huffman algorithm creates an optimal prefix code. (Hint: use a proof by contradiction, assuming a different tree is optimal).",
            "What is the time complexity of building the Huffman tree for n unique characters?",
          ],
          topicHints: ["Greedy Algorithm", "Priority Queue", "Heap", "Tree"],
          tags: ["Greedy", "Heap", "Tree"],
          hints: [
            "This problem focuses on just the tree-building part of Huffman coding.",
            "A min-priority queue is the central data structure.",
            "The items in the priority queue will be tree nodes, prioritized by their frequency.",
            "The process is iterative: pull two, merge, push one back. This continues until the priority queue has exactly one item, which is the root of the complete Huffman Tree.",
          ],
          questionLink: {
            questionName: "Huffman Coding in C",
            url: "https://www.geeksforgeeks.org/c/huffman-coding-in-c/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Cost to Connect Sticks",
              url: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Huffman Encoding and Decoding",
          description:
            "Implement both the encoding and decoding processes. Encoding involves traversing the Huffman tree to find the code for each character. Decoding involves traversing the tree from the root according to the bits in the encoded stream until a leaf node is reached.",
          exampleTestCase: {
            input: 'A Huffman Tree and an encoded string like "10110010".',
            output: "The original decoded text.",
          },
          followUp: [
            "To decode a message, you need the Huffman Tree. How would you typically store the tree structure itself as part of the compressed file header so a decoder can rebuild it?",
            "What are the potential issues with implementing decoding? (e.g., handling an incomplete final byte, malformed input).",
          ],
          topicHints: [
            "Tree Traversal",
            "Bit Manipulation",
            "Greedy",
            "String",
            "HashMap",
          ],
          tags: ["Tree", "String", "Greedy"],
          hints: [
            "For encoding, first build the code table by traversing the Huffman tree. A recursive DFS can build a map from character to its binary string code.",
            "Once you have the code map, iterate through the original text and append the corresponding code for each character to a string builder.",
            "For decoding, you don't use the code map. You use the tree directly.",
            "Start at the root of the Huffman tree. Read the encoded string bit by bit. If the bit is '0', go to the left child; if it's '1', go to the right child.",
            "When you reach a leaf node, you have decoded one character. Append it to your result, and then return to the root of the tree to start decoding the next character.",
          ],
          questionLink: {
            questionName: "Huffman Decoding",
            url: "https://www.geeksforgeeks.org/huffman-decoding/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
        },
        {
          name: "Optimal Merge Pattern",
          description:
            "Given n files with different computation times (or sizes), find the minimum cost to merge them all into a single file. The cost of merging two files is the sum of their sizes. This problem is analogous to building a Huffman tree.",
          exampleTestCase: {
            input: "file_sizes = [2, 3, 4, 5, 6]",
            output: "The minimum total cost of merging.",
          },
          followUp: [
            "Explain why the greedy strategy of always merging the two smallest available files results in the globally optimal (minimum) total cost.",
            "This is structurally identical to another problem in this list. Which one?",
          ],
          topicHints: ["Greedy Algorithm", "Priority Queue", "Heap"],
          tags: ["Greedy", "Heap", "Priority Queue"],
          hints: [
            "This is a classic greedy problem. To minimize the total cost, you should always merge the two smallest available files at each step.",
            "Why? Because smaller files, if merged early, contribute their size to fewer subsequent merge costs. Larger files should be merged as late as possible.",
            "A min-priority queue is the perfect data structure to keep track of the 'smallest available files'.",
            "Insert all file sizes into the priority queue. While the queue has more than one element, extract the two smallest sizes, add them together to get the merge cost, and then insert the new (merged) file size back into the queue. Accumulate the merge costs at each step.",
          ],
          questionLink: {
            questionName: "Optimal File Merge Patterns",
            url: "https://www.geeksforgeeks.org/optimal-file-merge-patterns/",
          },
          similarQuestions: [
            {
              questionName: "Minimum Cost to Connect Sticks",
              url: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Minimum Cost to Connect Ropes",
          description:
            "You are given an array of integers ropes where ropes[i] is the length of the i-th rope. You need to connect all the ropes into one rope. The cost of connecting two ropes is their sum. Return the minimum cost to connect all the ropes.",
          exampleTestCase: {
            input: "ropes = [4, 3, 2, 6]",
            output: "29 (Cost = (2+3) + (4+5) + (6+9) = 5 + 9 + 15 = 29).",
          },
          followUp: [
            "What is the time and space complexity of the solution using a min-heap, and why is a heap the ideal data structure for this problem?",
            "What would be the cost if you connected the ropes in a different order, for example, always connecting the first two in the list? Demonstrate with an example why this is not optimal.",
          ],
          topicHints: ["Greedy Algorithm", "Priority Queue", "Heap", "Array"],
          tags: ["Greedy", "Heap", "Priority Queue"],
          hints: [
            "This problem is a direct application of the greedy strategy seen in Huffman coding and optimal merge patterns.",
            "To minimize the total cost, you should always connect the two shortest available ropes.",
            "Use a min-priority queue (min-heap) to efficiently find the two shortest ropes at any given time.",
            "Add all rope lengths to the min-heap. While there is more than one rope in the heap, remove the two smallest, add their lengths to the total cost, and insert their sum (the new combined rope) back into the heap.",
          ],
          questionLink: {
            questionName: "Minimum Cost to Connect Sticks",
            url: "https://leetcode.com/problems/minimum-cost-to-connect-sticks/",
          },
          similarQuestions: [],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
    {
      name: "Tree Modification Problems",
      problems: [
        {
          name: "Trim a Binary Search Tree",
          description:
            "Given the root of a BST and two integers low and high, trim the tree so that all its elements lie in the range [low, high]. The relative structure of the remaining nodes should be preserved.",
          exampleTestCase: {
            input:
              "root = [3, 0, 4, null, 2, null, null, 1], low = 1, high = 3",
            output: "[3, 2, null, 1]",
          },
          followUp: [
            "The recursive solution is clean. Can you describe an iterative approach? What data structures might you need?",
            "What is the time and space complexity of the recursive solution?",
          ],
          topicHints: [
            "Recursion",
            "BST Properties",
            "Tree Modification",
            "DFS",
          ],
          tags: ["Tree", "BST", "Recursion", "DFS"],
          hints: [
            "This can be solved with a clean recursive DFS.",
            "Consider the current node's value. If node.val > high, then the node itself and its entire right subtree are too large. The answer must be in the left subtree. So, return the result of trimming the left subtree.",
            "Similarly, if node.val < low, then the node and its entire left subtree are too small. The answer must be in the right subtree. So, return the result of trimming the right subtree.",
            "If node.val is within the range [low, high], then this node is part of the final tree. You need to recursively trim its left and right children and attach the results to the current node's left and right pointers. Then, return the current node.",
          ],
          questionLink: {
            questionName: "Trim a Binary Search Tree",
            url: "https://leetcode.com/problems/trim-a-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Delete Node in a BST",
              url: "https://leetcode.com/problems/delete-node-in-a-bst/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
        {
          name: "Recover Binary Search Tree",
          description:
            "You are given the root of a BST where the values of exactly two nodes have been swapped by mistake. Recover the tree without changing its structure.",
          exampleTestCase: {
            input: "root = [1, 3, null, null, 2] (3 and 1 are swapped)",
            output: "[3, 1, null, null, 2] (The corrected tree).",
          },
          followUp: [
            "The O(n) space solution involves an in-order traversal to find the two swapped nodes. How can you solve this with O(1) extra space (excluding the recursion stack)? (Hint: Morris Traversal).",
            "What if three nodes were cyclically swapped (A->B, B->C, C->A)? Would the same approach work?",
          ],
          topicHints: [
            "In-order Traversal",
            "DFS",
            "Morris Traversal",
            "BST Properties",
            "Tree",
          ],
          tags: ["Tree", "BST", "DFS", "In-order Traversal"],
          hints: [
            "An in-order traversal of a valid BST yields a sorted sequence of numbers.",
            "If two elements in a sorted sequence are swapped, how can you identify them? For example, in [1, 5, 3, 4, 2, 6], the swapped elements are 5 and 2. Notice the violations of the sorted order: 5 > 3 and 4 > 2.",
            "Perform an in-order traversal of the given tree. Keep track of the previously visited node. You are looking for the one or two places where previous.val > current.val.",
            "The first swapped node is the previous node in the first violation. The second swapped node is the current node in the second violation. (If there's only one violation, the two swapped nodes are adjacent).",
            "After the traversal identifies the two nodes, simply swap their values.",
          ],
          questionLink: {
            questionName: "Recover Binary Search Tree",
            url: "https://leetcode.com/problems/recover-binary-search-tree/",
          },
          similarQuestions: [
            {
              questionName: "Validate Binary Search Tree",
              url: "https://leetcode.com/problems/validate-binary-search-tree/",
            },
          ],
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
        },
      ],
    },
  ],
};
