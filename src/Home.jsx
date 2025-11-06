import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import PantryChef from './recipe.jsx';
import './Home.css';

export default function RecipeenieLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const navigate = useNavigate();
  return (
    <div className="landing-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">🧞‍♂️</span>
            <span className="logo-text">Recipeenie</span>
          </div>
          
          <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#home" className="nav-link">Home</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#about" className="nav-link">About</a>
          </nav>

          <div className="header-actions">
            <button className="profile-btn">
              <span className="profile-icon">👤</span>
            </button>
            <button className="signin-btn">Sign In</button>
            <button className="menu-toggle" onClick={toggleMenu}>
              <span className="menu-bar"></span>
              <span className="menu-bar"></span>
              <span className="menu-bar"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="sparkle">✨</span>
            <span>Your Personal Recipe Genie</span>
          </div>
          
          <h1 className="hero-title">
            Turn Your Ingredients Into
            <span className="hero-highlight"> Delicious Recipes</span>
          </h1>
          
          <p className="hero-description">
            Simply tell us what you have in your kitchen, and Recipeenie will magically conjure up amazing recipes tailored just for you. No more food waste, no more "what's for dinner?" stress!
          </p>

          <button className="cta-button" onClick={() => navigate('/recipe')}>
            <span>Get Started</span>
            <span className="arrow">→</span>
          </button>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">500K+</span>
              <span className="stat-label">Recipes</span>
            </div>
            <div className="stat">
              <span className="stat-number">1M+</span>
              <span className="stat-label">Happy Cooks</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-card card-1">
            <span className="card-icon">🥗</span>
            <span className="card-text">Fresh Salads</span>
          </div>
          <div className="floating-card card-2">
            <span className="card-icon">🍝</span>
            <span className="card-text">Pasta Dishes</span>
          </div>
          <div className="floating-card card-3">
            <span className="card-icon">🍰</span>
            <span className="card-text">Desserts</span>
          </div>
          <div className="floating-card card-4">
            <span className="card-icon">🍜</span>
            <span className="card-text">Soups</span>
          </div>
          <div className="genie-lamp">🪔</div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🧞‍♂️</span>
              <span className="logo-text">Recipeenie</span>
            </div>
            <p className="footer-tagline">Your magical cooking companion</p>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#recipes">Recipes</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Legal</h3>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-heading">Connect</h3>
            <div className="social-links">
              <a href="#facebook" className="social-link">📘</a>
              <a href="#twitter" className="social-link">🐦</a>
              <a href="#instagram" className="social-link">📷</a>
              <a href="#youtube" className="social-link">📺</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Recipeenie. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
