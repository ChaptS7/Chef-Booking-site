// src/pages/RecipeDetailPage.tsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChefHat, Star, Clock, MapPin, Calendar, Users, MessageCircle } from 'lucide-react';
import { getChefById } from '../services/chefService';
import { Chef } from '../types/chef';

const RecipeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [chef, setChef] = useState<Chef | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchChef = async () => {
      try {
        if (id) {
          const chefData = await getChefById(id);
          setChef(chefData);
        }
      } catch (err) {
        setError('Failed to fetch chef');
      } finally {
        setLoading(false);
      }
    };

    fetchChef();
  }, [id]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBookingSuccess(true);
    } catch (err) {
      setError('Failed to submit booking');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error || !chef) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        <p>{error || 'Chef not found'}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="mb-6">
        <Link to="/recipes" className="flex items-center text-orange-500 hover:text-orange-600">
          <span>Back to Chefs</span>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Chef Header */}
        <div className="relative h-64 md:h-96">
          <img 
            src={chef.profile.profilePicture} 
            alt={chef.username} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="p-6 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                  {chef.profile.specialties[0]}
                </span>
                {chef.profile.specialties.slice(1).map(specialty => (
                  <span key={specialty} className="bg-gray-700 text-white px-3 py-1 rounded-full text-sm">
                    {specialty}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl font-bold mb-2">{chef.profile.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-1" />
                  <span>{chef.profile.ratings.average.toFixed(1)} ({chef.profile.ratings.count} reviews)</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-1" />
                  <span>{chef.profile.location}</span>
                </div>
                <div className="flex items-center">
                  <ChefHat className="h-5 w-5 mr-1" />
                  <span>{chef.profile.experience} years experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6">
          {/* Left Column */}
          <div className="md:col-span-2">
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">About</h2>
              <p className="text-gray-700">{chef.profile.bio}</p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Services Offered</h2>
              <ul className="space-y-2">
                {chef.profile.services.map(service => (
                  <li key={service} className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-orange-500 mt-2 mr-2"></span>
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Featured Recipes</h2>
              {chef.recipes.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {chef.recipes.map(recipe => (
                    <div key={recipe._id} className="border rounded-lg overflow-hidden">
                      <div className="h-40 bg-gray-200">
                        <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-3">
                        <h3 className="font-bold">{recipe.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{recipe.prepTime + recipe.cookTime} min</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">This chef hasn't shared any recipes yet.</p>
              )}
            </div>
          </div>

          {/* Right Column - Booking */}
          <div className="bg-gray-50 p-6 rounded-lg sticky top-4">
            <h2 className="text-2xl font-semibold mb-4">Book This Chef</h2>
            <p className="text-orange-600 text-xl font-medium mb-6">
              ${chef.profile.hourlyRate}/hour
            </p>
            
            {bookingSuccess ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                <p>Booking request sent successfully!</p>
                <p className="mt-1 text-sm">The chef will contact you shortly to confirm details.</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">Time</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  >
                    <option value="">Select a time</option>
                    {chef.profile.availability.times.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                
                <div className="mb-6">
                  <label className="block text-gray-700 font-medium mb-2">Number of Guests</label>
                  <input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-3 rounded-md hover:bg-orange-600 font-medium"
                >
                  Request Booking
                </button>
              </form>
            )}
            
            <div className="mt-6 border-t pt-4">
              <h3 className="font-medium mb-2">Availability</h3>
              <div className="flex flex-wrap gap-2">
                {chef.profile.availability.days.map(day => (
                  <span key={day} className="bg-white px-3 py-1 rounded-full border text-sm">
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;