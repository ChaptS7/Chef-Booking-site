// src/services/chefService.ts
import { Chef } from '../types/chef';

const mockChefs: Chef[] = [
  {
    _id: '1',
    username: 'chef_john',
    email: 'john@example.com',
    role: 'chef',
    profile: {
      name: 'John Smith',
      bio: 'Professional chef with 10+ years experience in Italian cuisine',
      profilePicture: 'https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg',
      specialties: ['Italian', 'Mediterranean', 'Pasta'],
      experience: 12,
      hourlyRate: 75,
      services: ['Private Chef', 'Cooking Classes'],
      availability: {
        days: ['Monday', 'Wednesday', 'Friday'],
        times: ['Afternoon', 'Evening']
      },
      location: 'New York',
      ratings: {
        average: 4.8,
        count: 42
      }
    },
    recipes: [
      {
        _id: 'r1',
        title: 'Spaghetti Carbonara',
        description: 'Classic Roman pasta dish with eggs, cheese, pancetta, and pepper',
        ingredients: [
          { name: 'spaghetti', quantity: '400g' },
          { name: 'pancetta', quantity: '200g' }
        ],
        instructions: [
          'Cook pasta al dente',
          'Fry pancetta until crispy'
        ],
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        difficulty: 'Medium',
        tags: ['Italian', 'Pasta'],
        imageUrl: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg',
        chef: {
          _id: '1',
          username: 'chef_john',
          profile: {
            name: 'John Smith',
            profilePicture: 'https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg'
          }
        }
      }
    ]
  },
  // Add more mock chefs as needed
];

export const getChefs = async (): Promise<Chef[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockChefs;
};

export const getChefById = async (id: string): Promise<Chef> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const chef = mockChefs.find(c => c._id === id);
  if (!chef) throw new Error('Chef not found');
  return chef;
};