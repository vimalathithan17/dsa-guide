export const dmlData = {
  section: "dbms challenges",
  supercategory: "SQL",
  category: "Data Manipulation Language (DML) & Data Query Language (DQL)",
  description:
    "The foundation of all SQL operations. These queries are used for retrieving and modifying data within database tables.",
  tips: [
    "Always start by understanding the required output columns and how they relate to the input tables.",
    "Think about the filtering conditions (WHERE) before joins.",
    "Master the different types of JOINs, as they are essential for combining data from multiple tables.",
    "Pay attention to data types and handle NULL values appropriately.",
    "Use aliases to make your queries more readable and manageable.",
  ],
  subcategories: [
    {
      name: "Basic Queries & Aggregation",
      problems: [
        {
          name: "Average Review Ratings",
          description:
            "Given a table of customer reviews, calculate the average star rating for each product. The output should include the product ID and the average rating, rounded to two decimal places.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["SELECT", "GROUP BY", "AVG()", "ROUND()"],
          tags: ["DQL", "Aggregate Functions"],
          hints: [
            "You need to group the rows by product to calculate a separate average for each.",
            "Use the `AVG()` function to compute the average rating.",
            "The `ROUND()` function can be used to format the output to a specific number of decimal places.",
            "The final `SELECT` statement will include the product identifier and the calculated average.",
          ],
          exampleTestCase: {
            input: "reviews(product_id INT, rating INT)",
            output:
              "A table with product_id and avg_rating, e.g., (1, 4.50), (2, 3.00).",
          },
          followUp: [
            "How would you only show products with an average rating above a certain threshold, say 4.0?",
            "What if you also needed to display the count of reviews for each product?",
          ],
          questionLink: {
            questionName: "Average Review Ratings",
            url: "https://datalemur.com/questions/average-review-ratings",
          },
          similarQuestions: [
            {
              questionName: "Find all posts that were reacted to",
              url: "https://datalemur.com/questions/liked-posts",
            },
          ],
          solutions: [],
        },
        {
          name: "Managers with at Least 5 Direct Reports",
          description:
            "From a given 'employees' table with employee and manager IDs, find the names of all managers who have at least five direct reports.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["GROUP BY", "COUNT()", "HAVING"],
          tags: ["DQL", "Aggregate Functions", "Self-Join"],
          hints: [
            "Group the table by the manager ID to count their reports.",
            "The `COUNT()` function will give you the number of employees reporting to each manager.",
            "Use the `HAVING` clause to filter the groups based on the count, as `WHERE` cannot be used on aggregate functions.",
            "You'll need to join the table to itself (a self-join) to get the manager's name from their ID.",
          ],
          exampleTestCase: {
            input:
              "employees(employee_id INT, employee_name VARCHAR, manager_id INT)",
            output: "A list of manager names.",
          },
          followUp: [
            "How would you find the names of managers with the most direct reports?",
            "Can you write a query to find the number of direct reports for each manager, including those with zero?",
          ],
          questionLink: {
            questionName: "Managers with at Least 5 Direct Reports",
            url: "https://leetcode.com/problems/employees-earning-more-than-their-managers/",
          },
          similarQuestions: [
            {
              questionName: "Find Numbers with Even Number of Digits",
              url: "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/",
            },
          ],
          solutions: [],
        },
        {
          name: "Students and Subjects",
          description:
            "Given two tables, `students` and `subjects`, write a query to find the names of students who are not enrolled in any subjects.",
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
          topicHints: ["LEFT JOIN", "WHERE IS NULL", "NOT IN", "Subquery"],
          tags: ["DQL", "JOIN"],
          hints: [
            "You need to join the two tables and find the records where the join condition fails.",
            "A `LEFT JOIN` from the `students` table to the `subjects` table is a good start. The result will have `NULL` values for subjects for students without a subject.",
            "The `WHERE` clause with `IS NULL` on a column from the `subjects` table will filter for the students you need.",
            "Alternatively, you could use a subquery with `NOT IN`.",
          ],
          exampleTestCase: {
            input:
              "students(student_id INT, name VARCHAR), subjects(subject_id INT, student_id INT)",
            output:
              "A table with names of students not enrolled in any subject.",
          },
          followUp: [
            "How would you find subjects that have no students enrolled?",
            "Can you find the names of students who are enrolled in more than two subjects?",
          ],
          questionLink: {
            questionName: "Students and Subjects",
            url: "https://www.sql-practice.com/",
          },
          similarQuestions: [
            {
              questionName: "Find a person that has no address",
              url: "https://leetcode.com/problems/combine-two-tables/",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Joins and Subqueries",
      problems: [
        {
          name: "Combine Two Tables",
          description:
            "Given two tables, 'Person' and 'Address', write a SQL query to report the first name, last name, city, and state of each person. If a person does not have an address, their city and state should be reported as NULL.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: ["JOIN", "LEFT JOIN", "Subquery"],
          tags: ["DQL", "JOIN"],
          hints: [
            "You need to retrieve data from both tables based on a common key.",
            "To include persons without an address, a `LEFT JOIN` is the appropriate choice. A standard `INNER JOIN` would exclude them.",
            "The joining condition will be on the `personId` column which links the two tables.",
          ],
          exampleTestCase: {
            input:
              "Person(personId INT, firstName VARCHAR, lastName VARCHAR), Address(addressId INT, personId INT, city VARCHAR, state VARCHAR)",
            output:
              "A table with firstName, lastName, city, and state, including NULL values for persons without an address.",
          },
          followUp: [
            "What would the query look like if you only wanted to show people who have an address?",
            "How would you handle a scenario where a person could have multiple addresses and you need to list all of them?",
          ],
          questionLink: {
            questionName: "Combine Two Tables",
            url: "https://leetcode.com/problems/combine-two-tables/",
          },
          similarQuestions: [
            {
              questionName: "Rising Temperature",
              url: "https://leetcode.com/problems/rising-temperature/",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Window Functions & Ranking",
      problems: [
        {
          name: "Second Highest Salary",
          description:
            "Find the second highest salary from the 'Employee' table. If there is no second highest salary, the query should return NULL.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: [
            "RANK()",
            "DENSE_RANK()",
            "ROW_NUMBER()",
            "LIMIT",
            "OFFSET",
          ],
          tags: ["DQL", "Ranking", "Window Functions"],
          hints: [
            "One approach is to use a subquery with `ORDER BY` and `LIMIT` to get the second distinct salary.",
            "A more robust solution uses the `DENSE_RANK()` window function, which handles ties correctly.",
            "After applying `DENSE_RANK()`, filter the results where the rank is equal to 2.",
          ],
          exampleTestCase: {
            input: "Employee(id INT, salary INT)",
            output: "A table with one column 'SecondHighestSalary'.",
          },
          followUp: [
            "How would you find the third highest salary?",
            "How would you find the Nth highest salary in a generalized query?",
          ],
          questionLink: {
            questionName: "Second Highest Salary",
            url: "https://leetcode.com/problems/second-highest-salary/",
          },
          similarQuestions: [
            {
              questionName: "Nth Highest Salary",
              url: "https://leetcode.com/problems/nth-highest-salary/",
            },
          ],
          solutions: [],
        },
        {
          name: "Department Highest Salary",
          description:
            "Find employees who have the highest salary in each of their respective departments. If there are multiple employees with the same highest salary, include all of them.",
          difficultyLevel: "Hard",
          prepPriority: "Common Pattern",
          topicHints: [
            "Window Functions",
            "RANK()",
            "PARTITION BY",
            "Subquery",
          ],
          tags: ["DQL", "Window Functions", "Ranking"],
          hints: [
            "The key is to apply the ranking function within each department, separately.",
            "Use a window function like `RANK()` or `DENSE_RANK()` with the `PARTITION BY` clause to group rows by department.",
            "The `ORDER BY` clause inside the window function should be on salary, in descending order.",
            "After ranking, select the employees where the rank is 1.",
          ],
          exampleTestCase: {
            input:
              "Employee(id INT, name VARCHAR, salary INT, departmentId INT), Department(id INT, name VARCHAR)",
            output:
              "A table with Department, Employee, and Salary for the highest earners in each department.",
          },
          followUp: [
            "How would you find the top 3 highest salaries in each department?",
            "What's the difference between `RANK()`, `DENSE_RANK()`, and `ROW_NUMBER()` for this problem?",
          ],
          questionLink: {
            questionName: "Department Highest Salary",
            url: "https://leetcode.com/problems/department-highest-salary/",
          },
          similarQuestions: [
            {
              questionName: "Department Top Three Salaries",
              url: "https://leetcode.com/problems/department-top-three-salaries/",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
