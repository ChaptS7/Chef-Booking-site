import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface User {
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

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  loginUser: (credentials: { email: string; password: string }) => Promise<void>;
  registerUser: (userData: { username: string; email: string; password: string; role?: string }) => Promise<void>;
  logoutUser: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
  loginUser: async () => {},
  registerUser: async () => {},
  logoutUser: () => {},
  clearError: () => {},
});

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      
      if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        try {
          // Mock API call - replace with actual endpoint
          // const response = await api.get('/api/v1/auth/me');
          // setUser(response.data.data.user);
          
          // For demo purposes, we'll use mock data
          const mockUser = {
            _id: '1',
            username: 'chefuser',
            email: 'chef@example.com',
            role: 'chef' as const,
            profile: {
              name: 'Chef User',
              bio: 'Professional chef with 10 years of experience',
              profilePicture: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg',
              specialties: ['Italian', 'French', 'Mediterranean']
            }
          };
          
          setUser(mockUser);
          setIsAuthenticated(true);
        } catch (err) {
          localStorage.removeItem('token');
          console.error('Authentication check failed:', err);
        }
      }
      
      setLoading(false);
    };

    checkAuth();
  }, []);

  const loginUser = async (credentials: { email: string; password: string }) => {
    try {
      setError(null);
      
      // Mock API call - replace with actual endpoint
      // const response = await api.post('/api/v1/auth/login', credentials);
      // const { token, user } = response.data.data;
      
      // For demo purposes, we'll use mock data
      const mockToken = 'mock-jwt-token';
      const mockUser = {
        _id: '1',
        username: 'chefuser',
        email: credentials.email,
        role: 'chef' as const,
        profile: {
          name: 'Chef User',
          bio: 'Professional chef with 10 years of experience',
          profilePicture: 'https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg',
          specialties: ['Italian', 'French', 'Mediterranean']
        }
      };
      
      localStorage.setItem('token', mockToken);
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`;
      
      setUser(mockUser);
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    }
  };

  const registerUser = async (userData: { username: string; email: string; password: string; role?: string }) => {
    try {
      setError(null);
      
      // Mock API call - replace with actual endpoint
      // const response = await api.post('/api/v1/auth/register', userData);
      // const { token, user } = response.data.data;
      
      // For demo purposes, we'll use mock data
      const mockToken = 'mock-jwt-token';
      const mockUser = {
        _id: '1',
        username: userData.username,
        email: userData.email,
        role: (userData.role || 'viewer') as 'chef' | 'viewer',
        profile: {
          name: '',
          bio: '',
          profilePicture: '',
          specialties: []
        }
      };
      
      localStorage.setItem('token', mockToken);
      api.defaults.headers.common['Authorization'] = `Bearer ${mockToken}`;
      
      setUser(mockUser);
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    setIsAuthenticated(false);
    navigate('/login');
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        error,
        loginUser,
        registerUser,
        logoutUser,
        clearError
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;