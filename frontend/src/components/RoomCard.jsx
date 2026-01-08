import { Link } from 'react-router-dom';
import { FiMapPin, FiDollarSign, FiStar, FiHeart } from 'react-icons/fi';
import { useState } from 'react';

const RoomCard = ({ room, onFavoriteToggle }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = (e) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
    onFavoriteToggle?.(room._id);
  };

  const defaultImage = 'https://via.placeholder.com/400x300?text=No+Image';

  return (
    <Link to={`/rooms/${room._id}`} className="block group">
      <div className="card hover:shadow-xl transition-all duration-300">
        {/* Image */}
        <div className="relative h-48 rounded-lg overflow-hidden mb-4">
          <img
            src={room.images?.[0] || defaultImage}
            alt={room.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Favorite Button */}
          <button
            onClick={handleFavorite}
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition"
          >
            <FiHeart
              className={`text-xl ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-wrap gap-2">
            {room.featured && (
              <span className="badge bg-yellow-400 text-yellow-900">Featured</span>
            )}
            {room.verified && (
              <span className="badge bg-green-400 text-green-900">Verified</span>
            )}
            {!room.availability && (
              <span className="badge badge-danger">Not Available</span>
            )}
          </div>
        </div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
            {room.title}
          </h3>

          <div className="flex items-center text-gray-600 text-sm mb-2">
            <FiMapPin className="mr-1" />
            <span className="line-clamp-1">{room.address}</span>
          </div>

          <div className="flex items-center text-sm text-gray-600 mb-3">
            <span className="badge badge-info mr-2">{room.university}</span>
            <span className="badge badge-secondary">{room.roomType}</span>
          </div>

          {/* Facilities */}
          {room.facilities && room.facilities.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {room.facilities.slice(0, 3).map((facility, index) => (
                <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {facility}
                </span>
              ))}
              {room.facilities.length > 3 && (
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  +{room.facilities.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center text-primary-600 font-bold">
              <FiDollarSign />
              <span className="text-xl">{room.price}</span>
              <span className="text-sm text-gray-500 ml-1">/month</span>
            </div>

            <div className="flex items-center">
              <FiStar className="text-yellow-400 fill-yellow-400" />
              <span className="ml-1 font-semibold">{room.rating?.toFixed(1) || '0.0'}</span>
              <span className="text-gray-500 text-sm ml-1">
                ({room.reviewCount || 0})
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RoomCard;
