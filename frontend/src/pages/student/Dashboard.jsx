import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiBookmark, FiHeart, FiUser } from 'react-icons/fi';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { roomAPI } from '../../services/api.service';
import RoomCard from '../../components/RoomCard';
import LoadingSpinner from '../../components/LoadingSpinner';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await roomAPI.getRooms({ limit: 6 });
      setFeaturedRooms(response.data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600 mt-2">Find your perfect boarding room</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Link to="/rooms" className="card hover:shadow-xl transition text-center">
            <FiHome className="text-4xl text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold">Browse Rooms</h3>
          </Link>

          <Link to="/student/bookings" className="card hover:shadow-xl transition text-center">
            <FiBookmark className="text-4xl text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold">My Bookings</h3>
          </Link>

          <Link to="/student/favorites" className="card hover:shadow-xl transition text-center">
            <FiHeart className="text-4xl text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold">Favorites</h3>
          </Link>

          <Link to="/student/profile" className="card hover:shadow-xl transition text-center">
            <FiUser className="text-4xl text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold">Profile</h3>
          </Link>
        </div>

        {/* Available Rooms */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Available Rooms</h2>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredRooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
