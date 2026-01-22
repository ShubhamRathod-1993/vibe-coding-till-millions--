'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useRecipeStore } from '@/store/recipeStore';

export default function CreateRecipe() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState(['']);
  const [instructions, setInstructions] = useState(['']);
  const router = useRouter();
  const { createRecipe } = useRecipeStore();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createRecipe({ title, description, ingredients, instructions });
    router.push('/recipes');
  };
  
  const addIngredient = () => setIngredients([...ingredients, '']);
  const addInstruction = () => setInstructions([...instructions, '']);
  
  return (
    <div>
      <h1>Create Recipe</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        <h2>Ingredients</h2>
        {ingredients.map((ingredient, index) => (
          <input key={index} type="text" value={ingredient} onChange={(e) => {
            const newIngredients = [...ingredients];
            newIngredients[index] = e.target.value;
            setIngredients(newIngredients);
          }} placeholder="Ingredient" required />
        ))}
        <button type="button" onClick={addIngredient}>Add Ingredient</button>
        <h2>Instructions</h2>
        {instructions.map((instruction, index) => (
          <textarea key={index} value={instruction} onChange={(e) => {
            const newInstructions = [...instructions];
            newInstructions[index] = e.target.value;
            setInstructions(newInstructions);
          }} placeholder="Instruction" required />
        ))}
        <button type="button" onClick={addInstruction}>Add Instruction</button>
        <button type="submit">Create Recipe</button>
      </form>
    </div>
  );
}