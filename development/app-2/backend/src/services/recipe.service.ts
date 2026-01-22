import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createRecipe = async (userId: string, recipeData: any) => {
  const recipe = await prisma.recipe.create({
    data: { ...recipeData, userId },
  });
  return recipe;
};

export const getRecipes = async () => {
  const recipes = await prisma.recipe.findMany({
    include: { user: true, ratings: true },
  });
  return recipes;
};

export const getRecipeById = async (id: string) => {
  const recipe = await prisma.recipe.findUnique({
    where: { id },
    include: { user: true, ratings: true, reviews: true },
  });
  return recipe;
};

export const updateRecipe = async (id: string, recipeData: any) => {
  const recipe = await prisma.recipe.update({
    where: { id },
    data: recipeData,
  });
  return recipe;
};

export const deleteRecipe = async (id: string) => {
  const recipe = await prisma.recipe.delete({
    where: { id },
  });
  return recipe;
};

export const searchRecipes = async (query: string) => {
  const recipes = await prisma.recipe.findMany({
    where: {
      OR: [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
      ],
    },
    include: { user: true, ratings: true },
  });
  return recipes;
};