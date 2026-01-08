import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import { roomAPI } from '../../services/api.service';
import { toast } from 'react-toastify';

const AddRoom = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    address: '',
    university: '',
    roomType: 'single',
    capacity: 1,
    gender: 'any',
    facilities: [],
    images: [],
    longitude: '',
    latitude: '',
  });

  const facilitiesOptions = ['WiFi', 'Parking', 'Meals', 'Laundry', 'AC', 'Heating', 'Furnished'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFacilityToggle = (facility) => {
    setFormData({
      ...formData,
      facilities: formData.facilities.includes(facility)
        ? formData.facilities.filter((f) => f !== facility)
        : [...formData.facilities, facility],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const roomData = {
        ...formData,
        location: {
          type: 'Point',
          coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)],
        },
      };

      await roomAPI.createRoom(roomData);
      toast.success('Room created successfully!');
      navigate('/owner/rooms');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create room');
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Add New Room</h1>

        <form onSubmit={handleSubmit} className="card max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Title *</label>
              <input
                type="text"
                name="title"
                required
                className="input"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Description *</label>
              <textarea
                name="description"
                required
                rows="4"
                className="input"
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Price (per month) *</label>
              <input
                type="number"
                name="price"
                required
                className="input"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">University *</label>
              <input
                type="text"
                name="university"
                required
                className="input"
                value={formData.university}
                onChange={handleChange}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Address *</label>
              <input
                type="text"
                name="address"
                required
                className="input"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Longitude *</label>
              <input
                type="number"
                step="any"
                name="longitude"
                required
                className="input"
                placeholder="-73.935242"
                value={formData.longitude}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Latitude *</label>
              <input
                type="number"
                step="any"
                name="latitude"
                required
                className="input"
                placeholder="40.730610"
                value={formData.latitude}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Room Type *</label>
              <select name="roomType" className="input" value={formData.roomType} onChange={handleChange}>
                <option value="single">Single</option>
                <option value="shared">Shared</option>
                <option value="studio">Studio</option>
                <option value="apartment">Apartment</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Gender Preference</label>
              <select name="gender" className="input" value={formData.gender} onChange={handleChange}>
                <option value="any">Any</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Facilities</label>
              <div className="flex flex-wrap gap-2">
                {facilitiesOptions.map((facility) => (
                  <button
                    key={facility}
                    type="button"
                    onClick={() => handleFacilityToggle(facility)}
                    className={`px-4 py-2 rounded-full border ${
                      formData.facilities.includes(facility)
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {facility}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button type="submit" className="btn btn-primary">
              Create Room
            </button>
            <button
              type="button"
              onClick={() => navigate('/owner/rooms')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default AddRoom;
