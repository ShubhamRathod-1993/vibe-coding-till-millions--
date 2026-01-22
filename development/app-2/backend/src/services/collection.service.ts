import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createCollection = async (userId: string, name: string, description: string, isPublic: boolean) => {
  const collection = await prisma.collection.create({
    data: { userId, name, description, isPublic },
  });
  return collection;
};

export const getCollections = async (userId: string) => {
  const collections = await prisma.collection.findMany({
    where: { userId },
    include: { recipes: true },
  });
  return collections;
};

export const addRecipeToCollection = async (collectionId: string, recipeId: string) => {
  const collectionRecipe = await prisma.collectionRecipe.create({
    data: { collectionId, recipeId },
  });
  return collectionRecipe;
};