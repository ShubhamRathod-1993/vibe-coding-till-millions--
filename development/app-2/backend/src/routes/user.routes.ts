import express from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  getCurrentUser,
  getUserById,
  updateUser,
  deleteUser,
  followUser,
  unfollowUser,
} from '../controllers/user.controller';

const router = express.Router();

router.get('/me', authenticate, getCurrentUser);
router.get('/:id', authenticate, getUserById);
router.put('/me', authenticate, updateUser);
router.delete('/me', authenticate, deleteUser);
router.post('/:id/follow', authenticate, followUser);
router.post('/:id/unfollow', authenticate, unfollowUser);

export default router;
