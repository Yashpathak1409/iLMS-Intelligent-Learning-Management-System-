import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/bookModel.js';
import fs from 'fs';
import path from 'path';

dotenv.config();

const booksMetadata = [
  {
    title: "C Programming Essentials",
    author: "ILMS Academy",
    category: "Software Engineering",
    pages: 464,
    price: 34.99,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80",
    description: "Learn C from scratch. Understand pointers, memory management, and how to write efficient C code for system programming.",
    fileId: "c-programming.json"
  },
  {
    title: "Mastering C#",
    author: "ILMS Academy",
    category: "Software Engineering",
    pages: 472,
    price: 39.99,
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=500&q=80",
    description: "A complete guide to C# and the .NET framework. Learn object-oriented programming, LINQ, and how to build modern C# applications.",
    fileId: "csharp-masterclass.json"
  },
  {
    title: "Java Enterprise Edition",
    author: "ILMS Academy",
    category: "Software Engineering",
    pages: 500,
    price: 45.00,
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=500&q=80",
    description: "Master Java development. From basics to Spring Boot, learn how to build scalable, production-grade applications.",
    fileId: "java-enterprise.json"
  },
  {
    title: "Advanced JavaScript",
    author: "ILMS Academy",
    category: "Web Development",
    pages: 350,
    price: 29.99,
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=500&q=80",
    description: "Take your JavaScript skills to the next level. Understand closures, prototypes, async/await, and the V8 engine.",
    fileId: "advanced-javascript.json"
  },
  {
    title: ".NET Architecture",
    author: "ILMS Academy",
    category: "Architecture",
    pages: 300,
    price: 49.99,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80",
    description: "Learn clean architecture principles in .NET. Build maintainable, testable, and scalable enterprise systems.",
    fileId: "dotnet-architecture.json"
  }
];

const seedBooks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Book.deleteMany(); // Clear existing books
    console.log('Existing books cleared');

    for (const metadata of booksMetadata) {
      const filePath = path.join(process.cwd(), '../frontend/src/data/ebooks', metadata.fileId);
      const fileData = fs.readFileSync(filePath, 'utf8');
      const bookData = JSON.parse(fileData);

      const book = new Book({
        title: metadata.title,
        author: metadata.author,
        category: metadata.category,
        image: metadata.image,
        description: metadata.description,
        price: metadata.price,
        pages: metadata.pages,
        chapters: bookData.chapters
      });

      await book.save();
      console.log(`Saved book: ${metadata.title}`);
    }

    console.log('Books seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding books:', error);
    process.exit(1);
  }
};

seedBooks();
