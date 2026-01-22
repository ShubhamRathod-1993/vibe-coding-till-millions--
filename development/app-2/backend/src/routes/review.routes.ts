import express from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { createReview, getRecipeReviews } from '../services/review.service';
import { AuthenticatedRequest } from '../types/express';

const router = express.Router();

router.post('/', authenticate, async (req: AuthenticatedRequest, res) => {
  try {
    const { recipeId, content } = req.body;
    const review = await createReview(req.user!.id, recipeId, content);
    res.status(201).json(review);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

router.get('/recipe/:recipeId', async (req, res) => {
  try {
    const reviews = await getRecipeReviews(req.params.recipeId);
    res.json(reviews);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

export default router;