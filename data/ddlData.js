export const ddlData = {
  section: "dbms challenges",
  supercategory: "SQL",
  category: "Data Definition Language (DDL)",
  description:
    "DDL commands define and manage the structure of database objects, such as tables and schemas. They are crucial for setting up the foundation of your database.",
  tips: [
    "DDL statements are auto-committed; they cannot be rolled back.",
    "Pay close attention to data types and column constraints (e.g., PRIMARY KEY, UNIQUE, NOT NULL).",
    "Understand the difference between `DROP`, `TRUNCATE`, and `DELETE`.",
  ],
  subcategories: [
    {
      name: "Table and Constraint Management",
      problems: [
        {
          name: "Create a Table with Constraints",
          description:
            "Write a DDL statement to create a 'Products' table with the following columns and constraints: a unique product ID, a non-null product name, a price greater than 0, and a category ID that references a 'Categories' table.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: [
            "CREATE TABLE",
            "PRIMARY KEY",
            "NOT NULL",
            "CHECK",
            "FOREIGN KEY",
          ],
          tags: ["DDL", "Constraints"],
          hints: [
            "The `product_id` should be defined as the `PRIMARY KEY` to ensure uniqueness and non-null values.",
            "Use the `NOT NULL` constraint for the `product_name` column.",
            "The `CHECK` constraint can be used to enforce that the price is a positive number.",
            "A `FOREIGN KEY` constraint is required to link the `category_id` to the `Categories` table.",
          ],
          exampleTestCase: {
            input: "N/A",
            output: "A `CREATE TABLE` statement.",
          },
          followUp: [
            "How would you add a new column 'last_updated_date' to this table after it has been created?",
            "How would you modify the `product_name` column to have a maximum length of 255 characters?",
          ],
          questionLink: {
            questionName: "Create Table",
            url: "https://www.sql-practice.com/",
          },
          similarQuestions: [
            {
              questionName: "Alter a Table",
              url: "https://www.sql-practice.com/",
            },
          ],
          solutions: [],
        },
        {
          name: "Dropping and Truncating Tables",
          description:
            "Explain the key differences between the `DROP TABLE`, `TRUNCATE TABLE`, and `DELETE FROM` statements. Provide a use case for each and discuss their impact on database performance and logging.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["DROP TABLE", "TRUNCATE TABLE", "DELETE FROM"],
          tags: ["DDL", "DML", "Performance"],
          hints: [
            "`DROP` removes the entire table structure and data permanently.",
            "`TRUNCATE` removes all rows but leaves the table structure, and is typically faster than `DELETE`.",
            "`DELETE` removes rows based on a condition and is logged, allowing it to be rolled back.",
          ],
          exampleTestCase: {
            input: "N/A",
            output:
              "A clear, well-structured explanation of the three commands.",
          },
          followUp: [
            "Which of these commands would you use to remove a specific record from a table?",
            "Why is `TRUNCATE` generally faster than `DELETE` for removing all rows?",
          ],
          questionLink: {
            questionName: "Difference Between DELETE, TRUNCATE and DROP",
            url: "https://www.geeksforgeeks.org/delete-truncate-and-drop-in-sql/",
          },
          similarQuestions: [
            {
              questionName: "What are SQL Commands?",
              url: "https://www.geeksforgeeks.org/sql-commands-ddl-dql-dml-dcl-tcl-with-examples/",
            },
          ],
          solutions: [],
        },
        {
          name: "Adding and Modifying Constraints",
          description:
            "Write a DDL statement to add a new `UNIQUE` constraint to the `email` column of an existing `employees` table. Then, write a statement to remove the `CHECK` constraint on the `price` column of the `Products` table created earlier.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["ALTER TABLE", "ADD CONSTRAINT", "DROP CONSTRAINT"],
          tags: ["DDL", "Constraints"],
          hints: [
            "The `ALTER TABLE` statement is used to add, modify, or drop columns and constraints.",
            "Use the `ADD CONSTRAINT` clause to create the new `UNIQUE` constraint on the email column.",
            "Use the `DROP CONSTRAINT` clause to remove the existing constraint. You'll need to know its name, which can be found in the database's information schema.",
          ],
          exampleTestCase: {
            input: "N/A",
            output: "Two `ALTER TABLE` statements.",
          },
          followUp: [
            "How would you add a `FOREIGN KEY` constraint to a table that has existing, unlinked data?",
            "What is the difference between a `UNIQUE` index and a `UNIQUE` constraint?",
          ],
          questionLink: {
            questionName: "Add Constraints to a table",
            url: "https://www.geeksforgeeks.org/sql-add-constraint/",
          },
          similarQuestions: [
            {
              questionName: "Modify a table",
              url: "https://www.sql-practice.com/",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
