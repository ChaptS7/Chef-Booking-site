// src/types/chef.ts
export interface Chef {
    _id: string;
    username: string;
    email: string;
    role: 'chef' | 'viewer';
    profile: {
      name: string;
      bio: string;
      profilePicture: string;
      specialties: string[];
      experience: number;
      hourlyRate: number;
      services: string[];
      availability: {
        days: string[];
        times: string[];
      };
      location: string;
      ratings: {
        average: number;
        count: number;
      };
    };
    recipes: Recipe[];
  }
  
  export interface Recipe {
    _id: string;
    title: string;
    description: string;
    ingredients: { name: string; quantity: string }[];
    instructions: string[];
    prepTime: number;
    cookTime: number;
    servings: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    tags: string[];
    imageUrl: string;
    chef: {
      _id: string;
      username: string;
      profile: {
        name: string;
        profilePicture: string;
      };
    };
  }