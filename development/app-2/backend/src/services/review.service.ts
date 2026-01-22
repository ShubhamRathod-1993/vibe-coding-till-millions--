import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createReview = async (userId: string, recipeId: string, content: string) => {
  const review = await prisma.review.create({
    data: { userId, recipeId, content },
  });
  return review;
};

export const getRecipeReviews = async (recipeId: string) => {
  const reviews = await prisma.review.findMany({
    where: { recipeId },
    include: { user: true },
  });
  return reviews;
};