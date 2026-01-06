import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChefHat, Menu, X, LogOut, User, BookOpen, Home } from 'lucide-react';
import AuthContext from '../../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logoutUser } = useContext(AuthContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logoutUser();
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-orange-500" />
            <span className="text-xl font-bold text-gray-800">Chef Portal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-orange-500">Home</Link>
            <Link to="/recipes" className="text-gray-600 hover:text-orange-500">Recipes</Link>
            
            {isAuthenticated ? (
              <>
                {user?.role === 'chef' && (
                  <Link to="/dashboard" className="text-gray-600 hover:text-orange-500">Dashboard</Link>
                )}
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-gray-600 hover:text-orange-500">
                    <span>{user?.username}</span>
                    <img 
                      src={user?.profile?.profilePicture || 'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg'} 
                      alt={user?.username} 
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-orange-500">Login</Link>
                <Link 
                  to="/register" 
                  className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-500 hover:text-orange-500">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="flex items-center space-x-2 text-gray-600 hover:text-orange-500"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home className="h-5 w-5" />
                <span>Home</span>
              </Link>
              <Link 
                to="/recipes" 
                className="flex items-center space-x-2 text-gray-600 hover:text-orange-500"
                onClick={() => setIsMenuOpen(false)}
              >
                <BookOpen className="h-5 w-5" />
                <span>Recipes</span>
              </Link>
              
              {isAuthenticated ? (
                <>
                  {user?.role === 'chef' && (
                    <Link 
                      to="/dashboard" 
                      className="flex items-center space-x-2 text-gray-600 hover:text-orange-500"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <ChefHat className="h-5 w-5" />
                      <span>Dashboard</span>
                    </Link>
                  )}
                  <Link 
                    to="/profile" 
                    className="flex items-center space-x-2 text-gray-600 hover:text-orange-500"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="h-5 w-5" />
                    <span>Profile</span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-gray-600 hover:text-orange-500"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    className="text-gray-600 hover:text-orange-500"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 inline-block"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;