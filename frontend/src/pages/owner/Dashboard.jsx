import { Link } from 'react-router-dom';
import { FiHome, FiBookmark, FiPlus, FiBarChart } from 'react-icons/fi';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';

const OwnerDashboard = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Owner Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <FiHome className="text-4xl text-primary-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">0</h3>
            <p className="text-gray-600">Total Rooms</p>
          </div>

          <div className="card text-center">
            <FiBookmark className="text-4xl text-green-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">0</h3>
            <p className="text-gray-600">Active Bookings</p>
          </div>

          <div className="card text-center">
            <FiBarChart className="text-4xl text-blue-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">$0</h3>
            <p className="text-gray-600">Monthly Revenue</p>
          </div>

          <Link to="/owner/rooms/add" className="card hover:shadow-xl transition text-center">
            <FiPlus className="text-4xl text-primary-600 mx-auto mb-2" />
            <h3 className="text-lg font-semibold">Add New Room</h3>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/owner/rooms" className="card hover:shadow-xl transition">
            <h3 className="text-lg font-semibold mb-2">My Rooms</h3>
            <p className="text-gray-600">Manage your room listings</p>
          </Link>

          <Link to="/owner/bookings" className="card hover:shadow-xl transition">
            <h3 className="text-lg font-semibold mb-2">Bookings</h3>
            <p className="text-gray-600">View and manage bookings</p>
          </Link>

          <div className="card">
            <h3 className="text-lg font-semibold mb-2">Analytics</h3>
            <p className="text-gray-600">Coming soon...</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OwnerDashboard;
