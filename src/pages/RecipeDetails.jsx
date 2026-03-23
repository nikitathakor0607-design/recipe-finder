import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useFetchRecipes from '../hooks/useFetchRecipes';
import '../styles/RecipeDetails.css';

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchRecipeDetails, loading } = useFetchRecipes();
  const [recipe, setRecipe] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const getDetails = async () => {
      const data = await fetchRecipeDetails(id);
      setRecipe(data);
      
      // ચેક કરો કે આ રેસીપી પહેલેથી ફેવરિટમાં છે?
      const favorites = JSON.parse(localStorage.getItem('eliteFavorites')) || [];
      const exists = favorites.some(fav => fav.id === id);
      setIsFavorite(exists);
    };
    getDetails();
    window.scrollTo(0, 0);
  }, [id, fetchRecipeDetails]);

  // ફેવરિટ એડ/રીમુવ કરવાનું લોજિક
  const handleToggleFavorite = () => {
    let favorites = JSON.parse(localStorage.getItem('eliteFavorites')) || [];
    
    if (isFavorite) {
      // રીમુવ કરો
      favorites = favorites.filter(fav => fav.id !== id);
      setIsFavorite(false);
    } else {
      // એડ કરો
      favorites.push(recipe);
      setIsFavorite(true);
    }
    
    localStorage.setItem('eliteFavorites', JSON.stringify(favorites));
  };

  if (loading) return <div className="loader-container"><div className="elite-loader"></div></div>;
  if (!recipe) return <div className="error-msg">Recipe not found!</div>;

  return (
    <motion.div 
      className="recipe-details-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="details-overlay"></div>
      
      <div className="details-content">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        
        <div className="main-info-grid">
          <motion.div 
            className="details-img-wrapper"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <img src={recipe.image} alt={recipe.title} />
            <div className="img-gold-border"></div>
          </motion.div>

          <motion.div 
            className="details-info-wrapper"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="recipe-title-elite">{recipe.title}</h1>
            
            <div className="stats-container">
              <div className="stat-item">
                <span className="stat-label">Cuisine</span>
                <span className="stat-value">{recipe.cuisineType}</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-label">Calories</span>
                <span className="stat-value">{recipe.calories} kcal</span>
              </div>
            </div>

            <div className="ingredients-section">
              <h3>Ingredients</h3>
              <ul className="ingredients-list">
                {recipe.ingredients?.map((ing, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + (index * 0.1) }}
                  >
                    <span className="bullet">✦</span> {ing}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* બટનમાં handleToggleFavorite એડ કર્યું */}
            <button 
              className={`favorite-btn-gold ${isFavorite ? 'active' : ''}`} 
              onClick={handleToggleFavorite}
            >
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default RecipeDetails;