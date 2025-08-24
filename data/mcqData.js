// Clean raw MCQ data (no transformation functions) so it can be easily migrated to a DB.
export const rawMcqData = [
  {
    section: "mcq",
    supercategory: "OS",
    category: "OS Concepts",
    description: "Operating System conceptual multiple choice questions.",
    tips: ["Focus on process scheduling trade-offs", "Contrast memory algorithms"],
    problems: [],
    subcategories: [
      {
        name: "Scheduling",
        problems: [
          {
            text: "What is a potential issue with the First-Come, First-Served (FCFS) scheduling algorithm?",
            type: "MCQ",
            difficulty: "Medium",
            tags: ["Conceptual", "Edge Case"],
            options: [
              "It can lead to starvation of short processes.",
              "It requires complex hardware for implementation.",
              "A long process arriving first can make short processes wait.",
              "It has high overhead from context switching."
            ],
            correctAnswer: ["A long process arriving first can make short processes wait."],
            explanation: "This is known as the 'convoy effect'. If a long, CPU-intensive process arrives first, all subsequent processes (even very short ones) are forced to wait, leading to poor average waiting times.",
            keyConcept: { title: "Convoy Effect", text: "In FCFS scheduling, the convoy effect occurs when a long process blocks the CPU, forcing all other processes to wait, significantly increasing the average waiting time." },
            solution: [
              "Understand FCFS ordering.",
              "Consider long job preceding short job.",
              "Short job waits entire long job duration.",
              "This delay is the convoy effect."
            ]
          },
          {
            text: "Which of the following are true about Round-Robin (RR) scheduling with a very small time quantum?",
            type: "MSQ",
            difficulty: "Hard",
            tags: ["Conceptual", "Algorithm", "Efficiency"],
            options: [
              "Context-switch overhead increases.",
              "It degenerates toward FCFS.",
              "Interactive responsiveness improves (to a point).",
              "Turnaround time always strictly improves."
            ],
            correctAnswer: [
              "Context-switch overhead increases.",
              "Interactive responsiveness improves (to a point)."
            ],
            explanation: "Very small quanta cause frequent context switches (overhead) while improving responsiveness until overhead dominates. It does not become FCFS (large quantum does) and turnaround can worsen.",
            keyConcept: { title: "RR Quantum Trade-off", text: "Choosing a time quantum balances responsiveness against context switch overhead." },
            hints: ["Compare behavior as quantum -> very small vs very large.", "Which extreme resembles FCFS?"],
            solution: ["Small quantum -> more switches -> overhead up.", "Responsiveness improves early.", "Large quantum -> approaches FCFS, not small.", "Turnaround not guaranteed to strictly improve."]
          }
        ]
      },
      {
        name: "Memory Management",
        problems: [
          {
            text: "A system using a dynamic partitioning memory scheme has memory blocks of 60K, 25K, and 120K. A new process arrives requiring 20K. Using the 'Best-Fit' algorithm, which block is allocated?",
            type: "MCQ",
            difficulty: "Medium",
            tags: ["Conceptual", "Algorithm"],
            options: ["60K block", "25K block", "120K block", "No block is suitable"],
            correctAnswer: ["25K block"],
            explanation: "Best-Fit selects the smallest block that fits; 25K leaves minimal leftover.",
            keyConcept: { title: "Best-Fit Memory Allocation", text: "Allocates process to the smallest sufficient partition to reduce internal fragmentation." },
            hints: [
              "Compare difference between candidate block sizes and requirement.",
              "Best-Fit minimizes leftover space."
            ],
            solution: [
              "List blocks: 60K, 25K, 120K.",
              "All fit 20K.",
              "Choose smallest >=20K => 25K.",
              "Allocate 25K block."
            ]
          }
        ]
      }
    ]
  },
  {
    section: "mcq",
    supercategory: "DBMS",
    category: "DBMS Concepts",
    description: "Database systems multiple choice questions.",
    tips: ["Watch NULL semantics", "Normalize schemas"],
    problems: [],
    subcategories: [
      {
        name: "SQL Queries",
        problems: [
          {
            text: "The following SQL query is meant to find all users who have NOT placed an order, but it's returning an empty set. Why?",
            type: "MCQ",
            difficulty: "Hard",
            tags: ["Conceptual", "Debugging"],
            options: [
              "The `NOT IN` clause is inefficient.",
              "The subquery for `Orders` might be too slow.",
              "The `NOT IN` clause fails if the subquery returns any `NULL` values.",
              "A `LEFT JOIN` should always be used for this kind of problem."
            ],
            correctAnswer: ["The `NOT IN` clause fails if the subquery returns any `NULL` values."],
            explanation: "Presence of NULL in the subquery makes all comparisons UNKNOWN; filter excludes all rows.",
            hints: [
              "Recall SQL three-valued logic.",
              "What does comparison with NULL yield?"
            ],
            keyConcept: { title: "SQL NULLs and Three-Valued Logic", text: "Comparisons with NULL produce UNKNOWN; WHERE drops UNKNOWN rows." },
            solution: [
              "NOT IN expands to != comparisons.",
              "Any != NULL -> UNKNOWN.",
              "Combined AND chain becomes UNKNOWN.",
              "Result set empty if any NULL present." 
            ]
          },
          {
            text: "Which of the following are valid reasons to denormalize a relational database table?",
            type: "MSQ",
            difficulty: "Medium",
            tags: ["Conceptual", "Efficiency"],
            options: [
              "To reduce expensive JOIN operations in read-heavy workloads.",
              "To always enforce referential integrity more strictly.",
              "To improve certain aggregation query performance.",
              "To simplify write operations in all cases." 
            ],
            correctAnswer: [
              "To reduce expensive JOIN operations in read-heavy workloads.",
              "To improve certain aggregation query performance."
            ],
            explanation: "Denormalization trades write/update cost and potential anomalies for faster reads / aggregations; it does not strengthen integrity or simplify all writes.",
            keyConcept: { title: "Denormalization Trade-offs", text: "Speeds up some reads at cost of redundancy and complex writes." },
            hints: ["Focus on read vs write trade-offs.", "Integrity is a normalization benefit."],
            solution: ["Identify read-heavy scenario.", "JOIN elimination speeds queries.", "Aggregations benefit from pre-stored fields.", "Integrity enforcement is not improved."]
          }
        ]
      },
      {
        name: "Database Design",
        problems: [
          {
            text: "For a table storing `BookID`, `AuthorID`, and `AuthorBio`, which is a better database design and why?",
            type: "MCQ",
            difficulty: "Medium",
            tags: ["Conceptual", "Efficiency"],
            options: [
              "One table is fine; it's simpler.",
              "Two tables (`Books`, `Authors`) are better to reduce data redundancy.",
              "Two tables are better for faster queries.",
              "One table is better to avoid complex JOINs." 
            ],
            correctAnswer: ["Two tables (`Books`, `Authors`) are better to reduce data redundancy."],
            explanation: "Separating author data prevents repeating biography text across many books.",
            hints: [
              "Consider update anomalies.",
              "Think normalization goals." 
            ],
            keyConcept: { title: "Database Normalization", text: "Organize data to minimize redundancy and anomalies." },
            solution: [
              "Single table duplicates bios.",
              "Updates require many rows.",
              "Separate Authors table stores one bio.",
              "Books reference author via FK." 
            ]
          }
        ]
      }
    ]
  },
  {
    section: "mcq",
    supercategory: "Aptitude",
    category: "Logical Reasoning",
    description: "Logical reasoning and quantitative intuition questions.",
    tips: ["Break infinite processes into series", "Model proportions carefully"],
    problems: [],
    subcategories: [
      {
        name: "Problem Solving",
        problems: [
          {
            text: "A ball is dropped and bounces. Each bounce is exactly half the height of the previous one. If the ball travels a total of 120 meters *after the peak of the first bounce* before it comes to rest, what was the height of the first bounce?",
            type: "MCQ",
            difficulty: "Hard",
            tags: ["Conceptual", "Math", "Intuition"],
            options: ["30m", "40m", "60m", "80m"],
            correctAnswer: ["40m"],
            explanation: "Distance after first peak forms series: h + 2*(h/2 + h/4 + ...) = h + 2h = 3h => h=40.",
            hints: [
              "Sum distances after first peak only.",
              "Infinite geometric series sum a/(1-r)." 
            ],
            keyConcept: { title: "Infinite Geometric Series", text: "Sum converges if |r|<1 using a/(1-r)." },
            solution: [
              "Let first bounce height = h.",
              "Down from h: h.",
              "Series of up/down after: 2*(h/2 + h/4 + ...)=2h.",
              "Total=3h=120 => h=40m." 
            ]
          },
          {
            text: "Select all statements that describe characteristics of a good heuristic in problem solving.",
            type: "MSQ",
            difficulty: "Medium",
            tags: ["Conceptual", "Intuition"],
            options: [
              "It guarantees the optimal solution.",
              "It reduces the search space effectively.",
              "It is fast to compute relative to problem complexity.",
              "It provides guidance even when not perfect." 
            ],
            correctAnswer: [
              "It reduces the search space effectively.",
              "It is fast to compute relative to problem complexity.",
              "It provides guidance even when not perfect."
            ],
            explanation: "Heuristics are approximations: they guide search, are cheap to compute, and prune space; they do not guarantee optimality.",
            keyConcept: { title: "Heuristic Quality", text: "Balancing informativeness with low computational cost while accepting potential suboptimality." },
            hints: ["Does a heuristic promise optimality?", "Think about A* admissibility vs general heuristics."],
            solution: ["Discard guarantee claim.", "Keep space-reduction.", "Keep speed aspect.", "Keep guidance despite imperfection."]
          }
        ]
      }
    ]
  }
];
