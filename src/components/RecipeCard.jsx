// src/components/RecipeCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHeart, HiOutlineHeart } from 'react-icons/hi';
import { useRecipeContext } from '../context/RecipeContext'; // Use the hook
import '../styles/RecipeCard.css';

const RecipeCard = ({ recipe }) => {
  const { toggleFavorite, isFavorite } = useRecipeContext(); // Corrected
  const favorite = isFavorite(recipe.id);

  return (
    <motion.div className="recipe-card" whileHover={{ y: -10 }}>
      <div className="card-img-container">
        <img src={recipe.image} alt={recipe.title} />
        <button 
          className={`fav-badge ${favorite ? 'active' : ''}`} 
          onClick={(e) => {
            e.preventDefault(); 
            toggleFavorite(recipe);
          }}
        >
          {favorite ? <HiHeart /> : <HiOutlineHeart />}
        </button>
      </div>
      <div className="card-info">
        <h3>{recipe.title}</h3>
        <Link to={`/recipe/${recipe.id}`} className="view-recipe-btn">
          View Recipe
        </Link>
      </div>
    </motion.div>
  );
};

export default RecipeCard;