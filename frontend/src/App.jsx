import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RoomList from './pages/RoomList';
import RoomDetails from './pages/RoomDetails';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import StudentBookings from './pages/student/Bookings';
import StudentFavorites from './pages/student/Favorites';
import StudentProfile from './pages/student/Profile';

// Owner Pages
import OwnerDashboard from './pages/owner/Dashboard';
import OwnerRooms from './pages/owner/Rooms';
import AddRoom from './pages/owner/AddRoom';
import EditRoom from './pages/owner/EditRoom';
import OwnerBookings from './pages/owner/Bookings';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminRooms from './pages/admin/Rooms';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={user ? <Navigate to={`/${user.role}`} /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to={`/${user.role}`} /> : <Register />} />
      <Route path="/rooms" element={<RoomList />} />
      <Route path="/rooms/:id" element={<RoomDetails />} />

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute roles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/bookings"
        element={
          <ProtectedRoute roles={['student']}>
            <StudentBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/favorites"
        element={
          <ProtectedRoute roles={['student']}>
            <StudentFavorites />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/profile"
        element={
          <ProtectedRoute roles={['student']}>
            <StudentProfile />
          </ProtectedRoute>
        }
      />

      {/* Owner Routes */}
      <Route
        path="/owner"
        element={
          <ProtectedRoute roles={['owner']}>
            <OwnerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/rooms"
        element={
          <ProtectedRoute roles={['owner']}>
            <OwnerRooms />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/rooms/add"
        element={
          <ProtectedRoute roles={['owner']}>
            <AddRoom />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/rooms/edit/:id"
        element={
          <ProtectedRoute roles={['owner']}>
            <EditRoom />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/bookings"
        element={
          <ProtectedRoute roles={['owner']}>
            <OwnerBookings />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute roles={['admin']}>
            <AdminUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/rooms"
        element={
          <ProtectedRoute roles={['admin']}>
            <AdminRooms />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
