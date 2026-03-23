import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from 'react-icons/hi';
import '../styles/Footer.css';

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="footer-section">
      <motion.div 
        className="footer-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Section 1: Brand Info */}
        <motion.div className="footer-column brand-info" variants={itemVariants}>
          <h2 className="footer-logo">RECIPE<span>ELITE</span></h2>
          <p>
            Transform your kitchen into a five-star experience. We bring the 
            world's finest luxury recipes directly to you. A unique blend of 
            exquisite taste and premium lifestyle.
          </p>
          <div className="social-icons">
            <motion.a whileHover={{ y: -5 }} href="#!" aria-label="Facebook"><FaFacebookF /></motion.a>
            <motion.a whileHover={{ y: -5 }} href="#!" aria-label="Instagram"><FaInstagram /></motion.a>
            <motion.a whileHover={{ y: -5 }} href="#!" aria-label="Twitter"><FaTwitter /></motion.a>
            <motion.a whileHover={{ y: -5 }} href="#!" aria-label="Pinterest"><FaPinterestP /></motion.a>
          </div>
        </motion.div>

        {/* Section 2: Quick Links */}
        <motion.div className="footer-column" variants={itemVariants}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/search">Explore Recipes</Link></li>
            <li><Link to="/favorites">Saved Collection</Link></li>
            <li><Link to="/about">Our Story</Link></li>
          </ul>
        </motion.div>

        {/* Section 3: Categories */}
        <motion.div className="footer-column" variants={itemVariants}>
          <h3>Categories</h3>
          <ul>
            <li><Link to="/search?type=continental">Continental</Link></li>
            <li><Link to="/search?type=italian">Italian Luxury</Link></li>
            <li><Link to="/search?type=indian">Indian Royal</Link></li>
            <li><Link to="/search?type=dessert">Desserts & Pastries</Link></li>
          </ul>
        </motion.div>

        {/* Section 4: Contact & Newsletter */}
        <motion.div className="footer-column contact-info" variants={itemVariants}>
          <h3>Get In Touch</h3>
          <div className="contact-item">
            <HiOutlineLocationMarker className="icon" />
            <span>Ahmedabad, Gujarat, India</span>
          </div>
          <div className="contact-item">
            <HiOutlinePhone className="icon" />
            <span>+91 98765 43210</span>
          </div>
          <div className="contact-item">
            <HiOutlineMail className="icon" />
            <span>contact@recipeelite.com</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; 2026 Recipe Elite. Designed with Passion for Premium Cooking.</p>
      </div>
    </footer>
  );
};

export default Footer;