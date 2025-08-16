export const plCursorData = {
  section: "dbms challenges",
  supercategory: "PL/SQL",
  category: "Cursors and Loops",
  description:
    "Cursors allow you to process a result set from a SQL query row by row. They are a fundamental tool for iterating through data in PL/SQL.",
  tips: [
    "Use an explicit cursor when you need to control the `FETCH` process.",
    "A `FOR` loop with a cursor is a simpler, more efficient way to handle iteration.",
    "Be aware of the performance impact of row-by-row processing, and use bulk operations when possible.",
  ],
  subcategories: [
    {
      name: "Cursor Logic",
      problems: [
        {
          name: "Process Employee Salaries with a Cursor",
          description:
            "Write a PL/SQL anonymous block or procedure that uses an explicit cursor to iterate through all employees and print their name and salary. Then, calculate and print the total salary of all employees.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: [
            "Explicit Cursor",
            "OPEN",
            "FETCH",
            "CLOSE",
            "LOOP",
            "FOR loop",
          ],
          tags: ["PL/SQL", "Cursor", "Loop"],
          hints: [
            "Declare a cursor to select all employee names and salaries.",
            "Use an `OPEN` statement to open the cursor, a `LOOP` to fetch records one by one, and a `CLOSE` statement to release the cursor.",
            "An alternative, more concise approach is to use a `FOR` loop with the cursor, which handles the `OPEN`, `FETCH`, and `CLOSE` automatically.",
            "Remember to accumulate the total salary inside the loop.",
          ],
          exampleTestCase: {
            input: "N/A",
            output:
              "A series of print statements listing employee names and salaries, followed by the total salary.",
          },
          followUp: [
            "How would you use an `INTO` clause with a `SELECT` statement instead of a cursor if you were only processing one employee?",
            "What is a 'FORALL' statement, and when is it a better choice than a cursor loop?",
          ],
          questionLink: {
            questionName: "PL/SQL Cursors",
            url: "https://www.geeksforgeeks.org/pl-sql-cursors/",
          },
          similarQuestions: [
            {
              questionName: "PL/SQL Loops",
              url: "https://www.geeksforgeeks.org/pl-sql-loops/",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Bulk Operations",
      problems: [
        {
          name: "Bulk Update with `FORALL` and `BULK COLLECT`",
          description:
            "Write a PL/SQL block that uses `BULK COLLECT` to retrieve employee IDs and salaries for all employees in a specific department. Then, use `FORALL` to update each of their salaries by a certain percentage. Discuss the performance benefits of this approach over a cursor-based loop.",
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          topicHints: ["BULK COLLECT", "FORALL", "Collection", "Bulk Binds"],
          tags: ["PL/SQL", "Performance", "Bulk Operations"],
          hints: [
            "Declare a collection (e.g., a `TABLE` of records) to hold the retrieved data.",
            "The `SELECT ... BULK COLLECT INTO` statement will retrieve all matching rows into the collection in a single trip to the database.",
            "The `FORALL` statement iterates through the collection and executes the DML statement (in this case, `UPDATE`) for each element, again in a single trip.",
            "This approach minimizes context switches between the PL/SQL engine and the SQL engine, leading to significant performance gains for large datasets.",
          ],
          exampleTestCase: {
            input: "dept_id = 10, salary_increase = 0.10",
            output:
              "A PL/SQL block that updates all salaries in the department by 10% efficiently.",
          },
          followUp: [
            "When would a `FORALL` statement not be the best choice for updating data?",
            "How would you handle a `DML` exception within a `FORALL` loop?",
          ],
          questionLink: {
            questionName: "FORALL statement in PL/SQL",
            url: "https://www.geeksforgeeks.org/forall-statement-in-pl-sql/",
          },
          similarQuestions: [
            {
              questionName: "Bulk Collect in PL/SQL",
              url: "https://www.geeksforgeeks.org/bulk-collect-in-pl-sql/",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
