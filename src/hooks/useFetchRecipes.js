import { useState, useCallback } from 'react';
import recipeData from '../data/recipes.json'; 

const useFetchRecipes = () => {
  const [loading, setLoading] = useState(false);

  // લિસ્ટ માટે (સર્ચ અને ફિલ્ટર)
  const fetchRecipes = useCallback(async (query = "") => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = recipeData.filter(recipe => 
          recipe.title.toLowerCase().includes(query.toLowerCase()) ||
          recipe.cuisineType.toLowerCase().includes(query.toLowerCase())
        );
        setLoading(false);
        resolve(filtered.length > 0 ? filtered : recipeData);
      }, 500);
    });
  }, []);

  // વિગતો માટે (નવું ફંક્શન - આ એરર સોલ્વ કરશે)
  const fetchRecipeDetails = useCallback(async (id) => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const recipe = recipeData.find(r => r.id === id);
        setLoading(false);
        resolve(recipe);
      }, 300);
    });
  }, []);

  return { fetchRecipes, fetchRecipeDetails, loading }; // fetchRecipeDetails અહીં રીટર્ન કરો
};

export default useFetchRecipes;