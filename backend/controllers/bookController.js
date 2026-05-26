import Book from '../models/bookModel.js';

// @desc    Get all books
// @route   GET /api/books
// @access  Public
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get book by ID
// @route   GET /api/books/:id
// @access  Public
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new book
// @route   POST /api/books
// @access  Private (Admin/Teacher)
export const createBook = async (req, res) => {
  try {
    const { title, author, category, image, description, price, pages } = req.body;

    const book = new Book({
      title,
      author: author || 'ILMS Academy',
      category,
      image,
      description,
      price: price || 0,
      pages: pages || 0,
      chapters: []
    });

    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create book', error: error.message });
  }
};

// @desc    Add a chapter to a book
// @route   POST /api/books/:id/chapters
// @access  Private (Admin/Teacher)
export const addChapter = async (req, res) => {
  try {
    const { title, content } = req.body;
    const book = await Book.findById(req.params.id);

    if (book) {
      const chapter = {
        title,
        content
      };

      book.chapters.push(chapter);
      await book.save();

      res.status(201).json({ message: 'Chapter added successfully', book });
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to add chapter', error: error.message });
  }
};
