// src/pages/RecipesPage.tsx
import React, { useEffect, useState } from 'react';
import { Search, Filter, ChefHat, Star, MapPin } from 'lucide-react';
import { getChefs } from '../services/chefService';
import { Chef } from '../types/chef';

const RecipesPage: React.FC = () => {
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  useEffect(() => {
    const fetchChefs = async () => {
      try {
        const chefsData = await getChefs();
        setChefs(chefsData);
      } catch (err) {
        setError('Failed to fetch chefs');
      } finally {
        setLoading(false);
      }
    };
    fetchChefs();
  }, []);

  const filteredChefs = chefs.filter(chef => {
    const matchesSearch = chef.profile.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         chef.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty ? chef.profile.specialties.includes(selectedSpecialty) : true;
    const matchesLocation = selectedLocation ? chef.profile.location.toLowerCase().includes(selectedLocation.toLowerCase()) : true;
    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  const specialties = [...new Set(chefs.flatMap(chef => chef.profile.specialties))];
  const locations = [...new Set(chefs.map(chef => chef.profile.location))];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Find Professional Chefs</h1>
        <p className="text-gray-600">Discover and hire talented chefs in your area</p>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md mb-8">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-grow relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search chefs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="appearance-none pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
              >
                <option value="">All Specialties</option>
                {specialties.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Filter className="h-4 w-4 text-gray-400" />
              </div>
            </div>
            
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="appearance-none pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
              >
                <option value="">All Locations</option>
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Filter className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {filteredChefs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChefs.map(chef => (
            <div key={chef._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <img 
                  src={chef.profile.profilePicture} 
                  alt={chef.username} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold">{chef.profile.name}</h3>
                  <div className="flex items-center bg-orange-100 px-2 py-1 rounded">
                    <Star className="h-4 w-4 text-orange-500 mr-1" />
                    <span>{chef.profile.ratings.average.toFixed(1)}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{chef.profile.location}</span>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {chef.profile.specialties.slice(0, 3).map(specialty => (
                    <span key={specialty} className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                      {specialty}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  <div className="text-orange-600 font-medium">
                    ${chef.profile.hourlyRate}/hr
                  </div>
                  <a 
                    href={`/recipes/${chef._id}`}
                    className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 text-sm"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <ChefHat className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Chefs Found</h3>
          <p className="text-gray-600">
            No chefs match your current filters. Try adjusting your search criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default RecipesPage;