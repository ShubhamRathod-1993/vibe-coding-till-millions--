import express from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { rateRecipe, getRecipeRatings } from '../services/rating.service';
import { AuthenticatedRequest } from '../types/express';

const router = express.Router();

router.post('/', authenticate, async (req: AuthenticatedRequest, res) => {
  try {
    const { recipeId, score } = req.body;
    const rating = await rateRecipe(req.user!.id, recipeId, score);
    res.status(201).json(rating);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

router.get('/recipe/:recipeId', async (req, res) => {
  try {
    const ratings = await getRecipeRatings(req.params.recipeId);
    res.json(ratings);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

export default router;