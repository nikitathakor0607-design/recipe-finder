import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiHeart, HiOutlineHeart } from 'react-icons/hi';
import { useRecipeContext } from '../context/RecipeContext';
import '../styles/RecipeCard.css';

const RecipeCard = ({ recipe, onUpdate }) => {
  const { toggleFavorite, isFavorite } = useRecipeContext();
  const favorite = isFavorite(recipe.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Link પર ક્લિક ન થઈ જાય તે માટે
    
    toggleFavorite(recipe);

    // જો આ કાર્ડ Favorites પેજ પર હોય, તો તેને તરત જ રિફ્રેશ કરવા માટે
    if (onUpdate) {
      setTimeout(() => {
        onUpdate();
      }, 100);
    }
  };

  return (
    <motion.div 
      className="recipe-card" 
      whileHover={{ y: -12, shadow: "0 20px 40px rgba(0,0,0,0.6)" }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="card-img-container">
        <img src={recipe.image} alt={recipe.title} loading="lazy" />
        
        {/* Luxury Favorite Badge */}
        <button 
          className={`fav-badge ${favorite ? 'active' : ''}`} 
          onClick={handleFavoriteClick}
          aria-label="Add to Favorites"
        >
          <AnimatePresence mode="wait">
            {favorite ? (
              <motion.div
                key="filled"
                initial={{ scale: 0 }}
                animate={{ scale: 1.2 }}
                exit={{ scale: 0 }}
              >
                <HiHeart color="#d4af37" />
              </motion.div>
            ) : (
              <motion.div
                key="outline"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <HiOutlineHeart />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <div className="card-overlay">
           <span className="cuisine-tag">{recipe.cuisineType}</span>
        </div>
      </div>

      <div className="card-info">
        <h3 className="recipe-title">{recipe.title}</h3>
        <div className="card-footer">
          <span className="calories">{recipe.calories} kcal</span>
          <Link to={`/recipe/${recipe.id}`} className="view-recipe-btn">
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default RecipeCard;