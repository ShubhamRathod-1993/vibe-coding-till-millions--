import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const rateRecipe = async (userId: string, recipeId: string, score: number) => {
  const rating = await prisma.rating.upsert({
    where: { userId_recipeId: { userId, recipeId } },
    create: { userId, recipeId, score },
    update: { score },
  });
  return rating;
};

export const getRecipeRatings = async (recipeId: string) => {
  const ratings = await prisma.rating.findMany({
    where: { recipeId },
    include: { user: true },
  });
  return ratings;
};