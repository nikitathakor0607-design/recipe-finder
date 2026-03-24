import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import useFetchRecipes from '../hooks/useFetchRecipes';
import RecipeCard from '../components/RecipeCard';
import '../styles/Search.css';

const Search = () => {
  const { fetchRecipes, loading } = useFetchRecipes();
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCuisine, setActiveCuisine] = useState('All'); // Added for active state

  const cuisines = ['All', 'Italian', 'Indian', 'Japanese', 'French', 'Mexican', 'Thai'];

  // Load initial data on mount
  const loadInitialData = useCallback(async () => {
    const data = await fetchRecipes("");
    setRecipes(data);
  }, [fetchRecipes]);

  useEffect(() => {
    loadInitialData();
    window.scrollTo(0, 0);
  }, [loadInitialData]);

  // Handle manual search
  const handleSearch = async (e) => {
    e.preventDefault();
    setActiveCuisine('All'); // Reset filters on search
    const results = await fetchRecipes(searchTerm);
    setRecipes(results);
  };

  // Handle cuisine filtering
  const handleFilter = async (type) => {
    setActiveCuisine(type); // Set the active button state
    const query = type === 'All' ? "" : type;
    const results = await fetchRecipes(query);
    setRecipes(results);
  };

  return (
    <motion.div 
      className="search-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="search-header">
        <motion.h2 
          className="search-title"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          ELITE <span>COLLECTION</span>
        </motion.h2>
        
        <motion.form 
          className="search-bar-container" 
          onSubmit={handleSearch}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <input 
            type="text" 
            placeholder="Explore luxury vegetarian recipes..." 
            className="luxury-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="luxury-search-btn">Search</button>
        </motion.form>

        <motion.div 
          className="filter-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {cuisines.map((c) => (
            <motion.button 
              key={c} 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`filter-pill ${activeCuisine === c ? 'active' : ''}`} 
              onClick={() => handleFilter(c)}
            >
              {c}
            </motion.button>
          ))}
        </motion.div>
      </div>

      <div className="recipe-grid">
        {loading ? (
          <div className="elite-loader-container">
            <div className="elite-loader"></div>
            <p className="loading-text">Refining Elite Selection...</p>
          </div>
        ) : (
          recipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <RecipeCard recipe={recipe} />
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
};

export default Search;