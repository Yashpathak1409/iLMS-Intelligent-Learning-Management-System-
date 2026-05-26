import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Question from './models/questionModel.js';

dotenv.config();

const interviewQuestions = [
  {
    field: "React & Next.js",
    question: "Explain the difference between React Server Components and Client Components in Next.js. When would you use one over the other?",
    keywords: ["server", "client", "bundle size", "interactive", "seo", "fetch", "state", "hooks"]
  },
  {
    field: "JavaScript Fundamentals",
    question: "Describe the concept of 'Closure' in JavaScript. Provide a practical use case where a closure is necessary or beneficial.",
    keywords: ["scope", "inner function", "outer function", "variables", "encapsulation", "private", "memory", "lexical"]
  },
  {
    field: "React & Next.js",
    question: "How does the Virtual DOM work in React, and how does it improve performance compared to directly manipulating the real DOM?",
    keywords: ["virtual dom", "reconciliation", "diffing", "batch", "updates", "memory", "performance", "real dom"]
  },
  {
    field: "JavaScript Fundamentals",
    question: "Explain the Event Loop in JavaScript. How does it handle asynchronous operations like setTimeout and Promises?",
    keywords: ["call stack", "callback queue", "microtask", "macrotask", "single-threaded", "non-blocking", "event loop"]
  },
  {
    field: "Frontend & CSS",
    question: "What is CSS Specificity? How is it calculated, and how do you resolve conflicts when multiple rules apply to the same element?",
    keywords: ["id", "class", "tag", "inline", "important", "cascade", "weight", "points"]
  },
  {
    field: "Databases",
    question: "Describe the difference between SQL and NoSQL databases. In what scenarios would you choose a NoSQL database like MongoDB over a relational database like PostgreSQL?",
    keywords: ["relational", "document", "schema", "flexible", "scaling", "acid", "joins", "structured", "unstructured"]
  },
  {
    field: "Backend & APIs",
    question: "What are RESTful APIs? Explain the core principles of REST and the typical HTTP methods used.",
    keywords: ["stateless", "client-server", "get", "post", "put", "delete", "resource", "endpoints", "json"]
  },
  {
    field: "React & Next.js",
    question: "How do you manage state in a large-scale React application? Discuss the pros and cons of using Context API versus a library like Redux or Zustand.",
    keywords: ["context", "redux", "zustand", "prop drilling", "global state", "performance", "re-renders", "boilerplate"]
  },
  {
    field: "Algorithms & Data Structures",
    question: "Explain the concept of 'Time Complexity' (Big O Notation). Why is it important when designing algorithms?",
    keywords: ["big o", "time", "space", "scaling", "performance", "worst-case", "efficiency", "n log n"]
  },
  {
    field: "Backend & APIs",
    question: "What is CORS (Cross-Origin Resource Sharing)? Why does it exist, and how do you configure a backend server to handle it?",
    keywords: ["security", "origin", "browser", "headers", "policy", "preflight", "options", "allow"]
  },
  {
    field: "Backend & APIs",
    question: "Describe the differences between Authentication and Authorization. Give an example of how you would implement both in a web application.",
    keywords: ["identity", "permissions", "who", "what", "jwt", "roles", "login", "access"]
  },
  {
    field: "Backend & APIs",
    question: "What are WebSockets? How do they differ from standard HTTP requests, and what are typical use cases for them?",
    keywords: ["real-time", "bidirectional", "connection", "persistent", "chat", "polling", "tcp"]
  },
  {
    field: "DevOps & Deployment",
    question: "Explain what Docker is and the problems it solves in software development and deployment.",
    keywords: ["container", "image", "isolation", "environment", "dependencies", "consistent", "ship", "virtualization"]
  },
  {
    field: "Behavioral & Soft Skills",
    question: "Tell me about a time you had a conflict with a team member over a technical decision. How did you resolve it?",
    keywords: ["communication", "compromise", "data", "testing", "listen", "perspective", "evidence", "respect"]
  },
  {
    field: "DevOps & Deployment",
    question: "What is Continuous Integration and Continuous Deployment (CI/CD)? Briefly describe the benefits of having a CI/CD pipeline.",
    keywords: ["automation", "testing", "deploy", "pipeline", "fast", "reliable", "github actions", "merge"]
  }
];

const seedQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Question.deleteMany(); // Clear existing
    console.log('Existing questions cleared');

    for (const q of interviewQuestions) {
      const newQ = new Question({
        field: q.field,
        question: q.question,
        keywords: q.keywords
      });
      await newQ.save();
    }

    console.log(`Seeded ${interviewQuestions.length} questions successfully!`);
    process.exit();
  } catch (error) {
    console.error('Error seeding questions:', error);
    process.exit(1);
  }
};

seedQuestions();
