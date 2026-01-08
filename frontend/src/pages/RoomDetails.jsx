import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiMapPin, FiDollarSign, FiStar, FiUser, FiPhone, FiMail, FiHeart, FiArrowLeft } from 'react-icons/fi';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import { roomAPI, bookingAPI, reviewAPI } from '../services/api.service';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isStudent } = useAuth();
  
  const [room, setRoom] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    checkInDate: '',
    duration: 1,
    message: '',
  });

  const GOOGLE_MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    fetchRoomDetails();
    fetchReviews();
  }, [id]);

  const fetchRoomDetails = async () => {
    try {
      const response = await roomAPI.getRoomById(id);
      setRoom(response.data.data);
    } catch (error) {
      toast.error('Failed to load room details');
      navigate('/rooms');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewAPI.getRoomReviews(id);
      setReviews(response.data.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!user) {
      toast.info('Please login to book a room');
      navigate('/login');
      return;
    }

    try {
      await bookingAPI.createBooking({
        roomId: id,
        ...bookingData,
      });
      toast.success('Booking request sent successfully!');
      setShowBookingModal(false);
      navigate('/student/bookings');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create booking');
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!room) return null;

  const mapCenter = {
    lat: room.location.coordinates[1],
    lng: room.location.coordinates[0],
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <FiArrowLeft className="mr-2" />
          Back to results
        </button>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="h-96 rounded-lg overflow-hidden">
            <img
              src={room.images?.[0] || 'https://via.placeholder.com/800x600'}
              alt={room.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {room.images?.slice(1, 5).map((img, index) => (
              <div key={index} className="h-44 rounded-lg overflow-hidden">
                <img src={img} alt={`Room ${index + 2}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title and Badges */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold">{room.title}</h1>
                {isStudent && (
                  <button className="p-3 rounded-full hover:bg-gray-100">
                    <FiHeart className="text-2xl" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge badge-info">{room.university}</span>
                <span className="badge badge-secondary">{room.roomType}</span>
                {room.featured && <span className="badge bg-yellow-400 text-yellow-900">Featured</span>}
                {room.verified && <span className="badge badge-success">Verified</span>}
              </div>

              <div className="flex items-center text-gray-600 mb-4">
                <FiMapPin className="mr-2" />
                <span>{room.address}</span>
              </div>

              <div className="flex items-center">
                <div className="flex items-center mr-6">
                  <FiStar className="text-yellow-400 fill-yellow-400 mr-1" />
                  <span className="font-semibold">{room.rating?.toFixed(1) || '0.0'}</span>
                  <span className="text-gray-500 ml-1">({room.reviewCount} reviews)</span>
                </div>
                <div className="text-2xl font-bold text-primary-600">
                  ${room.price}
                  <span className="text-base text-gray-500 ml-1">/month</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold mb-3">Description</h2>
              <p className="text-gray-700">{room.description}</p>
            </div>

            {/* Facilities */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold mb-3">Facilities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {room.facilities?.map((facility, index) => (
                  <div key={index} className="flex items-center">
                    <span className="w-2 h-2 bg-primary-600 rounded-full mr-2"></span>
                    <span>{facility}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold mb-3">Location</h2>
              {GOOGLE_MAPS_KEY ? (
                <LoadScript googleMapsApiKey={GOOGLE_MAPS_KEY}>
                  <GoogleMap
                    mapContainerStyle={{ width: '100%', height: '400px' }}
                    center={mapCenter}
                    zoom={15}
                  >
                    <Marker position={mapCenter} />
                  </GoogleMap>
                </LoadScript>
              ) : (
                <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Map preview (Add Google Maps API Key)</p>
                </div>
              )}
            </div>

            {/* Reviews */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Reviews</h2>
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review._id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center mb-2">
                        <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                        <div>
                          <p className="font-medium">{review.studentId?.name}</p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <FiStar
                                key={i}
                                className={`text-sm ${
                                  i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No reviews yet</p>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Owner Info */}
            <div className="card mb-6 sticky top-20">
              <h3 className="text-lg font-semibold mb-4">Contact Owner</h3>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  {room.ownerId?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium">{room.ownerId?.name}</p>
                  <p className="text-sm text-gray-500">Room Owner</p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex items-center text-gray-600">
                  <FiMail className="mr-2" />
                  <span className="text-sm">{room.ownerId?.email}</span>
                </div>
                {room.ownerId?.phone && (
                  <div className="flex items-center text-gray-600">
                    <FiPhone className="mr-2" />
                    <span className="text-sm">{room.ownerId.phone}</span>
                  </div>
                )}
              </div>

              {isStudent && room.availability && (
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="w-full btn btn-primary py-3"
                >
                  Book Now
                </button>
              )}

              {!room.availability && (
                <div className="text-center py-3 bg-red-50 text-red-600 rounded-lg font-medium">
                  Not Available
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <Modal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          title="Book Room"
        >
          <form onSubmit={handleBooking}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Check-in Date</label>
                <input
                  type="date"
                  className="input"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={bookingData.checkInDate}
                  onChange={(e) => setBookingData({ ...bookingData, checkInDate: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Duration (months)</label>
                <select
                  className="input"
                  value={bookingData.duration}
                  onChange={(e) => setBookingData({ ...bookingData, duration: e.target.value })}
                >
                  {[1, 2, 3, 4, 5, 6, 9, 12].map((month) => (
                    <option key={month} value={month}>
                      {month} {month === 1 ? 'month' : 'months'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Message (Optional)</label>
                <textarea
                  className="input"
                  rows="3"
                  value={bookingData.message}
                  onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
                ></textarea>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span>Price per month:</span>
                  <span className="font-semibold">${room.price}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Duration:</span>
                  <span className="font-semibold">{bookingData.duration} months</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span className="text-primary-600">${room.price * bookingData.duration}</span>
                </div>
              </div>

              <button type="submit" className="w-full btn btn-primary py-3">
                Confirm Booking
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </Layout>
  );
};

export default RoomDetails;
