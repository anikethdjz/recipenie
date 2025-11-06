import React, { useState } from 'react';
import './recipe.css';

const PantryChef = () => {
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [ingredients, setIngredients] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Add styles for centering
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    maxWidth: '100vw'
  };

  // Mock recipe data - replace with backend later
  const mockRecipes = {
    exact: [
      { id: 1, name: 'Classic Tomato Pasta', ingredients: ['tomato', 'pasta', 'garlic', 'olive oil'], time: '20 min', difficulty: 'Easy' },
      { id: 2, name: 'Garlic Bread', ingredients: ['bread', 'garlic', 'butter'], time: '15 min', difficulty: 'Easy' }
    ],
    withAlternatives: [
      { id: 3, name: 'Caprese Salad', ingredients: ['tomato', 'mozzarella', 'basil'], alternatives: 'Use feta instead of mozzarella', time: '10 min', difficulty: 'Easy' },
      { id: 4, name: 'Tomato Soup', ingredients: ['tomato', 'cream', 'onion'], alternatives: 'Use milk instead of cream', time: '25 min', difficulty: 'Medium' }
    ],
    needToBuy: [
      { id: 5, name: 'Chicken Alfredo', ingredients: ['pasta', 'chicken', 'cream', 'parmesan'], missing: ['chicken', 'parmesan'], time: '30 min', difficulty: 'Medium' },
      { id: 6, name: 'Margherita Pizza', ingredients: ['dough', 'tomato', 'mozzarella', 'basil'], missing: ['dough', 'mozzarella'], time: '40 min', difficulty: 'Hard' }
    ]
  };

  const handleAddIngredient = (e) => {
    e.preventDefault();
    if (currentIngredient.trim() && !ingredients.includes(currentIngredient.trim().toLowerCase())) {
      setIngredients([...ingredients, currentIngredient.trim().toLowerCase()]);
      setCurrentIngredient('');
    }
  };

  const handleRemoveIngredient = (ingredient) => {
    setIngredients(ingredients.filter(ing => ing !== ingredient));
  };

  const handleSubmit = () => {
    if (ingredients.length > 0) {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setIngredients([]);
    setShowResults(false);
    setSelectedRecipe(null);
  };

  const RecipeModal = ({ recipe, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-header">
          <h2>{recipe.name}</h2>
          <div className="recipe-meta">
            <span className="meta-tag">⏱️ {recipe.time}</span>
            <span className="meta-tag">📊 {recipe.difficulty}</span>
          </div>
        </div>
        
        <div className="modal-body">
          <div className="recipe-section">
            <h3>🥘 Ingredients</h3>
            <ul className="ingredient-list">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className={recipe.missing?.includes(ing) ? 'missing-ingredient' : ''}>
                  {ing}
                  {recipe.missing?.includes(ing) && ' (Need to buy)'}
                </li>
              ))}
            </ul>
          </div>

          {recipe.alternatives && (
            <div className="recipe-section alternatives">
              <h3>💡 Alternatives</h3>
              <p>{recipe.alternatives}</p>
            </div>
          )}

          <div className="recipe-section">
            <h3>👨‍🍳 Instructions</h3>
            <ol className="instructions-list">
              <li>Prepare all ingredients and equipment needed for the recipe.</li>
              <li>Follow the cooking steps in the order provided.</li>
              <li>Season to taste and adjust cooking time as needed.</li>
              <li>Serve hot and enjoy your delicious meal!</li>
            </ol>
            <p className="instructions-note">
              📝 Detailed instructions will be provided by your backend API
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pantry-container">
      <div className="pantry-content">
        {!showResults ? (
          <>
            <div className="pantry-header">
              <div className="header-icon">🪄</div>
              <h1 className="pantry-title">
                What's in Your <span className="title-highlight">Pantry?</span>
              </h1>
              <p className="pantry-subtitle">
                Enter your ingredients and discover magical recipes you can make right now!
              </p>
            </div>

            <div className="input-section">
              <form onSubmit={handleAddIngredient} className="ingredient-form">
                <div className="input-wrapper">
                  <span className="input-icon">🥕</span>
                  <input
                    type="text"
                    value={currentIngredient}
                    onChange={(e) => setCurrentIngredient(e.target.value)}
                    placeholder="Enter an ingredient (e.g., tomato, pasta, chicken...)"
                    className="ingredient-input"
                  />
                  <button type="submit" className="add-btn">
                    Add
                  </button>
                </div>
              </form>

              {ingredients.length > 0 && (
                <div className="ingredients-display">
                  <div className="ingredients-header">
                    <span className="ingredients-count">
                      {ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''} added
                    </span>
                    <button onClick={() => setIngredients([])} className="clear-all-btn">
                      Clear all
                    </button>
                  </div>
                  <div className="ingredients-grid">
                    {ingredients.map((ingredient, index) => (
                      <div key={index} className="ingredient-chip">
                        <span className="chip-text">{ingredient}</span>
                        <button
                          onClick={() => handleRemoveIngredient(ingredient)}
                          className="chip-remove"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {ingredients.length > 0 && (
              <button onClick={handleSubmit} className="submit-btn">
                <span>Find Recipes</span>
                <span className="btn-arrow">→</span>
              </button>
            )}
          </>
        ) : (
          <>
            <div className="results-header">
              <button onClick={handleReset} className="back-btn">
                ← Back to Ingredients
              </button>
              <h2 className="results-title">
                Found <span className="title-highlight">{mockRecipes.exact.length + mockRecipes.withAlternatives.length + mockRecipes.needToBuy.length} Recipes</span> for You!
              </h2>
            </div>

            <div className="results-container">
              <div className="recipe-section-container">
                <div className="section-header perfect-match">
                  <span className="section-icon">✨</span>
                  <h3>Perfect Matches</h3>
                  <span className="section-badge">Use all your ingredients</span>
                </div>
                <div className="recipe-grid">
                  {mockRecipes.exact.map(recipe => (
                    <button
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className="recipe-card"
                    >
                      <div className="recipe-card-header">
                        <span className="recipe-emoji">🍝</span>
                      </div>
                      <h4 className="recipe-name">{recipe.name}</h4>
                      <div className="recipe-info">
                        <span className="info-item">⏱️ {recipe.time}</span>
                        <span className="info-item">📊 {recipe.difficulty}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="recipe-section-container">
                <div className="section-header with-alternatives">
                  <span className="section-icon">🔄</span>
                  <h3>With Alternatives</h3>
                  <span className="section-badge">Swap some ingredients</span>
                </div>
                <div className="recipe-grid">
                  {mockRecipes.withAlternatives.map(recipe => (
                    <button
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className="recipe-card"
                    >
                      <div className="recipe-card-header">
                        <span className="recipe-emoji">🥗</span>
                      </div>
                      <h4 className="recipe-name">{recipe.name}</h4>
                      <div className="recipe-info">
                        <span className="info-item">⏱️ {recipe.time}</span>
                        <span className="info-item">📊 {recipe.difficulty}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="recipe-section-container">
                <div className="section-header need-to-buy">
                  <span className="section-icon">🛒</span>
                  <h3>Need a Few More Items</h3>
                  <span className="section-badge">Shopping required</span>
                </div>
                <div className="recipe-grid">
                  {mockRecipes.needToBuy.map(recipe => (
                    <button
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className="recipe-card"
                    >
                      <div className="recipe-card-header">
                        <span className="recipe-emoji">🍕</span>
                        <span className="missing-count">+{recipe.missing.length}</span>
                      </div>
                      <h4 className="recipe-name">{recipe.name}</h4>
                      <div className="recipe-info">
                        <span className="info-item">⏱️ {recipe.time}</span>
                        <span className="info-item">📊 {recipe.difficulty}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
};

export default PantryChef;