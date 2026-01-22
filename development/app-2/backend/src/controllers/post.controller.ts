import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createPost = async (req: Request, res: Response) => {
  try {
    const { content, image } = req.body;
    
    const post = await prisma.post.create({
      data: {
        content,
        image,
        userId: req.user.id,
      },
      include: {
        user: true,
        _count: {
          select: { likes: true, comments: true },
        },
      },
    });
    
    res.status(201).json({
      id: post.id,
      content: post.content,
      image: post.image,
      user: {
        id: post.user.id,
        username: post.user.username,
        name: post.user.name,
        avatar: post.user.avatar,
      },
      likesCount: post._count.likes,
      commentsCount: post._count.comments,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
};

export const getPosts = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const posts = await prisma.post.findMany({
      take: Number(limit),
      skip: (Number(page) - 1) * Number(limit),
      orderBy: { createdAt: 'desc' },
      include: {
        user: true,
        _count: {
          select: { likes: true, comments: true },
        },
        likes: {
          where: { userId: req.user.id },
          select: { userId: true },
        },
      },
    });
    
    const total = await prisma.post.count();
    
    res.json({
      posts: posts.map((post) => ({
        id: post.id,
        content: post.content,
        image: post.image,
        user: {
          id: post.user.id,
          username: post.user.username,
          name: post.user.name,
          avatar: post.user.avatar,
        },
        likesCount: post._count.likes,
        commentsCount: post._count.comments,
        isLiked: post.likes.length > 0,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
      })),
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
};

export const getPostById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        user: true,
        comments: {
          include: {
            user: true,
          },
          orderBy: { createdAt: 'asc' },
        },
        _count: {
          select: { likes: true, comments: true },
        },
        likes: {
          where: { userId: req.user.id },
          select: { userId: true },
        },
      },
    });
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json({
      id: post.id,
      content: post.content,
      image: post.image,
      user: {
        id: post.user.id,
        username: post.user.username,
        name: post.user.name,
        avatar: post.user.avatar,
      },
      comments: post.comments.map((comment) => ({
        id: comment.id,
        content: comment.content,
        user: {
          id: comment.user.id,
          username: comment.user.username,
          name: comment.user.name,
          avatar: comment.user.avatar,
        },
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
      })),
      likesCount: post._count.likes,
      commentsCount: post._count.comments,
      isLiked: post.likes.length > 0,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { content, image } = req.body;
    
    const post = await prisma.post.findUnique({ where: { id } });
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    if (post.userId !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to update this post' });
    }
    
    const updatedPost = await prisma.post.update({
      where: { id },
      data: { content, image },
    });
    
    res.json({
      id: updatedPost.id,
      content: updatedPost.content,
      image: updatedPost.image,
      updatedAt: updatedPost.updatedAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update post' });
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const post = await prisma.post.findUnique({ where: { id } });
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    if (post.userId !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this post' });
    }
    
    await prisma.post.delete({ where: { id } });
    
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete post' });
  }
};

export const likePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const existingLike = await prisma.like.findFirst({
      where: {
        userId: req.user.id,
        postId: id,
      },
    });
    
    if (existingLike) {
      return res.status(400).json({ error: 'Already liked this post' });
    }
    
    await prisma.like.create({
      data: {
        userId: req.user.id,
        postId: id,
      },
    });
    
    res.json({ message: 'Post liked successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to like post' });
  }
};

export const unlikePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    await prisma.like.deleteMany({
      where: {
        userId: req.user.id,
        postId: id,
      },
    });
    
    res.json({ message: 'Post unliked successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to unlike post' });
  }
};

export const commentOnPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    
    const comment = await prisma.comment.create({
      data: {
        content,
        userId: req.user.id,
        postId: id,
      },
      include: {
        user: true,
      },
    });
    
    res.status(201).json({
      id: comment.id,
      content: comment.content,
      user: {
        id: comment.user.id,
        username: comment.user.username,
        name: comment.user.name,
        avatar: comment.user.avatar,
      },
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to comment on post' });
  }
};

export const deleteComment = async (req: Request, res: Response) => {
  try {
    const { id, commentId } = req.params;
    
    const comment = await prisma.comment.findUnique({ where: { id: commentId } });
    
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    
    if (comment.userId !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this comment' });
    }
    
    await prisma.comment.delete({ where: { id: commentId } });
    
    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete comment' });
  }
};
