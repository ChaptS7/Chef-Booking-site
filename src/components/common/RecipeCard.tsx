import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, ChefHat } from 'lucide-react';
import { Recipe } from '../../types';

interface RecipeCardProps {
  recipe: Recipe;
  editable?: boolean;
  onEdit?: () => void;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, editable, onEdit }) => {
  const { _id, title, description, prepTime, cookTime, servings, difficulty, imageUrl, chef } = recipe;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl || 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg'} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 bg-orange-500 text-white px-3 py-1 rounded-br-lg">
          {difficulty}
        </div>
        {editable && (
          <button 
            onClick={onEdit}
            className="absolute top-2 right-2 bg-white text-gray-800 p-2 rounded-full shadow-md hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        )}
      </div>
      
      <div className="p-4">
        <Link to={`/recipes/${_id}`}>
          <h3 className="text-xl font-semibold text-gray-800 mb-2 hover:text-orange-500">{title}</h3>
        </Link>
        <p className="text-gray-600 mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{prepTime + cookTime} min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{servings} servings</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 pt-3 border-t border-gray-100">
          <img 
            src={chef.profile.profilePicture || 'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg'} 
            alt={chef.username} 
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex items-center space-x-1 text-sm">
            <ChefHat className="h-4 w-4 text-orange-500" />
            <span className="text-gray-700">{chef.profile.name || chef.username}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;