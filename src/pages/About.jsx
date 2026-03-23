// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  return (
    <motion.div 
      className="about-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="about-hero">
        <motion.h1 
          className="about-title"
          initial={{ y: -50 }}
          animate={{ y: 0 }}
        >
          OUR <span className="gold-text">STORY</span>
        </motion.h1>
        <p className="about-subtitle">CRAFTING EXTRAORDINARY CULINARY EXPERIENCES</p>
      </div>

      <div className="about-content">
        <motion.section 
          className="about-section glass-card"
          whileHover={{ y: -10 }}
        >
          <h2 className="section-heading">The Vision</h2>
          <p>
            Recipe Elite was born from a desire to bring the world's most sophisticated flavors 
            directly to your kitchen. We believe that cooking is an art form that deserves 
            the finest inspiration.
          </p>
        </motion.section>

        <motion.section 
          className="about-section glass-card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-heading">Our Expertise</h2>
          <div className="expertise-grid">
            <div className="exp-item">
              <span className="gold-text">5000+</span>
              <p>Handpicked Recipes</p>
            </div>
            <div className="exp-item">
              <span className="gold-text">Global</span>
              <p>Cuisine Coverage</p>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default About;