import express from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { createCollection, getCollections, addRecipeToCollection } from '../services/collection.service';
import { AuthenticatedRequest } from '../types/express';

const router = express.Router();

router.post('/', authenticate, async (req: AuthenticatedRequest, res) => {
  try {
    const { name, description, isPublic } = req.body;
    const collection = await createCollection(req.user!.id, name, description, isPublic);
    res.status(201).json(collection);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

router.get('/', authenticate, async (req: AuthenticatedRequest, res) => {
  try {
    const collections = await getCollections(req.user!.id);
    res.json(collections);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/recipes', authenticate, async (req: AuthenticatedRequest, res) => {
  try {
    const { recipeId } = req.body;
    const collectionRecipe = await addRecipeToCollection(req.params.id, recipeId);
    res.status(201).json(collectionRecipe);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

export default router;