import express from 'express';
import { getBooks, getBookById, createBook, addChapter } from '../controllers/bookController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getBooks)
  .post(protect, createBook); // In real app, add admin middleware here

router.route('/:id')
  .get(getBookById);

router.route('/:id/chapters')
  .post(protect, addChapter); // In real app, add admin middleware here

export default router;
