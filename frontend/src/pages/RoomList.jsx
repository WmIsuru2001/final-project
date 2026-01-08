import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import Layout from '../components/Layout';
import RoomCard from '../components/RoomCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';
import { roomAPI } from '../services/api.service';
import { toast } from 'react-toastify';

const RoomList = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    search: '',
    university: '',
    minPrice: '',
    maxPrice: '',
    roomType: '',
    gender: '',
    sortBy: 'createdAt',
    order: 'desc',
  });

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  });

  const facilities = ['WiFi', 'Parking', 'Meals', 'Laundry', 'AC', 'Heating'];
  const [selectedFacilities, setSelectedFacilities] = useState([]);

  useEffect(() => {
    fetchRooms();
  }, [pagination.page, filters.sortBy, filters.order]);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        facilities: selectedFacilities,
        page: pagination.page,
        limit: pagination.limit,
      };

      const response = await roomAPI.getRooms(params);
      setRooms(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleFacilityToggle = (facility) => {
    setSelectedFacilities((prev) =>
      prev.includes(facility)
        ? prev.filter((f) => f !== facility)
        : [...prev, facility]
    );
  };

  const handleSearch = () => {
    setPagination({ ...pagination, page: 1 });
    fetchRooms();
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      university: '',
      minPrice: '',
      maxPrice: '',
      roomType: '',
      gender: '',
      sortBy: 'createdAt',
      order: 'desc',
    });
    setSelectedFacilities([]);
    setPagination({ ...pagination, page: 1 });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Find Your Boarding Room</h1>
          
          {/* Search Bar */}
          <div className="flex gap-4">
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                name="search"
                placeholder="Search by title, address, or university..."
                className="input flex-1"
                value={filters.search}
                onChange={handleFilterChange}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button onClick={handleSearch} className="btn btn-primary">
                <FiSearch className="text-xl" />
              </button>
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-outline"
            >
              <FiFilter className="mr-2" />
              Filters
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="card mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Filters</h3>
              <button onClick={() => setShowFilters(false)}>
                <FiX className="text-xl" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">University</label>
                <input
                  type="text"
                  name="university"
                  className="input"
                  value={filters.university}
                  onChange={handleFilterChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Min Price</label>
                <input
                  type="number"
                  name="minPrice"
                  className="input"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Max Price</label>
                <input
                  type="number"
                  name="maxPrice"
                  className="input"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Room Type</label>
                <select name="roomType" className="input" value={filters.roomType} onChange={handleFilterChange}>
                  <option value="">All Types</option>
                  <option value="single">Single</option>
                  <option value="shared">Shared</option>
                  <option value="studio">Studio</option>
                  <option value="apartment">Apartment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Gender</label>
                <select name="gender" className="input" value={filters.gender} onChange={handleFilterChange}>
                  <option value="">Any</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Sort By</label>
                <select name="sortBy" className="input" value={filters.sortBy} onChange={handleFilterChange}>
                  <option value="createdAt">Newest</option>
                  <option value="price">Price</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-2">Facilities</label>
              <div className="flex flex-wrap gap-2">
                {facilities.map((facility) => (
                  <button
                    key={facility}
                    onClick={() => handleFacilityToggle(facility)}
                    className={`px-4 py-2 rounded-full border ${
                      selectedFacilities.includes(facility)
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {facility}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button onClick={handleSearch} className="btn btn-primary">
                Apply Filters
              </button>
              <button onClick={clearFilters} className="btn btn-secondary">
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <LoadingSpinner />
        ) : rooms.length > 0 ? (
          <>
            <div className="mb-4 text-gray-600">
              Found {pagination.total} room{pagination.total !== 1 ? 's' : ''}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {rooms.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>

            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.pages}
              onPageChange={(page) => setPagination({ ...pagination, page })}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No rooms found matching your criteria</p>
            <button onClick={clearFilters} className="btn btn-primary mt-4">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default RoomList;
