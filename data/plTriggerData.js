export const plTriggerData = {
  section: "dbms challenges",
  supercategory: "PL/SQL",
  category: "Triggers",
  description:
    "Triggers are named PL/SQL blocks that automatically execute in response to specific database events, such as `INSERT`, `UPDATE`, or `DELETE` on a table.",
  tips: [
    "A `BEFORE` trigger fires before the event, and an `AFTER` trigger fires after.",
    "Use `:NEW` and `:OLD` pseudorecords to access the values of the new and old rows, respectively.",
    "Avoid complex logic in triggers to prevent performance bottlenecks.",
  ],
  subcategories: [
    {
      name: "Trigger Logic",
      problems: [
        {
          name: "Implement an `AFTER DELETE` Trigger",
          description:
            "Create a PL/SQL trigger that, after an employee record is deleted from the `Employees` table, inserts a corresponding record into an `Employee_Audit` table. The audit record should contain the deleted employee's ID, name, and the timestamp of the deletion.",
          difficultyLevel: "Medium",
          prepPriority: "Advanced Topic",
          topicHints: [
            "CREATE TRIGGER",
            "FOR EACH ROW",
            "OLD",
            "INSERT INTO",
            "SYSDATE",
          ],
          tags: ["PL/SQL", "Trigger"],
          hints: [
            "The trigger should be defined `AFTER DELETE` on the `Employees` table.",
            "The `FOR EACH ROW` clause is necessary to fire the trigger for every row affected by the `DELETE` statement.",
            "Use the `:OLD` pseudorecord to access the values of the row being deleted.",
            "Use `SYSDATE` or a similar function to capture the current timestamp.",
          ],
          exampleTestCase: {
            input: "`DELETE FROM Employees WHERE emp_id = 101;`",
            output:
              "An entry in the `Employee_Audit` table with the deleted employee's details.",
          },
          followUp: [
            "How would you modify this trigger to also audit `UPDATE` operations?",
            "What is the difference between a `BEFORE` and an `AFTER` trigger, and when would you use each?",
          ],
          questionLink: {
            questionName: "PL/SQL Triggers",
            url: "https://www.geeksforgeeks.org/pl-sql-triggers/",
          },
          similarQuestions: [
            {
              questionName: "Use of Cursors",
              url: "https://www.geeksforgeeks.org/pl-sql-cursors/",
            },
          ],
          solutions: [],
        },
        {
          name: "Validate Data with a `BEFORE INSERT` Trigger",
          description:
            "Create a `BEFORE INSERT` trigger on an `orders` table to prevent any order with a negative quantity. If the inserted value is invalid, you should raise a custom application error.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["BEFORE INSERT", ":NEW", "RAISE_APPLICATION_ERROR"],
          tags: ["PL/SQL", "Trigger", "Validation"],
          hints: [
            "The trigger needs to fire `BEFORE INSERT` on the `orders` table to check the value before it's committed.",
            "Use the `:NEW` pseudorecord to access the value of the `quantity` column.",
            "A conditional statement (`IF...THEN`) is needed to check if the quantity is less than 0.",
            "Use `RAISE_APPLICATION_ERROR` to stop the insertion and return a custom error message to the user.",
          ],
          exampleTestCase: {
            input: "`INSERT INTO orders (order_id, quantity) VALUES (1, -5);`",
            output: "An error message indicating that the quantity is invalid.",
          },
          followUp: [
            "How would you handle this validation on an `UPDATE` as well?",
            "What are the benefits of using a trigger for validation versus handling it in the application code?",
          ],
          questionLink: {
            questionName: "PL/SQL Triggers",
            url: "https://www.geeksforgeeks.org/pl-sql-triggers/",
          },
          similarQuestions: [
            {
              questionName: "Enforcing business rules with triggers",
              url: "https://docs.oracle.com/cd/B19306_01/appdev.102/b14251/adfns_triggers.htm",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
