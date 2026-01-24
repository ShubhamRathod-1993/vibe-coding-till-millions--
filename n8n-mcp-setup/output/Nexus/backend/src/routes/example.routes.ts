import express from 'express';
import { validate } from '../middleware/validate';
import { ExampleSchema } from '../models/example.model';
import {
  getAllExamples,
  getExampleById,
  createExample,
  updateExample,
  deleteExample,
} from '../controllers/example.controller';

const router = express.Router();

// Create example schema for validation
const createExampleSchema = ExampleSchema.omit({ id: true, createdAt: true, updatedAt: true });
const updateExampleSchema = ExampleSchema.partial().omit({ id: true, createdAt: true, updatedAt: true });

// Example routes
router.get('/', getAllExamples);
router.get('/:id', getExampleById);
router.post('/', validate(createExampleSchema), createExample);
router.put('/:id', validate(updateExampleSchema), updateExample);
router.delete('/:id', deleteExample);

export default router;