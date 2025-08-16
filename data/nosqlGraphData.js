export const nosqlGraphData = {
  section: "dbms challenges",
  supercategory: "NoSQL",
  category: "Graph Databases (e.g., Neo4j)",
  description:
    "Graph databases represent data as nodes and relationships, making them ideal for modeling and querying interconnected data, such as social networks, fraud detection, and recommendation engines.",
  tips: [
    "Think in terms of `(nodes)-[relationships]->(other_nodes)`.",
    "The power of graph databases lies in the fast traversal of relationships, which is a significant performance advantage over relational databases.",
    "Learn the Cypher query language, as it's designed specifically for graph patterns.",
  ],
  subcategories: [
    {
      name: "Graph Traversal",
      problems: [
        {
          name: "Find the Shortest Path Between Two Users",
          description:
            "In a social network modeled with a graph database, write a query to find the shortest path of friendships between two users. Discuss why a graph database is well-suited for this problem.",
          difficultyLevel: "Hard",
          prepPriority: "Advanced Topic",
          topicHints: [
            "Nodes",
            "Relationships",
            "Shortest Path Algorithm",
            "Cypher",
          ],
          tags: ["NoSQL", "Graph Database", "Neo4j"],
          hints: [
            "Users can be modeled as `Nodes` and friendships as `Relationships` between them.",
            "Use the `shortestPath` function in Cypher, the query language for Neo4j.",
            "The `shortestPath` algorithm is a core feature of graph databases, making this type of query highly efficient compared to a relational database with complex self-joins.",
          ],
          exampleTestCase: {
            input: "N/A",
            output: "A Cypher query and an explanation of the result path.",
          },
          followUp: [
            "How would you find all friends of a user up to 2 degrees of separation?",
            "What are the other common use cases for a graph database?",
          ],
          questionLink: {
            questionName: "Shortest Path in Neo4j",
            url: "https://neo4j.com/docs/cypher-manual/current/functions/path/shortestpath/",
          },
          similarQuestions: [
            {
              questionName: "Find all friends of friends",
              url: "https://neo4j.com/developer/cypher/patterns/",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Relationship & Property Modeling",
      problems: [
        {
          name: "Model and Query a Family Tree",
          description:
            "Design a graph database schema to represent a family tree. The schema should include nodes for `Person` and relationships like `:CHILD_OF` or `:SPOUSE_OF`. Write a query to find the grandchildren of a given person.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Nodes", "Relationships", "Path Matching", "Cypher"],
          tags: ["NoSQL", "Graph Database", "Neo4j"],
          hints: [
            "Use a `MATCH` clause to define the pattern you are looking for. The pattern for a grandchild involves two `:CHILD_OF` relationships.",
            "The query can be written as `MATCH (grandparent)-[:CHILD_OF]->()-[:CHILD_OF]->(grandchild)` to find the path.",
            "You will need a `WHERE` clause to specify the name of the `grandparent` you are starting from.",
            "Consider how to represent properties on nodes, such as a person's name or birthdate.",
          ],
          exampleTestCase: {
            input: "N/A",
            output: "A Cypher query to find the grandchildren.",
          },
          followUp: [
            "How would you model and find half-siblings?",
            "What is the difference between an undirected and a directed relationship, and how does that apply to a family tree?",
          ],
          questionLink: {
            questionName: "Modeling a Family Tree",
            url: "https://neo4j.com/developer/graph-data-modeling/family-tree/",
          },
          similarQuestions: [
            {
              questionName: "Find indirect reports",
              url: "https://neo4j.com/developer/cypher/patterns/",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
