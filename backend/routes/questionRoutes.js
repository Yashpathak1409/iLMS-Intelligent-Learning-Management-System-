import express from 'express';
import { getQuestions, createQuestion } from '../controllers/questionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getQuestions)
  .post(protect, createQuestion); // In a real app, add admin middleware

export default router;
