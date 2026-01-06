import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { Plus, Minus, Save, ArrowLeft } from 'lucide-react';
import { createRecipe, getRecipeById, updateRecipe } from '../services/recipeService';
import AuthContext from '../context/AuthContext';
import { Recipe } from '../types';

type FormData = {
  title: string;
  description: string;
  ingredients: { name: string; quantity: string }[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string;
  imageUrl: string;
};

const RecipeFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(!!id);
  const [error, setError] = useState<string | null>(null);
  
  const { 
    register, 
    handleSubmit, 
    control,
    reset,
    formState: { errors } 
  } = useForm<FormData>({
    defaultValues: {
      title: '',
      description: '',
      ingredients: [{ name: '', quantity: '' }],
      instructions: [''],
      prepTime: 0,
      cookTime: 0,
      servings: 1,
      difficulty: 'Medium',
      tags: '',
      imageUrl: ''
    }
  });
  
  const { 
    fields: ingredientFields, 
    append: appendIngredient, 
    remove: removeIngredient 
  } = useFieldArray({
    control,
    name: 'ingredients'
  });
  
  const { 
    fields: instructionFields, 
    append: appendInstruction, 
    remove: removeInstruction 
  } = useFieldArray({
    control,
    name: 'instructions'
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      if (id) {
        try {
          setFetchLoading(true);
          const recipe = await getRecipeById(id);
          
          // Check if user is the owner
          if (user && user._id !== recipe.chef._id) {
            navigate('/recipes');
            return;
          }
          
          reset({
            title: recipe.title,
            description: recipe.description,
            ingredients: recipe.ingredients,
            instructions: recipe.instructions,
            prepTime: recipe.prepTime,
            cookTime: recipe.cookTime,
            servings: recipe.servings,
            difficulty: recipe.difficulty,
            tags: recipe.tags.join(', '),
            imageUrl: recipe.imageUrl
          });
        } catch (err) {
          setError('Failed to fetch recipe');
          navigate('/recipes');
        } finally {
          setFetchLoading(false);
        }
      }
    };

    fetchRecipe();
  }, [id, reset, navigate, user]);

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setError(null);
      
      const recipeData: Partial<Recipe> = {
        ...data,
        tags: data.tags.split(',').map(tag => tag.trim()),
      };
      
      if (id) {
        await updateRecipe(id, recipeData);
      } else {
        await createRecipe(recipeData);
      }
      
      navigate(id ? `/recipes/${id}` : '/dashboard');
    } catch (err) {
      setError('Failed to save recipe');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-orange-500 hover:text-orange-600"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span>Back</span>
        </button>
        <h1 className="text-3xl font-bold text-gray-800">{id ? 'Edit Recipe' : 'Create New Recipe'}</h1>
        <div className="w-24"></div> {/* Spacer for centering */}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <div className="mb-6">
            <label htmlFor="title" className="block text-gray-700 font-medium mb-2">
              Recipe Title*
            </label>
            <input
              id="title"
              type="text"
              {...register('title', { required: 'Title is required' })}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                errors.title ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="description" className="block text-gray-700 font-medium mb-2">
              Description*
            </label>
            <textarea
              id="description"
              {...register('description', { required: 'Description is required' })}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[100px] ${
                errors.description ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="imageUrl" className="block text-gray-700 font-medium mb-2">
              Image URL
            </label>
            <input
              id="imageUrl"
              type="text"
              {...register('imageUrl')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label htmlFor="prepTime" className="block text-gray-700 font-medium mb-2">
                Prep Time (min)
              </label>
              <input
                id="prepTime"
                type="number"
                min="0"
                {...register('prepTime', { min: 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label htmlFor="cookTime" className="block text-gray-700 font-medium mb-2">
                Cook Time (min)
              </label>
              <input
                id="cookTime"
                type="number"
                min="0"
                {...register('cookTime', { min: 0 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label htmlFor="servings" className="block text-gray-700 font-medium mb-2">
                Servings
              </label>
              <input
                id="servings"
                type="number"
                min="1"
                {...register('servings', { min: 1 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label htmlFor="difficulty" className="block text-gray-700 font-medium mb-2">
                Difficulty
              </label>
              <select
                id="difficulty"
                {...register('difficulty')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="tags" className="block text-gray-700 font-medium mb-2">
              Tags (comma separated)
            </label>
            <input
              id="tags"
              type="text"
              {...register('tags')}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="Italian, Pasta, Quick"
            />
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-700 font-medium">
                Ingredients*
              </label>
              <button
                type="button"
                onClick={() => appendIngredient({ name: '', quantity: '' })}
                className="flex items-center text-orange-500 hover:text-orange-600"
              >
                <Plus className="h-4 w-4 mr-1" />
                <span>Add Ingredient</span>
              </button>
            </div>
            
            <div className="space-y-3">
              {ingredientFields.map((field, index) => (
                <div key={field.id} className="flex space-x-2">
                  <input
                    {...register(`ingredients.${index}.quantity` as const, { required: true })}
                    placeholder="Quantity (e.g., 2 cups)"
                    className={`w-1/3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                      errors.ingredients?.[index]?.quantity ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  <input
                    {...register(`ingredients.${index}.name` as const, { required: true })}
                    placeholder="Ingredient name"
                    className={`flex-grow px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                      errors.ingredients?.[index]?.name ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {ingredientFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeIngredient(index)}
                      className="bg-gray-200 text-gray-700 p-2 rounded-md hover:bg-gray-300"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {errors.ingredients && (
              <p className="text-red-500 text-sm mt-1">All ingredient fields are required</p>
            )}
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-gray-700 font-medium">
                Instructions*
              </label>
              <button
                type="button"
                onClick={() => appendInstruction('')}
                className="flex items-center text-orange-500 hover:text-orange-600"
              >
                <Plus className="h-4 w-4 mr-1" />
                <span>Add Step</span>
              </button>
            </div>
            
            <div className="space-y-3">
              {instructionFields.map((field, index) => (
                <div key={field.id} className="flex space-x-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center">
                    {index + 1}
                  </div>
                  <textarea
                    {...register(`instructions.${index}` as const, { required: true })}
                    placeholder={`Step ${index + 1}`}
                    className={`flex-grow px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[80px] ${
                      errors.instructions?.[index] ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {instructionFields.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeInstruction(index)}
                      className="bg-gray-200 text-gray-700 p-2 rounded-md hover:bg-gray-300 h-10"
                    >
                      <Minus className="h-5 w-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {errors.instructions && (
              <p className="text-red-500 text-sm mt-1">All instruction fields are required</p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 flex items-center disabled:bg-orange-300"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-5 w-5 mr-2" />
                  {id ? 'Update Recipe' : 'Create Recipe'}
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RecipeFormPage;