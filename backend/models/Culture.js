import mongoose from 'mongoose';

const cultureSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide culture title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide culture description'],
    },
    image: {
      type: String,
      required: [true, 'Please provide culture image URL'],
    },
    category: {
      type: String,
      enum: ['festival', 'tradition', 'custom', 'clothing', 'architecture', 'other'],
      default: 'other',
    },
  },
  {
    timestamps: true,
  }
);

const Culture = mongoose.model('Culture', cultureSchema);

export default Culture;
