import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// Generate JWT
const generateToken = (id) => {
  // Use a fallback secret for development if JWT_SECRET is not in .env
  const secret = process.env.JWT_SECRET || 'fallback_secret_for_development';
  return jwt.sign({ id }, secret, {
    expiresIn: '30d',
  });
};

// @desc    Register new user
// @route   POST /api/users/register
// @access  Public
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'student',
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate a user
// @route   POST /api/users/login
// @access  Public
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        enrolledCourses: user.enrolledCourses,
        quizScores: user.quizScores,
        assignments: user.assignments,
        mockInterviews: user.mockInterviews,
        purchasedBooks: user.purchasedBooks,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user profile (includes enrolled courses)
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        enrolledCourses: user.enrolledCourses,
        quizScores: user.quizScores,
        assignments: user.assignments,
        mockInterviews: user.mockInterviews,
        purchasedBooks: user.purchasedBooks,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Enroll in a course
// @route   POST /api/users/enroll
// @access  Private
export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: 'Course ID is required' });
    }

    const user = await User.findById(req.user._id);

    if (user) {
      if (user.enrolledCourses.includes(courseId)) {
        return res.status(400).json({ message: 'Already enrolled in this course' });
      }

      user.enrolledCourses.push(courseId);
      await user.save();

      res.status(200).json({ 
        message: 'Successfully enrolled',
        enrolledCourses: user.enrolledCourses
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Save an interview score
// @route   POST /api/users/interview-score
// @access  Private
export const saveInterviewScore = async (req, res) => {
  try {
    const { topic, score, status, timeTaken } = req.body;

    if (!topic || score === undefined) {
      return res.status(400).json({ message: 'Topic and score are required' });
    }

    const user = await User.findById(req.user._id);

    if (user) {
      user.mockInterviews.push({ topic, score, status, timeTaken, date: Date.now() });
      await user.save();

      res.status(200).json({ 
        message: 'Interview score saved successfully',
        mockInterviews: user.mockInterviews
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Save a quiz score
// @route   POST /api/users/quiz-score
// @access  Private
export const saveQuizScore = async (req, res) => {
  try {
    const { topic, score, total } = req.body;

    if (!topic || score === undefined || total === undefined) {
      return res.status(400).json({ message: 'Topic, score, and total are required' });
    }

    const user = await User.findById(req.user._id);

    if (user) {
      user.quizScores.push({ topic, score, total });
      await user.save();

      res.status(200).json({ 
        message: 'Quiz score saved successfully',
        quizScores: user.quizScores
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all students for Universal Dashboard
// @route   GET /api/users/students
// @access  Private (Teacher/Admin)
export const getAllStudents = async (req, res) => {
  try {
    // Only return users who are 'student'
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add book to user's purchased books
// @route   POST /api/users/add-book
// @access  Private
export const addBook = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      const { bookId, title, author, image } = req.body;

      const alreadyAdded = user.purchasedBooks.find(b => b.bookId === bookId);
      if (alreadyAdded) {
        return res.status(400).json({ message: 'Book already in your library' });
      }

      user.purchasedBooks.push({
        bookId,
        title,
        author,
        image
      });

      await user.save();
      res.status(201).json(user.purchasedBooks);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
