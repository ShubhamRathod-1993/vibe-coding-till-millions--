'use client';
import { useEffect } from 'react';
import { useRecipeStore } from '@/store/recipeStore';
import Link from 'next/link';

export default function Recipes() {
  const { recipes, loading, error, fetchRecipes } = useRecipeStore();
  
  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  
  return (
    <div>
      <h1>Recipes</h1>
      <Link href="/recipes/create">Create Recipe</Link>
      <div>
        {recipes.map((recipe) => (
          <div key={recipe.id}>
            <h2>{recipe.title}</h2>
            <p>{recipe.description}</p>
            <Link href={`/recipes/${recipe.id}`}>View Recipe</Link>
          </div>
        ))}
      </div>
    </div>
  );
}