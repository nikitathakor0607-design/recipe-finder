import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RecipeCard from '../components/RecipeCard';
import '../styles/Favorites.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  // Load data from LocalStorage
  const loadFavorites = () => {
    // IMPORTANT: Make sure the key 'eliteFavorites' matches exactly in RecipeCard.jsx
    const data = JSON.parse(localStorage.getItem('eliteFavorites')) || [];
    setFavorites(data);
  };

  useEffect(() => {
    loadFavorites();

    // Listen for changes from other tabs/windows
    window.addEventListener('storage', loadFavorites);
    
    // Custom event listener for same-page updates (Optional but helpful)
    window.addEventListener('favoritesUpdated', loadFavorites);

    return () => {
      window.removeEventListener('storage', loadFavorites);
      window.removeEventListener('favoritesUpdated', loadFavorites);
    };
  }, []);

  return (
    <div className="favorites-page">
      <div className="favorites-container">
        {/* Header Section */}
        <motion.div 
          className="favorites-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="fav-title">YOUR <span>ELITE</span> SELECTIONS</h1>
          <div className="gold-divider"></div>
          <p className="fav-subtitle">A curated collection of your favorite luxury recipes.</p>
        </motion.div>

        {/* Recipes Grid or Empty State */}
        <AnimatePresence mode='wait'>
          {favorites.length > 0 ? (
            <motion.div 
              className="recipe-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="grid"
            >
              {favorites.map((recipe) => (
                <motion.div 
                  key={recipe.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Pass loadFavorites as a prop if you want to refresh the list when unliking from here */}
                  <RecipeCard recipe={recipe} onUpdate={loadFavorites} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="empty-favorites-box"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key="empty"
            >
              <div className="empty-glow-icon">✦</div>
              <h3>NO FAVORITES FOUND</h3>
              <p>Your culinary collection is empty. Start exploring to add masterpieces here.</p>
              <button className="go-back-btn" onClick={() => window.location.href='/search'}>
                Explore Recipes
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Favorites;