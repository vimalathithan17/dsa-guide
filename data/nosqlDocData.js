export const nosqlDocData = {
  section: "dbms challenges",
  supercategory: "NoSQL",
  category: "Document Stores (e.g., MongoDB)",
  description:
    "Document databases store data in flexible, semi-structured documents (typically JSON or BSON). They are highly scalable and ideal for applications with evolving data requirements.",
  tips: [
    "Design your documents to mirror the application's data access patterns.",
    "Use embedding for one-to-one or one-to-few relationships for faster reads.",
    "Use referencing for one-to-many relationships where the 'many' is large or requires frequent updates.",
  ],
  subcategories: [
    {
      name: "Data Modeling",
      problems: [
        {
          name: "Modeling a Social Media User Profile",
          description:
            "Given a social media application, model a user profile using a NoSQL document database like MongoDB. The profile should contain user details, a list of friends, and their recent posts. Discuss the pros and cons of embedding vs. referencing the posts.",
          difficultyLevel: "Medium",
          prepPriority: "Core Concept",
          topicHints: [
            "Document-based Model",
            "Embedding",
            "Referencing",
            "One-to-many relationships",
          ],
          tags: ["NoSQL", "Data Modeling", "MongoDB"],
          hints: [
            "Embedding the `friends` list and a few `recent_posts` directly in the user document can provide fast reads for the user's main profile page.",
            "Referencing posts in a separate collection is more suitable for posts that are frequently updated or have a very large number of comments, to avoid document size limits.",
            "The decision to embed or reference depends on the access patterns: are you fetching all data at once, or in separate queries?",
          ],
          exampleTestCase: {
            input: "N/A",
            output:
              "A JSON-like structure for the user document, with an explanation of the design choices.",
          },
          followUp: [
            "How would you model a many-to-many relationship, such as a user following multiple topics?",
            "What is a 'single-document' model and when is it a good design choice?",
          ],
          questionLink: {
            questionName: "MongoDB Data Modeling",
            url: "https://www.mongodb.com/basics/data-modeling",
          },
          similarQuestions: [
            {
              questionName: "Model a blog post with comments",
              url: "https://www.mongodb.com/developer/products/mongodb/mongodb-data-modeling-and-design-best-practices/",
            },
          ],
          solutions: [],
        },
        {
          name: "E-commerce Product Catalog",
          description:
            "Design a schema for a simple e-commerce product catalog in a document database. A product should have attributes like name, price, description, and an array of tags. Also, consider how to handle product reviews.",
          difficultyLevel: "Easy",
          prepPriority: "Core Concept",
          topicHints: [
            "Document-based Model",
            "Arrays",
            "Embedding vs Referencing",
          ],
          tags: ["NoSQL", "Data Modeling", "MongoDB"],
          hints: [
            "A single document for each product is a natural fit.",
            "The `tags` field can be modeled as a simple array of strings.",
            "For reviews, discuss the trade-offs of embedding a few reviews directly in the product document vs. storing all reviews in a separate collection and linking them.",
          ],
          exampleTestCase: {
            input: "N/A",
            output: "A JSON-like document structure for a product.",
          },
          followUp: [
            "How would you handle a query that finds all products with a specific tag?",
            "What are the implications of embedding too many reviews in a single document?",
          ],
          questionLink: {
            questionName: "MongoDB E-commerce",
            url: "https://www.mongodb.com/blog/post/data-modeling-for-e-commerce",
          },
          similarQuestions: [
            {
              questionName: "Movie database schema design",
              url: "https://docs.mongodb.com/getting-started/shell/modeling-relationships/",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Querying and Indexing",
      problems: [
        {
          name: "Search for Documents with a Substring",
          description:
            "In a MongoDB database, write a query to find all documents in a 'products' collection where the 'description' field contains the word 'waterproof', case-insensitively. Discuss the performance implications of this type of query and how to optimize it.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Querying", "Regex", "Indexing", "$text search"],
          tags: ["NoSQL", "Querying", "Indexing", "Performance"],
          hints: [
            "Use a regular expression (`$regex`) in your query to perform the pattern matching.",
            "Regular expression queries are generally inefficient for large collections, as they often require a full collection scan.",
            "For performance optimization, you can use a `$text` index, which allows for full-text search capabilities.",
            "Explain the difference between a simple index and a text index for this specific use case.",
          ],
          exampleTestCase: {
            input: "db.products.find({ description: /waterproof/i })",
            output: "A list of product documents.",
          },
          followUp: [
            "What is the difference between an in-memory database like Redis and a document store like MongoDB?",
            "Explain the concept of 'eventual consistency' in the context of NoSQL.",
          ],
          questionLink: {
            questionName: "MongoDB Query Document",
            url: "https://www.mongodb.com/docs/manual/tutorial/query-documents/",
          },
          similarQuestions: [
            {
              questionName: "Redis Key Management",
              url: "https://redis.io/commands/",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
