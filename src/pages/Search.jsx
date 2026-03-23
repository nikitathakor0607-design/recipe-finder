import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useFetchRecipes from '../hooks/useFetchRecipes';
import RecipeCard from '../components/RecipeCard';
import '../styles/Search.css';

const Search = () => {
  const { fetchRecipes, loading } = useFetchRecipes();
  const [recipes, setRecipes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const cuisines = ['All', 'Italian', 'Indian', 'Japanese', 'French'];

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const data = await fetchRecipes("");
    setRecipes(data);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    const results = await fetchRecipes(searchTerm);
    setRecipes(results);
  };

  const handleFilter = async (type) => {
    const query = type === 'All' ? "" : type;
    const results = await fetchRecipes(query);
    setRecipes(results);
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h2 className="search-title">ELITE <span>COLLECTION</span></h2>
        
        <form className="search-bar-container" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Search local recipes..." 
            className="luxury-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="luxury-search-btn">Search</button>
        </form>

        <div className="filter-container">
          {cuisines.map(c => (
            <button key={c} className="filter-pill" onClick={() => handleFilter(c)}>{c}</button>
          ))}
        </div>
      </div>

      <div className="recipe-grid">
        {loading ? <p>Loading Elite Recipes...</p> : 
          recipes.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)
        }
      </div>
    </div>
  );
};

export default Search;  