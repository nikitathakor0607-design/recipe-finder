// src/context/RecipeContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';

// Added 'export' here to fix your import error
export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // Load favorites from LocalStorage on initial load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('recipe-elite-favs')) || [];
    setFavorites(saved);
  }, []);

  // Save to LocalStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('recipe-elite-favs', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const isExist = prev.find((item) => item.id === recipe.id);
      if (isExist) {
        return prev.filter((item) => item.id !== recipe.id);
      } else {
        return [...prev, recipe];
      }
    });
  };

  const isFavorite = (id) => favorites.some((recipe) => recipe.id === id);

  return (
    <RecipeContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </RecipeContext.Provider>
  );
};

// Custom hook to use the context easily
export const useRecipeContext = () => useContext(RecipeContext);