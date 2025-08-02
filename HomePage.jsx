import React, { useState, useEffect } from 'react';
import { fetchRecipes } from '../api/recipeApi';
import RecipeCard from '../Components/RecipeCard';


const HomePage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const getRecipes = async () => {
      try {
        const response = await fetchRecipes();
        setRecipes(response.data.recipes || []);
      } catch (err) {
        setError('Failed to fetch recipes. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    getRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <p className="status-message">Loading recipes...</p>;
  if (error) return <p className="status-message error">{error}</p>;

  return (
    <div className="home-page">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for a recipe..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="recipe-grid">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;