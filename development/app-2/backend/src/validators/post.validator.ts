import { z } from 'zod';

export const createPostSchema = z.object({
  content: z.string().min(1).max(500),
  image: z.string().url().optional(),
});

export const updatePostSchema = z.object({
  content: z.string().min(1).max(500).optional(),
  image: z.string().url().optional(),
});

export const commentSchema = z.object({
  content: z.string().min(1).max(500),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type CommentInput = z.infer<typeof commentSchema>;
