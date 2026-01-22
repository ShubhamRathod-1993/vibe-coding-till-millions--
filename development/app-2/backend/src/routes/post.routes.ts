import express from 'express';
import { authenticate } from '../middleware/auth.middleware';
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  commentOnPost,
  deleteComment,
} from '../controllers/post.controller';
import { validate } from '../middleware/validation.middleware';
import { createPostSchema, updatePostSchema, commentSchema } from '../validators/post.validator';

const router = express.Router();

router.post('/', authenticate, validate(createPostSchema), createPost);
router.get('/', authenticate, getPosts);
router.get('/:id', authenticate, getPostById);
router.put('/:id', authenticate, validate(updatePostSchema), updatePost);
router.delete('/:id', authenticate, deletePost);
router.post('/:id/like', authenticate, likePost);
router.post('/:id/unlike', authenticate, unlikePost);
router.post('/:id/comments', authenticate, validate(commentSchema), commentOnPost);
router.delete('/:id/comments/:commentId', authenticate, deleteComment);

export default router;
