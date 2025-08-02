import React from 'react';
import { Link } from 'react-router-dom';


const RecipeCard = ({ recipe }) => {
  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card">
      <img 
        src={recipe.image}
         alt={recipe.name}
          className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{recipe.name}</h3>
        <p className="card-cuisine">{recipe.ingredients}</p>
      </div>
    </Link>
  );
};

export default RecipeCard;