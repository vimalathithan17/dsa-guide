export const plProcedureData = {
  section: "dbms challenges",
  supercategory: "PL/SQL",
  category: "Stored Procedures and Functions",
  description:
    "PL/SQL functions and procedures encapsulate business logic and can be called from other PL/SQL blocks or SQL statements. They are crucial for creating modular, reusable code.",
  tips: [
    "Functions must always return a value, while procedures do not.",
    "Use `IN` parameters for input values, `OUT` for returning values, and `INOUT` for both.",
    "Functions can be used directly in SQL queries, unlike procedures.",
  ],
  subcategories: [
    {
      name: "Procedural Logic",
      problems: [
        {
          name: "Find the Total Salary for a Department",
          description:
            "Write a PL/SQL function that accepts a department ID as input and returns the total salary of all employees in that department.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["CREATE FUNCTION", "DECLARE", "SELECT...INTO", "RETURN"],
          tags: ["PL/SQL", "Function", "Aggregate"],
          hints: [
            "Declare a local variable to store the calculated total salary.",
            "Use a `SELECT...INTO` statement with the `SUM()` aggregate function to compute the total salary.",
            "The `WHERE` clause should filter the sum by the input department ID.",
            "The function must end with a `RETURN` statement.",
          ],
          exampleTestCase: {
            input: "dept_id = 101",
            output: "A single numeric value representing the total salary.",
          },
          followUp: [
            "How would you modify this to a stored procedure that returns the total salary via an `OUT` parameter?",
            "What if the department ID doesn't exist? How would you handle this with an exception?",
          ],
          questionLink: {
            questionName: "PL/SQL Functions",
            url: "https://www.geeksforgeeks.org/pl-sql-functions/",
          },
          similarQuestions: [
            {
              questionName: "Write a procedure to add new employee",
              url: "https://www.geeksforgeeks.org/pl-sql-procedures/",
            },
          ],
          solutions: [],
        },
        {
          name: "Update Employee Salary",
          description:
            "Write a PL/SQL stored procedure that takes an employee ID and a new salary as input and updates the employee's salary in the `employees` table. Include exception handling for cases where the employee ID does not exist.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: [
            "CREATE PROCEDURE",
            "UPDATE",
            "EXCEPTION",
            "NO_DATA_FOUND",
          ],
          tags: ["PL/SQL", "Procedure", "DML"],
          hints: [
            "Use an `UPDATE` statement to change the salary for the given employee ID.",
            "Include a `WHERE` clause to specify the employee to update.",
            "Wrap the `UPDATE` statement in an `EXCEPTION` block to handle potential errors.",
            "The `NO_DATA_FOUND` exception can be raised implicitly if the `UPDATE` statement affects zero rows.",
          ],
          exampleTestCase: {
            input: "emp_id = 101, new_salary = 65000",
            output: "A procedure that updates the database and handles errors.",
          },
          followUp: [
            "How would you return a success message or an error message from the procedure using an `OUT` parameter?",
            "What is the difference in behavior between an `UPDATE` statement that finds no rows and one that updates multiple rows, and how can you check for this in PL/SQL?",
          ],
          questionLink: {
            questionName: "PL/SQL Procedures",
            url: "https://www.geeksforgeeks.org/pl-sql-procedures/",
          },
          similarQuestions: [
            {
              questionName: "Write a function to add two numbers",
              url: "https://www.geeksforgeeks.org/pl-sql-functions/",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
