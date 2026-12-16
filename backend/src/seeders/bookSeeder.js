import "dotenv/config";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
// import Book from "../models/Book.js";
import connectDB from "../config/db.js";

const books = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description:
      "A classic American novel set in the Jazz Age, exploring themes of wealth, love, and the American Dream through the mysterious millionaire Jay Gatsby.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 5.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 3.99, availableCopies: 5 },
      { format: "E-Book", rentalFee: 2.99, availableCopies: 999 },
    ],
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    description:
      "A powerful story of racial injustice and childhood innocence in the American South, told through the eyes of young Scout Finch.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 5.99, availableCopies: 4 },
      { format: "Paperback", rentalFee: 3.99, availableCopies: 6 },
      { format: "E-Book", rentalFee: 2.99, availableCopies: 999 },
    ],
  },
  {
    title: "1984",
    author: "George Orwell",
    description:
      "A dystopian masterpiece depicting a totalitarian future where Big Brother watches everything and the truth is whatever the Party says it is.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 6.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 4.99, availableCopies: 8 },
      { format: "E-Book", rentalFee: 2.99, availableCopies: 999 },
    ],
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description:
      "A romantic novel of manners that follows the character development of Elizabeth Bennet in Georgian England.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 5.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 3.99, availableCopies: 7 },
      { format: "E-Book", rentalFee: 1.99, availableCopies: 999 },
    ],
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    description:
      "A controversial novel following teenager Holden Caulfield's experiences in New York City, exploring themes of alienation and adolescence.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 5.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 4.99, availableCopies: 4 },
      { format: "E-Book", rentalFee: 2.99, availableCopies: 999 },
    ],
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    description:
      "The magical story of a young wizard discovering his identity and destiny at Hogwarts School of Witchcraft and Wizardry.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 5 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 10 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    description:
      "An epic high-fantasy adventure following the quest to destroy the One Ring and defeat the Dark Lord Sauron.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 9.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 6.99, availableCopies: 6 },
      { format: "E-Book", rentalFee: 4.99, availableCopies: 999 },
    ],
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description:
      "The prequel to The Lord of the Rings, following Bilbo Baggins on an unexpected journey with dwarves and a wizard.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 4 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 8 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    description:
      "An exploration of human history from the Stone Age to the present, examining how Homo sapiens came to dominate the world.",
    category: "Non-Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 8.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 6.99, availableCopies: 5 },
      { format: "E-Book", rentalFee: 4.99, availableCopies: 999 },
    ],
  },
  {
    title: "Educated",
    author: "Tara Westover",
    description:
      "A memoir about a young woman who grows up in a survivalist family and eventually escapes to pursue education and self-invention.",
    category: "Non-Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 6 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "Becoming",
    author: "Michelle Obama",
    description:
      "The intimate memoir of the former First Lady of the United States, chronicling her life from childhood to her time in the White House.",
    category: "Non-Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 8.99, availableCopies: 4 },
      { format: "Paperback", rentalFee: 6.99, availableCopies: 7 },
      { format: "E-Book", rentalFee: 4.99, availableCopies: 999 },
    ],
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "A practical guide to breaking bad habits and building good ones through tiny changes that deliver remarkable results.",
    category: "Non-Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 5 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 10 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    description:
      "A comprehensive textbook covering a broad range of algorithms in depth, widely used in computer science education.",
    category: "Academic",
    formats: [
      { format: "Hardcover", rentalFee: 12.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 9.99, availableCopies: 3 },
      { format: "E-Book", rentalFee: 7.99, availableCopies: 999 },
    ],
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    description:
      "A handbook of agile software craftsmanship, teaching principles and practices for writing clean, maintainable code.",
    category: "Academic",
    formats: [
      { format: "Hardcover", rentalFee: 10.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 7.99, availableCopies: 5 },
      { format: "E-Book", rentalFee: 5.99, availableCopies: 999 },
    ],
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
    description:
      "Essential reading for software developers, offering practical advice on programming and professional development.",
    category: "Academic",
    formats: [
      { format: "Hardcover", rentalFee: 11.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 8.99, availableCopies: 4 },
      { format: "E-Book", rentalFee: 6.99, availableCopies: 999 },
    ],
  },
  {
    title: "Calculus: Early Transcendentals",
    author: "James Stewart",
    description:
      "A comprehensive calculus textbook covering limits, derivatives, integrals, and their applications.",
    category: "Academic",
    formats: [
      { format: "Hardcover", rentalFee: 13.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 10.99, availableCopies: 4 },
      { format: "E-Book", rentalFee: 8.99, availableCopies: 999 },
    ],
  },
  {
    title: "Principles of Economics",
    author: "N. Gregory Mankiw",
    description:
      "An introduction to economic principles and their application to various policy issues and everyday life.",
    category: "Academic",
    formats: [
      { format: "Hardcover", rentalFee: 12.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 9.99, availableCopies: 5 },
      { format: "E-Book", rentalFee: 7.99, availableCopies: 999 },
    ],
  },
  {
    title: "Watchmen",
    author: "Alan Moore",
    description:
      "A groundbreaking graphic novel that deconstructs the superhero genre, set in an alternate 1980s America.",
    category: "Comics",
    formats: [
      { format: "Hardcover", rentalFee: 8.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 6.99, availableCopies: 6 },
      { format: "E-Book", rentalFee: 4.99, availableCopies: 999 },
    ],
  },
  {
    title: "The Sandman: Preludes & Nocturnes",
    author: "Neil Gaiman",
    description:
      "The first volume of the acclaimed series following Dream, one of the Endless, as he rebuilds his realm after imprisonment.",
    category: "Comics",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 5 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "Batman: The Dark Knight Returns",
    author: "Frank Miller",
    description:
      "A dark and gritty tale of an aging Batman coming out of retirement to fight crime in a dystopian Gotham City.",
    category: "Comics",
    formats: [
      { format: "Hardcover", rentalFee: 8.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 6.99, availableCopies: 7 },
      { format: "E-Book", rentalFee: 4.99, availableCopies: 999 },
    ],
  },
  {
    title: "Maus",
    author: "Art Spiegelman",
    description:
      "A Pulitzer Prize-winning graphic novel depicting the Holocaust through the story of the author's father, with Jews as mice and Nazis as cats.",
    category: "Comics",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 4 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "V for Vendetta",
    author: "Alan Moore",
    description:
      "A dystopian political thriller about a masked vigilante fighting against a totalitarian regime in a future Britain.",
    category: "Comics",
    formats: [
      { format: "Hardcover", rentalFee: 7.99, availableCopies: 3 },
      { format: "Paperback", rentalFee: 5.99, availableCopies: 6 },
      { format: "E-Book", rentalFee: 3.99, availableCopies: 999 },
    ],
  },
  {
    title: "One Hundred Years of Solitude",
    author: "Gabriel García Márquez",
    description:
      "A landmark of magical realism telling the multi-generational story of the Buendía family in the fictional town of Macondo.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 6.99, availableCopies: 2 },
      { format: "Paperback", rentalFee: 4.99, availableCopies: 5 },
      { format: "E-Book", rentalFee: 2.99, availableCopies: 999 },
    ],
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    description:
      "A philosophical novel about a young Andalusian shepherd's journey to Egypt in pursuit of his Personal Legend.",
    category: "Fiction",
    formats: [
      { format: "Hardcover", rentalFee: 6.99, availableCopies: 4 },
      { format: "Paperback", rentalFee: 4.99, availableCopies: 8 },
      { format: "E-Book", rentalFee: 2.99, availableCopies: 999 },
    ],
  },
];

const seedBooks = async () => {
  try {
    await connectDB();

    // Clear existing books
    await Book.deleteMany({});
    console.log("Existing books cleared");

    // Insert new books
    const insertedBooks = await Book.insertMany(books);
    console.log(`${insertedBooks.length} books seeded successfully`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding books:", error);
    process.exit(1);
  }
};

seedBooks();
