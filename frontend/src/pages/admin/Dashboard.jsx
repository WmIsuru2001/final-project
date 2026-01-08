import { Link } from 'react-router-dom';
import { FiUsers, FiHome, FiBarChart } from 'react-icons/fi';
import Layout from '../../components/Layout';

const AdminDashboard = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card text-center">
            <FiUsers className="text-4xl text-primary-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">0</h3>
            <p className="text-gray-600">Total Users</p>
          </div>

          <div className="card text-center">
            <FiHome className="text-4xl text-green-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">0</h3>
            <p className="text-gray-600">Total Rooms</p>
          </div>

          <div className="card text-center">
            <FiBarChart className="text-4xl text-blue-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">0</h3>
            <p className="text-gray-600">Active Bookings</p>
          </div>

          <div className="card text-center">
            <FiUsers className="text-4xl text-purple-600 mx-auto mb-2" />
            <h3 className="text-2xl font-bold">0</h3>
            <p className="text-gray-600">Room Owners</p>
          </div>
        </div>

        {/* Management Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/users" className="card hover:shadow-xl transition">
            <h3 className="text-lg font-semibold mb-2">Manage Users</h3>
            <p className="text-gray-600">View and manage all users</p>
          </Link>

          <Link to="/admin/rooms" className="card hover:shadow-xl transition">
            <h3 className="text-lg font-semibold mb-2">Manage Rooms</h3>
            <p className="text-gray-600">View and moderate room listings</p>
          </Link>

          <div className="card">
            <h3 className="text-lg font-semibold mb-2">Reports</h3>
            <p className="text-gray-600">Coming soon...</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
