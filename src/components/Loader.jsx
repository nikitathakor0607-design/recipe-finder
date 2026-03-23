import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Loader.css';

const Loader = () => {
  return (
    <div className="loader-overlay">
      <div className="loader-container">
        {/* Animated Golden Ring */}
        <motion.div 
          className="loader-ring"
          animate={{ 
            rotate: 360,
            borderTopColor: ["#d4af37", "#f9f295", "#d4af37"],
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 1.5, 
            ease: "linear" 
          }}
        />

        {/* Center Logo/Icon Pulse */}
        <motion.div 
          className="loader-logo"
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ 
            opacity: [0.5, 1, 0.5], 
            scale: [0.8, 1.1, 0.8] 
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2, 
            ease: "easeInOut" 
          }}
        >
          <span className="loader-text">R</span>
        </motion.div>

        {/* Shimmering Text */}
        <motion.p 
          className="loading-message"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          Preparing Culinary Excellence...
        </motion.p>
      </div>
    </div>
  );
};

export default Loader;