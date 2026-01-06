import api from './api';
import { Recipe } from '../types';

// For demo purposes, we'll use mock data
const mockRecipes: Recipe[] = [
  {
    _id: '1',
    title: 'Spaghetti Carbonara',
    description: 'A classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.',
    ingredients: [
      { name: 'Spaghetti', quantity: '400g' },
      { name: 'Pancetta', quantity: '150g' },
      { name: 'Eggs', quantity: '3' },
      { name: 'Parmesan cheese', quantity: '50g' },
      { name: 'Black pepper', quantity: 'to taste' },
      { name: 'Salt', quantity: 'to taste' }
    ],
    instructions: [
      'Bring a large pot of salted water to boil and cook spaghetti according to package instructions.',
      'While pasta is cooking, heat a large skillet over medium heat and cook pancetta until crispy.',
      'In a bowl, whisk together eggs, grated cheese, and black pepper.',
      'Drain pasta, reserving a cup of pasta water.',
      'Working quickly, add hot pasta to the skillet with pancetta, remove from heat.',
      'Add egg mixture, tossing constantly to create a creamy sauce. Add pasta water as needed.',
      'Serve immediately with extra cheese and black pepper.'
    ],
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    difficulty: 'Medium',
    tags: ['Italian', 'Pasta', 'Quick'],
    imageUrl: 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg',
    chef: {
      _id: '1',
      username: 'chefuser',
      profile: {
        name: 'Chef User',
        profilePicture: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg'
      }
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '2',
    title: 'Chicken Tikka Masala',
    description: 'A flavorful Indian curry dish with marinated chicken in a creamy tomato sauce.',
    ingredients: [
      { name: 'Chicken breast', quantity: '500g' },
      { name: 'Yogurt', quantity: '1 cup' },
      { name: 'Garam masala', quantity: '2 tbsp' },
      { name: 'Tomato sauce', quantity: '400g' },
      { name: 'Heavy cream', quantity: '1 cup' },
      { name: 'Onion', quantity: '1 large' },
      { name: 'Garlic', quantity: '3 cloves' },
      { name: 'Ginger', quantity: '1 tbsp' }
    ],
    instructions: [
      'Marinate chicken in yogurt and spices for at least 1 hour.',
      'Grill or bake chicken until cooked through.',
      'In a large pan, sauté onions, garlic, and ginger until soft.',
      'Add tomato sauce and spices, simmer for 10 minutes.',
      'Add grilled chicken and cream, simmer for another 5-10 minutes.',
      'Serve with rice or naan bread.'
    ],
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: 'Medium',
    tags: ['Indian', 'Curry', 'Chicken'],
    imageUrl: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
    chef: {
      _id: '1',
      username: 'chefuser',
      profile: {
        name: 'Chef User',
        profilePicture: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg'
      }
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '3',
    title: 'Chocolate Lava Cake',
    description: 'Decadent chocolate dessert with a molten chocolate center.',
    ingredients: [
      { name: 'Dark chocolate', quantity: '200g' },
      { name: 'Butter', quantity: '100g' },
      { name: 'Eggs', quantity: '4' },
      { name: 'Sugar', quantity: '100g' },
      { name: 'Flour', quantity: '50g' }
    ],
    instructions: [
      'Preheat oven to 200°C (400°F).',
      'Melt chocolate and butter together.',
      'Whisk eggs and sugar until light and fluffy.',
      'Fold in chocolate mixture and flour.',
      'Pour into greased ramekins.',
      'Bake for 10-12 minutes until edges are set but center is soft.',
      'Serve immediately with ice cream.'
    ],
    prepTime: 15,
    cookTime: 12,
    servings: 4,
    difficulty: 'Easy',
    tags: ['Dessert', 'Chocolate', 'Baking'],
    imageUrl: 'https://images.pexels.com/photos/132694/pexels-photo-132694.jpeg',
    chef: {
      _id: '1',
      username: 'chefuser',
      profile: {
        name: 'Chef User',
        profilePicture: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg'
      }
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const getRecipes = async (): Promise<Recipe[]> => {
  try {
    // Mock API call - replace with actual endpoint
    // const response = await api.get('/recipes');
    // return response.data.data.recipes;
    
    return mockRecipes;
  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
};

export const getRecipeById = async (id: string): Promise<Recipe> => {
  try {
    // Mock API call - replace with actual endpoint
    // const response = await api.get(`/recipes/${id}`);
    // return response.data.data.recipe;
    
    const recipe = mockRecipes.find(r => r._id === id);
    if (!recipe) {
      throw new Error('Recipe not found');
    }
    return recipe;
  } catch (error) {
    console.error(`Error fetching recipe with id ${id}:`, error);
    throw error;
  }
};

export const getRecipesByChef = async (chefId: string): Promise<Recipe[]> => {
  try {
    // Mock API call - replace with actual endpoint
    // const response = await api.get(`/chefs/${chefId}/recipes`);
    // return response.data.data.recipes;
    
    return mockRecipes.filter(recipe => recipe.chef._id === chefId);
  } catch (error) {
    console.error(`Error fetching recipes for chef ${chefId}:`, error);
    throw error;
  }
};

export const createRecipe = async (recipeData: Partial<Recipe>): Promise<Recipe> => {
  try {
    // Mock API call - replace with actual endpoint
    // const response = await api.post('/recipes', recipeData);
    // return response.data.data.recipe;
    
    const newRecipe: Recipe = {
      _id: String(mockRecipes.length + 1),
      ...recipeData,
      chef: {
        _id: '1',
        username: 'chefuser',
        profile: {
          name: 'Chef User',
          profilePicture: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg'
        }
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    } as Recipe;
    
    mockRecipes.push(newRecipe);
    return newRecipe;
  } catch (error) {
    console.error('Error creating recipe:', error);
    throw error;
  }
};

export const updateRecipe = async (id: string, recipeData: Partial<Recipe>): Promise<Recipe> => {
  try {
    // Mock API call - replace with actual endpoint
    // const response = await api.put(`/recipes/${id}`, recipeData);
    // return response.data.data.recipe;
    
    const index = mockRecipes.findIndex(r => r._id === id);
    if (index === -1) {
      throw new Error('Recipe not found');
    }
    
    const updatedRecipe = {
      ...mockRecipes[index],
      ...recipeData,
      updatedAt: new Date().toISOString()
    };
    
    mockRecipes[index] = updatedRecipe;
    return updatedRecipe;
  } catch (error) {
    console.error(`Error updating recipe with id ${id}:`, error);
    throw error;
  }
};

export const deleteRecipe = async (id: string): Promise<void> => {
  try {
    // Mock API call - replace with actual endpoint
    // await api.delete(`/recipes/${id}`);
    
    const index = mockRecipes.findIndex(r => r._id === id);
    if (index === -1) {
      throw new Error('Recipe not found');
    }
    
    mockRecipes.splice(index, 1);
  } catch (error) {
    console.error(`Error deleting recipe with id ${id}:`, error);
    throw error;
  }
};