import express from 'express';
import { registerUser, loginUser, getUserProfile, enrollCourse, saveQuizScore, getAllStudents, addBook, saveInterviewScore } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.post('/enroll', protect, enrollCourse);
router.post('/quiz-score', protect, saveQuizScore);
router.post('/interview-score', protect, saveInterviewScore);
router.post('/add-book', protect, addBook);
router.get('/students', protect, getAllStudents);

export default router;
