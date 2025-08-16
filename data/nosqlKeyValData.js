export const nosqlKeyValData = {
  section: "dbms challenges",
  supercategory: "NoSQL",
  category: "Key-Value Stores (e.g., Redis)",
  description:
    "Key-value stores are the simplest NoSQL databases, storing data as a collection of key-value pairs. Their strength lies in speed and scalability for high-throughput reads and writes.",
  tips: [
    "Keys should be descriptive and follow a consistent naming convention.",
    "Leverage the in-memory nature of these databases for caching and session management.",
    "Understand the different data structures a key can hold (e.g., strings, hashes, lists, sets, sorted sets).",
  ],
  subcategories: [
    {
      name: "Caching & Session Management",
      problems: [
        {
          name: "Design a Caching Strategy for a Web Application",
          description:
            "Using a key-value store like Redis, design a caching strategy for a web application that stores user session data and frequently accessed product details. Explain the choice of data structures and key naming conventions.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Key-Value Pairs", "Data Structures", "Redis Commands"],
          tags: ["NoSQL", "Caching", "Redis"],
          hints: [
            "For user session data, a simple key-value pair with a timestamp (`user:123:session_token`) is effective.",
            "For product details, a Redis hash (`product:123`) can group multiple fields like `name`, `price`, and `stock` under a single key.",
            "Use the `EXPIRE` command to set a Time-to-Live (TTL) for cached data, ensuring it is automatically removed after a certain period.",
          ],
          exampleTestCase: {
            input: "N/A",
            output:
              "A description of the caching strategy with example Redis commands.",
          },
          followUp: [
            "How would you handle cache invalidation when the underlying data changes in the primary database?",
            "What is a Redis 'sorted set', and when would it be a useful data structure?",
          ],
          questionLink: {
            questionName: "Redis Caching",
            url: "https://redis.io/topics/lru-cache",
          },
          similarQuestions: [
            {
              questionName: "Implement a leaderboard with Redis",
              url: "https://redis.io/topics/leaderboards",
            },
          ],
          solutions: [],
        },
      ],
    },
    {
      name: "Data Structures & Operations",
      problems: [
        {
          name: "Implement a Leaderboard",
          description:
            "Design a leaderboard system for a gaming application using Redis. The system should be able to add new players with scores, update existing player scores, and retrieve the top N players and a player's rank.",
          difficultyLevel: "Medium",
          prepPriority: "Common Pattern",
          topicHints: ["Sorted Sets", "ZADD", "ZINCRBY", "ZRANGE", "ZRANK"],
          tags: ["NoSQL", "Data Structures", "Redis"],
          hints: [
            "A Redis `sorted set` is the perfect data structure for this problem. It stores a unique member with a score, and automatically keeps the set sorted by score.",
            "`ZADD` is used to add or update a member (player) and their score.",
            "`ZRANGE` can be used to retrieve the top players by score.",
            "`ZRANK` will give you the rank of a specific player.",
          ],
          exampleTestCase: {
            input: "N/A",
            output:
              "A series of Redis commands demonstrating the leaderboard functionality.",
          },
          followUp: [
            "How would you handle a scenario with multiple leaderboards (e.g., for different games or seasons)?",
            "What are the time complexities of the `ZADD` and `ZRANK` commands?",
          ],
          questionLink: {
            questionName: "Redis Leaderboard",
            url: "https://redis.io/topics/leaderboards",
          },
          similarQuestions: [
            {
              questionName: "Redis Pub/Sub",
              url: "https://redis.io/topics/pubsub",
            },
          ],
          solutions: [],
        },
      ],
    },
  ],
};
