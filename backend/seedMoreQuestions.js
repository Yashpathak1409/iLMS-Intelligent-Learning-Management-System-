import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/questionModel.js';

dotenv.config();

const moreQuestions = [
  // React & Next.js
  { field: "React & Next.js", question: "What is the useEffect hook used for in React? Can you explain the dependency array?", keywords: ["side effects", "lifecycle", "mount", "unmount", "dependencies", "render"] },
  { field: "React & Next.js", question: "Explain the difference between useMemo and useCallback.", keywords: ["memoization", "value", "function", "performance", "re-render", "cache"] },
  { field: "React & Next.js", question: "What is React Context and when would you use it instead of passing props?", keywords: ["global", "prop drilling", "provider", "consumer", "state", "hierarchy"] },
  { field: "React & Next.js", question: "How does Next.js handle routing differently from standard React?", keywords: ["file-based", "pages", "app router", "dynamic", "folders", "react router"] },
  { field: "React & Next.js", question: "What is Static Site Generation (SSG) in Next.js? How does it differ from SSR?", keywords: ["build time", "pre-render", "html", "getStaticProps", "performance", "seo"] },
  
  // JavaScript
  { field: "JavaScript Fundamentals", question: "Explain the difference between var, let, and const.", keywords: ["scope", "block", "function", "hoisting", "reassignment", "mutable"] },
  { field: "JavaScript Fundamentals", question: "What are Promises in JavaScript and how do they relate to async/await?", keywords: ["asynchronous", "resolve", "reject", "then", "catch", "syntactic sugar", "event loop"] },
  { field: "JavaScript Fundamentals", question: "Explain the 'this' keyword in JavaScript. How does its value change?", keywords: ["context", "object", "bind", "call", "apply", "arrow function", "global"] },
  { field: "JavaScript Fundamentals", question: "What is object destructuring in JavaScript? Provide an example.", keywords: ["extract", "properties", "variables", "syntax", "array", "assignment"] },
  { field: "JavaScript Fundamentals", question: "What is the difference between == and === in JavaScript?", keywords: ["equality", "strict", "type coercion", "value", "type"] },

  // HTML & CSS
  { field: "Frontend & CSS", question: "What is the CSS Box Model?", keywords: ["margin", "border", "padding", "content", "width", "height"] },
  { field: "Frontend & CSS", question: "Explain the difference between relative, absolute, and fixed positioning in CSS.", keywords: ["flow", "document", "viewport", "parent", "scrolling", "offset"] },
  { field: "Frontend & CSS", question: "What are CSS Custom Properties (Variables) and what are their advantages?", keywords: ["var", "dynamic", "theme", "cascade", "maintainability", "root"] },
  { field: "Frontend & CSS", question: "What is Flexbox and how does it differ from CSS Grid?", keywords: ["one-dimensional", "two-dimensional", "row", "column", "layout", "alignment"] },
  { field: "Frontend & CSS", question: "Explain semantic HTML. Why is it important?", keywords: ["meaning", "accessibility", "seo", "screen readers", "header", "nav", "article"] },

  // Node.js & Backend
  { field: "Backend & APIs", question: "What is Node.js and why is it useful for building backend servers?", keywords: ["v8", "javascript", "runtime", "non-blocking", "event-driven", "asynchronous"] },
  { field: "Backend & APIs", question: "Explain the concept of Middleware in Express.js.", keywords: ["request", "response", "next", "functions", "intercept", "authentication", "logging"] },
  { field: "Backend & APIs", question: "What is a JWT (JSON Web Token) and how is it used for authentication?", header: "jwt", keywords: ["stateless", "header", "payload", "signature", "token", "verify", "authorization"] },
  { field: "Backend & APIs", question: "Explain the difference between PUT and PATCH HTTP methods.", keywords: ["replace", "entire", "partial", "update", "resource", "idempotent"] },
  { field: "Backend & APIs", question: "How do you handle error management gracefully in a Node.js API?", keywords: ["try", "catch", "middleware", "status code", "stack trace", "global handler"] },

  // Databases
  { field: "Databases", question: "What is normalization in SQL databases?", keywords: ["redundancy", "tables", "relationships", "foreign key", "primary key", "normal forms"] },
  { field: "Databases", question: "Explain the difference between a clustered and non-clustered index.", keywords: ["physical", "order", "pointers", "performance", "search", "leaf"] },
  { field: "Databases", question: "What is an ACID transaction?", keywords: ["atomicity", "consistency", "isolation", "durability", "rollback", "commit", "reliable"] },
  { field: "Databases", question: "Why would you use an ORM (Object Relational Mapper) like Prisma or Mongoose?", keywords: ["abstraction", "models", "query", "security", "injection", "schema"] },
  { field: "Databases", question: "What are foreign keys and how do they enforce referential integrity?", keywords: ["relationship", "parent", "child", "constraint", "delete", "cascade"] },

  // System Design & Architecture
  { field: "System Design", question: "Explain the concept of Load Balancing. Why is it important for scaling?", keywords: ["traffic", "servers", "distribution", "availability", "redundancy", "bottleneck"] },
  { field: "System Design", question: "What is a Microservices architecture? How does it compare to a Monolith?", keywords: ["independent", "services", "deployment", "scaling", "complexity", "coupled", "single codebase"] },
  { field: "System Design", question: "Explain the role of a CDN (Content Delivery Network).", keywords: ["edge", "servers", "cache", "static", "latency", "assets", "global"] },
  { field: "System Design", question: "What is caching and where can it be applied in a web application?", keywords: ["redis", "memory", "database", "browser", "speed", "performance", "temporary"] },
  { field: "System Design", question: "Describe horizontal vs. vertical scaling.", keywords: ["add", "machines", "upgrade", "cpu", "ram", "distributed", "limits"] },

  // Algorithms & Data Structures
  { field: "Algorithms & Data Structures", question: "What is a Hash Table and how does it handle collisions?", keywords: ["key", "value", "hash function", "buckets", "chaining", "linear probing", "o(1)"] },
  { field: "Algorithms & Data Structures", question: "Explain the difference between a Stack and a Queue.", keywords: ["lifo", "fifo", "push", "pop", "enqueue", "dequeue"] },
  { field: "Algorithms & Data Structures", question: "Describe a Binary Search Tree (BST) and its search time complexity.", keywords: ["left", "right", "node", "o(log n)", "sorted", "balanced"] },
  { field: "Algorithms & Data Structures", question: "What is Dynamic Programming? Give an example of a problem where it is useful.", keywords: ["overlapping", "subproblems", "memoization", "tabulation", "fibonacci", "optimal"] },
  { field: "Algorithms & Data Structures", question: "Explain how Merge Sort works.", keywords: ["divide", "conquer", "halves", "sort", "combine", "o(n log n)"] },

  // Web Security
  { field: "Security", question: "What is Cross-Site Scripting (XSS)? How do you prevent it?", keywords: ["injection", "malicious", "script", "sanitize", "escape", "input", "csp"] },
  { field: "Security", question: "What is CSRF (Cross-Site Request Forgery) and how can it be mitigated?", keywords: ["forged", "cookie", "session", "token", "anti-csrf", "samesite"] },
  { field: "Security", question: "Explain SQL Injection and how to prevent it.", keywords: ["query", "input", "parameterized", "prepared statements", "orm", "escape"] },
  { field: "Security", question: "Why is HTTPS important and how does it work briefly?", keywords: ["encryption", "ssl", "tls", "certificates", "secure", "man-in-the-middle"] },
  { field: "Security", question: "How should you store user passwords in a database?", keywords: ["hash", "salt", "bcrypt", "argon2", "plain text", "rainbow tables"] },

  // Git & Version Control
  { field: "DevOps & Deployment", question: "What is the difference between git merge and git rebase?", keywords: ["history", "linear", "commit", "branch", "conflicts", "squash"] },
  { field: "DevOps & Deployment", question: "Explain the purpose of a .gitignore file.", keywords: ["exclude", "track", "node_modules", "env", "secrets", "build"] },
  { field: "DevOps & Deployment", question: "What is a Pull Request (or Merge Request)?", keywords: ["review", "code", "branch", "collaborate", "approve", "main"] },
  
  // Software Engineering Practices
  { field: "Software Engineering Practices", question: "What is Test-Driven Development (TDD)?", keywords: ["fail", "pass", "refactor", "tests", "first", "confidence", "design"] },
  { field: "Software Engineering Practices", question: "Explain the SOLID principles briefly.", keywords: ["single responsibility", "open/closed", "liskov", "interface segregation", "dependency inversion", "oop"] },
  { field: "Software Engineering Practices", question: "What is the difference between Unit Testing, Integration Testing, and End-to-End Testing?", keywords: ["components", "isolated", "combined", "database", "user flow", "cypress", "jest"] },
  { field: "Software Engineering Practices", question: "Describe Agile methodology and how it differs from Waterfall.", keywords: ["iterative", "sprints", "flexible", "linear", "phases", "adapt"] },
  
  // TypeScript
  { field: "TypeScript", question: "What are the main advantages of using TypeScript over plain JavaScript?", keywords: ["types", "static", "compile", "errors", "autocomplete", "interfaces"] },
  { field: "TypeScript", question: "Explain the difference between an 'interface' and a 'type' in TypeScript.", keywords: ["extend", "implement", "union", "intersection", "objects", "primitives"] },
  { field: "TypeScript", question: "What are Generics in TypeScript and why are they useful?", keywords: ["reusable", "type variables", "dynamic", "components", "functions", "safety"] }
];

const seedMoreQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    let count = 0;
    for (const q of moreQuestions) {
      const newQ = new Question({
        field: q.field,
        question: q.question,
        keywords: q.keywords
      });
      await newQ.save();
      count++;
    }

    console.log(`Successfully added ${count} new questions to the database!`);
    process.exit();
  } catch (error) {
    console.error('Error seeding more questions:', error);
    process.exit(1);
  }
};

seedMoreQuestions();
