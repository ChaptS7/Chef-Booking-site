import React from 'react';
import { ChefHat, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <ChefHat className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold">Chef Portal</span>
            </div>
            <p className="text-gray-300 mb-4">
              A platform for chefs to share their culinary creations and connect with food enthusiasts.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-500">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-orange-500">Home</Link>
              </li>
              <li>
                <Link to="/recipes" className="text-gray-300 hover:text-orange-500">Recipes</Link>
              </li>
              <li>
                <Link to="/login" className="text-gray-300 hover:text-orange-500">Login</Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-300 hover:text-orange-500">Register</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-500">Italian</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-500">French</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-500">Asian</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-500">Desserts</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-orange-500">Vegetarian</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <p className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-orange-500" />
                <span>support@chefportal.com</span>
              </p>
              <form className="mt-4">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-3 py-2 text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 mb-2"
                />
                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Chef Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;