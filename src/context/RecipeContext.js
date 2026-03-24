// src/context/RecipeContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import toast from 'react-hot-toast';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Initial Load from LocalStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('eliteFavorites')) || [];
      setFavorites(saved);
    } catch (error) {
      console.error("Error loading favorites:", error);
      setFavorites([]);
    }
    setIsLoaded(true);
  }, []);

  // 2. Sync State to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('eliteFavorites', JSON.stringify(favorites));
      window.dispatchEvent(new Event('favoritesUpdated'));
    }
  }, [favorites, isLoaded]);

  /**
   * Toggles favorite status
   * Fixed: Moved toast outside of the setFavorites functional update 
   * to prevent the double-toast bug shown in your screenshot.
   */
  const toggleFavorite = (recipe) => {
    const isExist = favorites.some((item) => String(item.id) === String(recipe.id));
    const toastId = `toast-${recipe.id}`; // Unique ID prevents duplicates

    if (isExist) {
      // Remove Logic
      setFavorites((prev) => prev.filter((item) => String(item.id) !== String(recipe.id)));
      
      toast(`${recipe.title} removed`, {
        id: toastId,
        icon: '✨',
        style: {
          border: '1px solid #d4af37',
          padding: '12px 20px',
          color: '#fff',
          background: '#1a1a1a',
        },
      });
    } else {
      // Add Logic
      setFavorites((prev) => [...prev, recipe]);

      toast.success(`${recipe.title} added to Elite Collection!`, {
        id: toastId,
        style: {
          border: '1px solid #d4af37',
          padding: '12px 20px',
          color: '#d4af37',
          background: '#000',
          fontWeight: '600',
          letterSpacing: '1px'
        },
        iconTheme: {
          primary: '#d4af37',
          secondary: '#000',
        },
      });
    }
  };

  const isFavorite = (id) => {
    return favorites.some((recipe) => String(recipe?.id) === String(id));
  };

  return (
    <RecipeContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipeContext = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error("useRecipeContext must be used within a RecipeProvider");
  }
  return context;
};