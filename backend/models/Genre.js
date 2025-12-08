import mongoose from 'mongoose';

const genreSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide genre name'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide genre description'],
    },
    image: {
      type: String,
      required: [true, 'Please provide genre image URL'],
    },
  },
  {
    timestamps: true,
  }
);

const Genre = mongoose.model('Genre', genreSchema);

export default Genre;
