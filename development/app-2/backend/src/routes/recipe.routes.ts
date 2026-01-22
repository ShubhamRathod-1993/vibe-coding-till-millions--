import express from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { createRecipe, getRecipes, getRecipeById, updateRecipe, deleteRecipe, searchRecipes } from '../services/recipe.service';
import { AuthenticatedRequest } from '../types/express';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const recipes = await getRecipes();
    res.json(recipes);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const recipe = await getRecipeById(req.params.id);
    if (!recipe) return res.status(404).json({ error: 'Recipe not found' });
    res.json(recipe);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

router.post('/', authenticate, async (req: AuthenticatedRequest, res) => {
  try {
    const recipe = await createRecipe(req.user!.id, req.body);
    res.status(201).json(recipe);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const recipe = await updateRecipe(req.params.id, req.body);
    res.json(recipe);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    await deleteRecipe(req.params.id);
    res.status(204).end();
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

router.get('/search', async (req, res) => {
  try {
    const query = req.query.q as string;
    const recipes = await searchRecipes(query);
    res.json(recipes);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

export default router;