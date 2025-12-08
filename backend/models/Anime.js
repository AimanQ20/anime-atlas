import mongoose from 'mongoose';

const animeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide anime title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide anime description'],
    },
    image: {
      type: String,
      required: [true, 'Please provide anime image URL'],
    },
    genre: {
      type: String,
      required: [true, 'Please provide anime genre'],
      enum: ['fantasy', 'thriller', 'slice-of-life', 'action', 'romance', 'comedy', 'drama'],
    },
    episodes: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    releaseYear: {
      type: Number,
    },
    status: {
      type: String,
      enum: ['ongoing', 'completed', 'upcoming'],
      default: 'completed',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Anime = mongoose.model('Anime', animeSchema);

export default Anime;
