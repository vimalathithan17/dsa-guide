export const computationalData = {
  section: "dsa",
  supercategory: "Core Concepts",
  category: "Computational Geometry",
  description: "Algorithms for geometric problems.",
  tips: [
    "Know how to represent points, lines, and polygons.",
    "The cross product is useful for determining orientation and calculating area.",
  ],
  problems: [
    {
      name: "Convex Hull (Graham Scan)",
      description:
        "Find the convex hull of a set of n points using the Graham scan algorithm. This algorithm sorts the points by polar angle with respect to a pivot point, then uses a stack to build the hull.",
      exampleTestCase: {
        input:
          "points = [[0, 3], [1, 1], [2, 2], [4, 4], [0, 0], [1, 2], [3, 1], [3, 3]]",
        output: "[[0, 0], [3, 1], [4, 4], [0, 3]]",
      },
      hints: [
        "The first step is to find a starting point. A reliable choice is the point with the lowest y-coordinate. If there's a tie, choose the one with the lowest x-coordinate among them. This point is guaranteed to be on the convex hull.",
        "After finding the pivot, sort all other points based on the polar angle they make with it. You can use `atan2(y, x)` for this, but a more robust method that avoids floating-point issues is to use the cross product to compare angles without calculating them.",
        "Process the sorted points one by one, maintaining a stack of points that form the current hull. For each new point, check the orientation formed by the top two points on the stack and the new point. If it makes a non-left turn (i.e., straight or right), the top point of the stack is inside the new hull and should be popped. Repeat until a left turn is made, then push the new point onto the stack.",
      ],
      followUp: [
        "How would you handle collinear points? Does the standard Graham scan algorithm include them in the hull, and how could you modify it to exclude them?",
        "What is the time complexity of Graham Scan, and what is the bottleneck operation?",
      ],
      topicHints: [
        "Graham Scan",
        "Polar Angle Sorting",
        "Cross Product",
        "Stack",
        "Sorting",
        "Geometric Algorithms",
      ],
      tags: ["Computational Geometry", "Sorting", "Stacks & Queues", "Arrays"],
      questionLink: {
        questionName: "Convex Hull",
        url: "https://www.geeksforgeeks.org/problems/convex-hull/0",
      },
      similarQuestions: [
        {
          questionName: "Professor's task",
          url: "https://codeforces.com/problemset/problem/70/D",
        },
        {
          questionName: "Erect the Fence",
          url: "https://leetcode.com/problems/erect-the-fence/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
    {
      name: "Convex Hull (Andrew's Algorithm / Monotone Chain)",
      description:
        "Find the convex hull of a set of n points using Andrew's Algorithm (also known as the Monotone Chain algorithm). This method sorts points lexicographically and builds the upper and lower hulls separately.",
      exampleTestCase: {
        input: "points = [[1,1],[2,2],[2,0],[2,4],[3,3],[4,2]]",
        output: "[[1,1],[2,0],[4,2],[3,3],[2,4]]",
      },
      hints: [
        "The core idea is to build the upper and lower hulls of the point set separately. Start by sorting all points lexicographically (first by x-coordinate, then by y-coordinate).",
        "To build the lower hull, iterate through the sorted points and maintain a list of hull points. Use the cross product to ensure that you are only adding points that maintain a 'right turn' or convex shape. If adding a new point creates a 'left turn' with the previous two points, the last point added to the hull is concave and must be removed.",
        "Build the upper hull similarly by iterating through the points in reverse order. Combine the upper and lower hulls (removing duplicate start/end points) to get the final convex hull.",
      ],
      followUp: [
        "Compare the time complexity and implementation complexity of Andrew's Algorithm versus Graham Scan. In what scenarios might one be preferred over the other?",
        "Why is it necessary to sort the points lexicographically before building the hulls? What would happen if you sorted them only by x-coordinate?",
      ],
      topicHints: [
        "Monotone Chain",
        "Convex Hull",
        "Cross Product",
        "Sorting",
        "Lexicographic Sorting",
        "Geometric Algorithms",
      ],
      tags: ["Computational Geometry", "Sorting", "Arrays"],
      questionLink: {
        questionName: "Erect the Fence",
        url: "https://leetcode.com/problems/erect-the-fence/",
      },
      similarQuestions: [
        {
          questionName: "Convex Hull",
          url: "https://www.geeksforgeeks.org/problems/convex-hull/0",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Common Pattern",
    },
    {
      name: "Line Segment Intersection",
      description:
        "Write a function to determine if two line segments intersect. The segments are defined by their endpoints, (p₁, q₁) and (p₂, q₂).",
      exampleTestCase: {
        input: "p₁ = (1, 1), q₁ = (10, 1), p₂ = (1, 2), q₂ = (10, 2)",
        output: "false",
      },
      hints: [
        "The problem can be broken down into two main cases: the general case (non-parallel lines) and the special case of collinear segments.",
        "For the general case, use the concept of 'orientation'. Two segments (p₁, q₁) and (p₂, q₂) intersect if and only if the orientations (p₁, q₁, p₂) and (p₁, q₁, q₂) are different, AND the orientations (p₂, q₂, p₁) and (p₂, q₂, q₁) are different. The orientation can be determined using the sign of the cross product.",
        "For the special collinear case, where all orientations are zero, you just need to check if the segments' projections on the x and y axes overlap.",
      ],
      followUp: [
        "Extend the function to not only determine if they intersect but also return the point of intersection if it exists.",
        "How does floating-point precision affect intersection calculations, and what strategies can be used to mitigate these issues?",
      ],
      topicHints: [
        "Geometric Algorithms",
        "Orientation",
        "Cross Product",
        "Collinearity",
      ],
      tags: ["Computational Geometry", "Math"],
      questionLink: {
        questionName: "Intersection",
        url: "https://codeforces.com/edu/course/2/lesson/1/1/practice/contest/274760/problem/A",
      },
      similarQuestions: [
        {
          questionName: "Check if two line segments intersect",
          url: "https://www.geeksforgeeks.org/problems/check-if-two-line-segments-intersect/0",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Core Concept",
    },
    {
      name: "Point in Polygon (Ray Casting)",
      description:
        "Determine if a point is inside a polygon using the Ray Casting algorithm. A ray is cast from the point in any fixed direction, and the number of intersections with the polygon's edges is counted. If the count is odd, the point is inside; if even, it's outside.",
      exampleTestCase: {
        input: "polygon = [[0,0], [0,5], [5,5], [5,0]], point = (2, 2)",
        output: "true",
      },
      hints: [
        "Imagine a ray extending from your point to infinity in a fixed direction (e.g., horizontally to the right). The core idea is to count how many times this ray crosses the edges of the polygon.",
        "Iterate through each edge of the polygon (from vertex i to vertex i+1). For each edge, check if your horizontal ray could intersect it. An intersection is possible if the y-coordinates of the edge's endpoints are on opposite sides of the ray's y-coordinate.",
        "When an intersection is possible, calculate the x-coordinate of the intersection point and check if it's to the right of your test point. Be careful with edge cases: if the ray passes exactly through a vertex or is collinear with an edge, you must have a consistent rule (e.g., count an intersection only if the edge's upper endpoint is strictly above the ray) to avoid double-counting.",
      ],
      followUp: [
        "What are the main edge cases for the Ray Casting algorithm (e.g., ray passing through a vertex, ray overlapping an edge), and how can they be handled robustly?",
        "Can this algorithm be used for non-simple polygons (polygons that self-intersect)? If not, why?",
      ],
      topicHints: ["Ray Casting", "Geometric Algorithms", "Iteration"],
      tags: ["Computational Geometry", "Math", "Arrays"],
      questionLink: {
        questionName: "Point in Polygon",
        url: "https://codeforces.com/edu/course/2/lesson/1/1/practice/contest/274760/problem/D",
      },
      similarQuestions: [
        {
          questionName: "Point in a Polygon",
          url: "https://www.geeksforgeeks.org/problems/point-in-a-polygon/0",
        },
      ],
      difficultyLevel: "Medium",
      prepPriority: "Core Concept",
    },
    {
      name: "Closest Pair of Points",
      description:
        "Find the closest pair of points in a set of n points in a plane using a divide and conquer algorithm. This classic algorithm has a time complexity of O(n log n).",
      exampleTestCase: {
        input:
          "points = [[2, 3], [12, 30], [40, 50], [5, 1], [12, 10], [3, 4]]",
        output: "1.414 (The distance between (2, 3) and (3, 4))",
      },
      hints: [
        "The 'divide' step is straightforward: sort the points by their x-coordinate and split the set into two halves. Recursively find the closest pair distance in the left half (dₗ) and the right half (dᵣ). Let δ = min(dₗ, dᵣ).",
        "The 'conquer' step is the key. A closer pair could exist with one point in the left half and one in the right. We only need to consider points within a vertical 'strip' of width 2δ centered on the dividing line.",
        "Collect all points within this strip and sort them by their y-coordinate. For each point `p` in this sorted strip, you only need to check its distance against a small, constant number of its neighbors that follow it in the y-sorted list. It can be proven that you only need to check at most the next 7 points.",
      ],
      followUp: [
        'Explain the "strip" subproblem in the combine step. Why is it sufficient to check only a constant number of subsequent points in the sorted strip for each point?',
        "What is the recurrence relation for the time complexity of this algorithm, and how does it resolve to O(n log n)?",
      ],
      topicHints: [
        "Divide and Conquer",
        "Sorting",
        "Recursion",
        "Euclidean Distance",
        "Geometric Algorithms",
      ],
      tags: [
        "Divide and Conquer",
        "Computational Geometry",
        "Sorting",
        "Recursion",
      ],
      questionLink: {
        questionName: "Closest Pair of Points",
        url: "https://www.geeksforgeeks.org/problems/closest-pair-of-points/0",
      },
      similarQuestions: [
        {
          questionName: "Closest Points",
          url: "https://codeforces.com/edu/course/2/lesson/4/4/practice/contest/274684/problem/A",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Common Pattern",
    },
    {
      name: "Line Segment Intersections (Sweep Line)",
      description:
        "Given a set of n line segments, find if any two intersect using a sweep-line algorithm. The algorithm processes event points (segment endpoints) sorted by their x-coordinates.",
      exampleTestCase: {
        input:
          "segments = [((1, 5), (6, 0)), ((2, 1), (5, 4)), ((0, 2), (7, 3))]",
        output: "true",
      },
      hints: [
        "The core idea is to move a vertical 'sweep line' from left to right across the plane. The algorithm only performs actions at specific 'event points,' which are the endpoints of the line segments. Create a list of all endpoints and sort them by x-coordinate.",
        "Maintain a 'status structure' (like a balanced binary search tree or a sorted list) that stores the segments currently intersecting the sweep line, ordered by their y-coordinate.",
        "Process the event points. When you hit a left endpoint, add its segment to the status structure and check for intersections with its new neighbors above and below. When you hit a right endpoint, remove its segment from the status and check if its former neighbors are now adjacent and intersect. If any intersection is found, you can stop.",
      ],
      followUp: [
        "The described algorithm detects if an intersection exists. How would you modify it to report *all* intersection points (the full Bentley-Ottmann algorithm)?",
        "What data structures are typically used for the Event Queue and the Status Structure to achieve an efficient time complexity, and why are they chosen?",
      ],
      topicHints: [
        "Sweep Line",
        "Event-Based Processing",
        "Priority Queue",
        "Geometric Algorithms",
        "Sorting",
      ],
      tags: [
        "Advanced Algorithms",
        "Computational Geometry",
        "Sorting",
        "Heaps",
        "Trees",
      ],
      questionLink: {
        questionName: "Segments Intersection",
        url: "https://codeforces.com/edu/course/2/lesson/8/1/practice/contest/290791/problem/A",
      },
      similarQuestions: [
        {
          questionName: "Check if any two segments intersect",
          url: "https://www.geeksforgeeks.org/problems/check-if-any-two-line-segments-intersect/0",
        },
        {
          questionName: "The Skyline Problem",
          url: "https://leetcode.com/problems/the-skyline-problem/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
    {
      name: "Diameter of a Convex Polygon (Rotating Calipers)",
      description:
        "Given the vertices of a convex polygon in order, find its diameter using the Rotating Calipers technique. The diameter is the greatest distance between any pair of vertices. The algorithm finds this in O(n) time.",
      exampleTestCase: {
        input: "convex_hull = [[0,0], [5,0], [6,3], [2,4], [-1,2]]",
        output:
          "The maximum distance, which is √74 ≈ 8.602 (between (-1, 2) and (6, 3)).",
      },
      hints: [
        "This algorithm works on a pre-computed convex hull. The diameter of a set of points is the same as the diameter of its convex hull.",
        "The diameter is determined by a pair of 'antipodal' points. The algorithm simulates a pair of parallel calipers 'rotating' around the polygon. Start with an initial antipodal pair (e.g., the points with min and max y-coordinates).",
        "Iterate through the vertices of the polygon with one caliper (pointer `i`). For each edge `(i, i+1)`, advance the other caliper (pointer `j`) as long as the distance to `j` is increasing. A more robust way is to compare the angles the calipers make. The second caliper `j` moves forward as long as the area of the triangle formed by `i, i+1, j` is less than the area of `i, i+1, j+1`. Keep track of the maximum distance found between `i` and `j` at each step.",
      ],
      followUp: [
        "The Rotating Calipers technique can be used to find other properties of a convex polygon, like its width. How would you adapt the algorithm to find the width?",
        "Explain why the Rotating Calipers algorithm has a linear time complexity O(n) on a convex polygon with n vertices, even though it seems like a nested loop.",
      ],
      topicHints: [
        "Rotating Calipers",
        "Two Pointers",
        "Convex Hull",
        "Geometric Algorithms",
      ],
      tags: ["Computational Geometry", "Arrays"],
      questionLink: {
        questionName: "Rotating Calipers",
        url: "https://www.geeksforgeeks.org/rotating-calipers-set-1-finding-diameter/",
      },
      similarQuestions: [
        {
          questionName: "Erect the Fence",
          url: "https://leetcode.com/problems/erect-the-fence/",
        },
      ],
      difficultyLevel: "Hard",
      prepPriority: "Advanced Topic",
    },
    {
      name: "Area of a Polygon",
      description:
        "Calculate the area of a simple polygon given its vertices (xᵢ, yᵢ) in order. The area can be efficiently calculated using the Shoelace (or Surveyor's) formula.",
      exampleTestCase: {
        input: "vertices = [[0,0], [0,5], [5,5], [5,0]]",
        output: "25.0",
      },
      hints: [
        "The Shoelace formula provides a direct way to calculate the area of a simple polygon given its vertices in order.",
        "The formula is based on the sum of cross products of consecutive vertices. It can be expressed as: Area = 0.5 * |Σ(xᵢ * yᵢ₊₁ - xᵢ₊₁ * yᵢ)| for i = 1 to n, where (xₙ₊₁, yₙ₊₁) = (x₁, y₁).",
        "Implement a loop that iterates through the vertices from `i=0` to `n-1`. In each iteration, calculate `(vertices[i].x * vertices[i+1].y) - (vertices[i+1].x * vertices[i].y)`. Sum these values up. Remember that for the last vertex `n-1`, the 'next' vertex is the first one, `0`. The absolute value of half of this sum is the area.",
      ],
      followUp: [
        "The Shoelace formula gives a signed area. What does the sign of the area represent, and how does it relate to the ordering of the vertices (clockwise vs. counter-clockwise)?",
        "Does the Shoelace formula work for a self-intersecting (complex) polygon? If so, what does the calculated value represent?",
      ],
      topicHints: [
        "Shoelace Formula",
        "Cross Product",
        "Geometric Algorithms",
        "Summation",
      ],
      tags: ["Computational Geometry", "Math", "Arrays"],
      questionLink: {
        questionName: "Area of a Polygon",
        url: "https://codeforces.com/edu/course/2/lesson/1/1/practice/contest/274760/problem/B",
      },
      similarQuestions: [
        {
          questionName: "Area of a Polygon",
          url: "https://www.geeksforgeeks.org/problems/area-of-a-polygon/0",
        },
      ],
      difficultyLevel: "Easy",
      prepPriority: "Core Concept",
    },
  ],
  subcategories: [],
};
