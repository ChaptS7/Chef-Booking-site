export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'chef' | 'viewer';
  profile?: {
    name?: string;
    bio?: string;
    profilePicture?: string;
    specialties?: string[];
  };
}

export interface ChefProfile {
  _id: string;
  username: string;
  profile: {
    name?: string;
    profilePicture?: string;
  };
}

export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Recipe {
  _id: string;
  title: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  imageUrl: string;
  chef: ChefProfile;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  content: string;
  recipe: string;
  author: {
    _id: string;
    username: string;
    profile: {
      profilePicture?: string;
    };
  };
  createdAt: string;
}