import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* --- Section 1: Hero with Animated Text --- */}
      <section className="about-hero">
        <div className="parallax-bg"></div>
        <div className="hero-overlay"></div>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1 
            initial={{ letterSpacing: "30px", opacity: 0 }}
            animate={{ letterSpacing: "10px", opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            OUR <span>STORY</span>
          </motion.h1>
          <div className="gold-separator"></div>
          <p className="hero-subtitle">Crafting the Future of Culinary Digital Experiences</p>
        </motion.div>
      </section>

      {/* --- Section 2: Information & Vision --- */}
      <section className="info-section">
        <div className="container grid-2">
          <motion.div 
            className="info-img-wrapper"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000" alt="Cooking" />
            <div className="gold-outline-frame"></div>
          </motion.div>

          <motion.div 
            className="info-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="gold-tag">The Vision</span>
            <h2>Redefining <span>Elite</span> Recipes</h2>
            <p>
              Recipe Elite is more than just a search tool; it's a curated gallery for vegetarian 
              connoisseurs. We combine high-performance frontend technology with a minimalist 
              aesthetic to make cooking feel like a luxury ritual.
            </p>
            <div className="stats-grid">
              <div className="stat-item"><h3>500+</h3><p>Recipes</p></div>
              <div className="stat-item"><h3>100%</h3><p>Pure Veg</p></div>
              <div className="stat-item"><h3>Elite</h3><p>UI Design</p></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Section 3: Premium Contact Form --- */}
      <section className="contact-section">
        <motion.div 
          className="contact-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="contact-info-header">
            <h2>LET'S <span>CONNECT</span></h2>
            <p>Have a question or a premium recipe to share? Reach out to us.</p>
          </div>

          <form className="luxury-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message..." rows="5" required></textarea>
            <motion.button 
              type="submit" 
              className="elite-submit-btn"
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </section>
    </div>
  );
};

export default About;