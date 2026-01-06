import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Search, Award, Users, Calendar, DollarSign } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent z-10"></div>
        <img 
          src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg" 
          alt="Professional chef cooking" 
          className="w-full h-[500px] object-cover"
        />
        <div className="absolute inset-0 flex items-center z-20">
          <div className="container mx-auto px-4">
            <div className="max-w-lg">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Hire Professional Chefs
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Book top-rated chefs for your private events, cooking classes, and special occasions
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link 
                  to="/register" 
                  className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 text-center"
                >
                  Join as Chef
                </Link>
                <Link 
                  to="/recipes"  // Keeping the same route but now shows chefs
                  className="bg-white text-gray-800 px-6 py-3 rounded-md hover:bg-gray-100 text-center"
                >
                  Browse Chefs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Hire Through Chef Portal?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="flex justify-center mb-4">
                <ChefHat className="h-12 w-12 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Verified Professionals</h3>
              <p className="text-gray-600">
                All chefs are vetted professionals with verified experience and credentials.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="flex justify-center mb-4">
                <Calendar className="h-12 w-12 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Flexible Booking</h3>
              <p className="text-gray-600">
                Book chefs for any occasion - dinner parties, cooking classes, or special events.
              </p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="flex justify-center mb-4">
                <DollarSign className="h-12 w-12 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Transparent Pricing</h3>
              <p className="text-gray-600">
                Clear hourly rates with no hidden fees. Pay securely through our platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Chefs Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Chefs</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: '1',
                name: 'Chef Maria',
                specialty: 'Italian Cuisine',
                image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
                recipes: 24,
                rate: '$85/hr'
              },
              {
                id: '2',
                name: 'Chef James',
                specialty: 'French Pastry',
                image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
                recipes: 18,
                rate: '$95/hr'
              },
              {
                id: '3',
                name: 'Chef Lin',
                specialty: 'Asian Fusion',
                image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
                recipes: 32,
                rate: '$75/hr'
              },
              {
                id: '4',
                name: 'Chef Antoine',
                specialty: 'Vegan Cuisine',
                image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
                recipes: 15,
                rate: '$65/hr'
              }
            ].map((chef) => (
              <div key={chef.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={chef.image} 
                  alt={chef.name} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="text-xl font-semibold mb-2">{chef.name}</h3>
                  <p className="text-gray-600 mb-3">{chef.specialty}</p>
                  <div className="flex justify-center items-center space-x-4">
                    <div className="flex items-center">
                      <Award className="h-5 w-5 text-orange-500 mr-1" />
                      <span className="text-sm text-gray-500">{chef.recipes} recipes</span>
                    </div>
                    <div className="text-orange-500 font-medium">
                      {chef.rate}
                    </div>
                  </div>
                  <Link 
                    to={`/recipes/${chef.id}`} 
                    className="mt-4 inline-block bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 text-sm"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Hire a Chef?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients who've elevated their dining experiences with our professional chefs.
          </p>
          <Link 
            to="/recipes"  // Same route but now shows chefs
            className="bg-white text-orange-500 px-8 py-3 rounded-md hover:bg-gray-100 inline-block font-semibold"
          >
            Browse Chefs Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;