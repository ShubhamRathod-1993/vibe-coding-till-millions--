import { create } from 'zustand';

interface RecipeState {
  recipes: any[];
  loading: boolean;
  error: string;
  fetchRecipes: () => Promise<void>;
  createRecipe: (recipeData: any) => Promise<void>;
}

export const useRecipeStore = create<RecipeState>((set) => ({
  recipes: [],
  loading: false,
  error: '',
  fetchRecipes: async () => {
    set({ loading: true });
    try {
      const res = await fetch('/api/recipes');
      const data = await res.json();
      set({ recipes: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch recipes', loading: false });
    }
  },
  createRecipe: async (recipeData) => {
    set({ loading: true });
    try {
      const res = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(recipeData),
      });
      const data = await res.json();
      set((state) => ({ recipes: [...state.recipes, data], loading: false }));
    } catch (error) {
      set({ error: 'Failed to create recipe', loading: false });
    }
  },
}));