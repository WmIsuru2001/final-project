import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Room must have an owner']
  },
  title: {
    type: String,
    required: [true, 'Please provide a room title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative']
  },
  facilities: [{
    type: String,
    trim: true
  }],
  address: {
    type: String,
    required: [true, 'Please provide an address'],
    trim: true
  },
  university: {
    type: String,
    required: [true, 'Please specify nearby university'],
    trim: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Please provide location coordinates'],
      validate: {
        validator: function(coords) {
          return coords.length === 2 && 
                 coords[0] >= -180 && coords[0] <= 180 &&
                 coords[1] >= -90 && coords[1] <= 90;
        },
        message: 'Invalid coordinates. Format: [longitude, latitude]'
      }
    }
  },
  images: [{
    type: String,
    trim: true
  }],
  availability: {
    type: Boolean,
    default: true
  },
  roomType: {
    type: String,
    enum: ['single', 'shared', 'studio', 'apartment'],
    default: 'single'
  },
  capacity: {
    type: Number,
    min: 1,
    default: 1
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'any'],
    default: 'any'
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  verified: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'approved'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create geospatial index for location-based queries
roomSchema.index({ location: '2dsphere' });

// Index for text search
roomSchema.index({ title: 'text', description: 'text', address: 'text' });

// Index for common queries
roomSchema.index({ university: 1, availability: 1 });
roomSchema.index({ price: 1 });
roomSchema.index({ rating: -1 });

// Virtual populate reviews
roomSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'roomId'
});

const Room = mongoose.model('Room', roomSchema);

export default Room;
