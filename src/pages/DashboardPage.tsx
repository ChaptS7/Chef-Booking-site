import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, ChefHat, BookOpen, Star } from 'lucide-react';
import AuthContext from '../context/AuthContext';
import RecipeCard from '../components/common/RecipeCard';
import { getRecipesByChef } from '../services/recipeService';
import { Recipe } from '../types';

const DashboardPage: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        if (user && user._id) {
          const recipesData = await getRecipesByChef(user._id);
          setRecipes(recipesData);
        }
      } catch (err) {
        setError('Failed to fetch recipes');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [user]);

  const handleCreateRecipe = () => {
    navigate('/recipes/new');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Chef Dashboard</h1>
          <p className="text-gray-600">Manage your recipes and profile</p>
        </div>
        <button
          onClick={handleCreateRecipe}
          className="mt-4 md:mt-0 bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 flex items-center"
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          Create New Recipe
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="bg-orange-100 p-3 rounded-full mr-4">
              <BookOpen className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Recipes</p>
              <h3 className="text-2xl font-bold text-gray-800">{recipes.length}</h3>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full mr-4">
              <Star className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Recipe Views</p>
              <h3 className="text-2xl font-bold text-gray-800">1,245</h3>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full mr-4">
              <ChefHat className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-gray-500 text-sm">Chef Rank</p>
              <h3 className="text-2xl font-bold text-gray-800">Rising Star</h3>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-gray-800 mb-6">My Recipes</h2>
      
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <RecipeCard 
              key={recipe._id} 
              recipe={recipe} 
              editable 
              onEdit={() => navigate(`/recipes/edit/${recipe._id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <ChefHat className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Recipes Yet</h3>
          <p className="text-gray-600 mb-6">
            You haven't created any recipes yet. Start sharing your culinary creations with the world!
          </p>
          <button
            onClick={handleCreateRecipe}
            className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600"
          >
            Create Your First Recipe
          </button>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;