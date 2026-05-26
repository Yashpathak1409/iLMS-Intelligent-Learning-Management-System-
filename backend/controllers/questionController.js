import Question from '../models/questionModel.js';

// @desc    Get all questions
// @route   GET /api/questions
// @access  Public
export const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({});
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new question
// @route   POST /api/questions
// @access  Private (Admin/Teacher)
export const createQuestion = async (req, res) => {
  try {
    const { field, question, keywords } = req.body;

    const newQuestion = new Question({
      field,
      question,
      keywords
    });

    const createdQuestion = await newQuestion.save();
    res.status(201).json(createdQuestion);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create question', error: error.message });
  }
};
