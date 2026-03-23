// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';
import { HiSearch } from 'react-icons/hi';
import '../styles/Home.css';

const Counter = ({ from, to }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      animate(count, to, { duration: 2.5, ease: "easeOut" });
    }
  }, [count, to, inView]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const Home = () => {
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/search?query=${searchValue}`);
    }
  };

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, letterSpacing: "0px" }}
            animate={{ opacity: 1, letterSpacing: "4px" }}
          >
            EXPERIENCE CULINARY ROYALTY
          </motion.p>

          <motion.h1 className="hero-main-title">
            <span className="block">Find the Perfect</span>
            <span className="gold-text">Elite Recipe</span>
          </motion.h1>

          <motion.form 
            className="hero-search-container"
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <HiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search by ingredients or dish name..." 
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button type="submit" className="hero-search-btn">Explore</button>
          </motion.form>

          {/* આ લાઇન હવે સ્પષ્ટ દેખાશે */}
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Discover a curated collection of world-class dishes, designed for those who appreciate the finer tastes in life.
          </motion.p>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <h2 className="stat-number"><Counter from={0} to={5000} />+</h2>
            <p className="stat-label">GOURMET RECIPES</p>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <h2 className="stat-number"><Counter from={0} to={120} />+</h2>
            <p className="stat-label">WORLD CUISINES</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;