import Genre from '../models/Genre.js';
import { sendNewGenreNotification } from '../utils/email.js';

export const getAllGenres = async (req, res) => {
  try {
    const { search, sort, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    // Search by name
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    // Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    
    let genreQuery = Genre.find(query).skip(startIndex).limit(limitNum);
    
    // Sort
    if (sort === 'name') {
      genreQuery = genreQuery.sort({ name: 1 });
    } else {
      genreQuery = genreQuery.sort({ createdAt: -1 });
    }
    
    const genres = await genreQuery;
    const total = await Genre.countDocuments(query);
    
    res.json({ 
      success: true, 
      count: genres.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: genres 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getGenreById = async (req, res) => {
  try {
    const genre = await Genre.findById(req.params.id);
    if (!genre) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }
    res.json({ success: true, data: genre });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createGenre = async (req, res) => {
  try {
    const genre = await Genre.create(req.body);
    
    // Send email notification to admin (non-blocking)
    if (req.user) {
      sendNewGenreNotification(genre, {
        name: req.user.name,
        email: req.user.email,
      }).catch(error => {
        console.error('Email notification failed:', error);
      });
    }
    
    res.status(201).json({ success: true, data: genre });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateGenre = async (req, res) => {
  try {
    const genre = await Genre.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!genre) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }
    res.json({ success: true, data: genre });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteGenre = async (req, res) => {
  try {
    const genre = await Genre.findByIdAndDelete(req.params.id);
    if (!genre) {
      return res.status(404).json({ success: false, message: 'Genre not found' });
    }
    res.json({ success: true, message: 'Genre deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
