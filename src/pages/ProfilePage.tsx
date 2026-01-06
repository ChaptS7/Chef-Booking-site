import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, ChefHat, Save } from 'lucide-react';
import AuthContext from '../context/AuthContext';

interface ProfileFormData {
  name: string;
  bio: string;
  profilePicture: string;
  specialties: string;
}

const ProfilePage: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm<ProfileFormData>({
    defaultValues: {
      name: user?.profile?.name || '',
      bio: user?.profile?.bio || '',
      profilePicture: user?.profile?.profilePicture || '',
      specialties: user?.profile?.specialties?.join(', ') || '',
    }
  });

  const onSubmit = async (data: ProfileFormData) => {
    setLoading(true);
    setSuccess(false);
    
    try {
      // Mock API call - replace with actual endpoint
      // await api.put('/api/v1/users/profile', {
      //   ...data,
      //   specialties: data.specialties.split(',').map(s => s.trim())
      // });
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSuccess(true);
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>
      
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <p>Profile updated successfully!</p>
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <div className="flex flex-col md:flex-row md:space-x-6 mb-8">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <div className="bg-gray-100 p-4 rounded-lg">
                <div className="relative w-40 h-40 mx-auto mb-4">
                  <img 
                    src={user?.profile?.profilePicture || 'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg'} 
                    alt={user?.username} 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold">{user?.profile?.name || user?.username}</h3>
                  <p className="text-gray-500">{user?.role}</p>
                </div>
              </div>
            </div>
            
            <div className="md:w-2/3">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Account Information</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-3">
                    <User className="h-5 w-5 text-gray-500 mr-2" />
                    <span className="text-gray-700">{user?.username}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-gray-500 mr-2" />
                    <span className="text-gray-700">{user?.email}</span>
                  </div>
                </div>
              </div>
              
              {user?.role === 'chef' && (
                <div>
                  <h3 className="text-lg font-semibold mb-2">Chef Statistics</h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-500 text-sm">Recipes</p>
                        <p className="text-xl font-semibold">12</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Total Views</p>
                        <p className="text-xl font-semibold">1,245</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Followers</p>
                        <p className="text-xl font-semibold">48</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Chef Since</p>
                        <p className="text-xl font-semibold">2023</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)}>
            <h3 className="text-xl font-semibold mb-4">Edit Profile</h3>
            
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                Display Name
              </label>
              <input
                id="name"
                type="text"
                {...register('name')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="profilePicture" className="block text-gray-700 font-medium mb-2">
                Profile Picture URL
              </label>
              <input
                id="profilePicture"
                type="text"
                {...register('profilePicture')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="bio" className="block text-gray-700 font-medium mb-2">
                Bio
              </label>
              <textarea
                id="bio"
                {...register('bio')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 min-h-[100px]"
                placeholder="Tell us about yourself..."
              />
            </div>
            
            {user?.role === 'chef' && (
              <div className="mb-6">
                <label htmlFor="specialties" className="block text-gray-700 font-medium mb-2">
                  Specialties (comma separated)
                </label>
                <input
                  id="specialties"
                  type="text"
                  {...register('specialties')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Italian, French, Desserts"
                />
              </div>
            )}
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 flex items-center disabled:bg-orange-300"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;