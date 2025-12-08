import Anime from '../models/Anime.js';
import { sendNewAnimeNotification } from '../utils/email.js';

/**
 * @desc    Get all anime (public)
 * @route   GET /api/anime
 * @access  Public
 */
export const getAllAnime = async (req, res) => {
  try {
    const { genre, search, sort, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    // Filter by genre
    if (genre) {
      query.genre = genre;
    }
    
    // Search by title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const startIndex = (pageNum - 1) * limitNum;
    
    let animeQuery = Anime.find(query).skip(startIndex).limit(limitNum);
    
    // Sort
    if (sort === 'rating') {
      animeQuery = animeQuery.sort({ rating: -1 });
    } else if (sort === 'title') {
      animeQuery = animeQuery.sort({ title: 1 });
    } else if (sort === 'year') {
      animeQuery = animeQuery.sort({ releaseYear: -1 });
    } else {
      animeQuery = animeQuery.sort({ createdAt: -1 });
    }
    
    const anime = await animeQuery;
    const total = await Anime.countDocuments(query);
    
    res.status(200).json({
      success: true,
      count: anime.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: anime,
    });
  } catch (error) {
    console.error('Get anime error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

/**
 * @desc    Get single anime by ID (public)
 * @route   GET /api/anime/:id
 * @access  Public
 */
export const getAnimeById = async (req, res) => {
  try {
    const anime = await Anime.findById(req.params.id);
    
    if (!anime) {
      return res.status(404).json({
        success: false,
        message: 'Anime not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: anime,
    });
  } catch (error) {
    console.error('Get anime by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

/**
 * @desc    Create new anime (admin only)
 * @route   POST /api/admin/anime
 * @access  Private/Admin
 */
export const createAnime = async (req, res) => {
  try {
    const { title, description, image, genre, episodes, rating, releaseYear, status } = req.body;
    
    const anime = await Anime.create({
      title,
      description,
      image,
      genre,
      episodes,
      rating,
      releaseYear,
      status,
      createdBy: req.user.id,
    });
    
    // Send email notification to admin (non-blocking)
    sendNewAnimeNotification(anime, {
      name: req.user.name,
      email: req.user.email,
    }).catch(error => {
      console.error('Email notification failed:', error);
      // Don't fail the request if email fails
    });
    
    res.status(201).json({
      success: true,
      message: 'Anime created successfully',
      data: anime,
    });
  } catch (error) {
    console.error('Create anime error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

/**
 * @desc    Update anime (admin only or creator)
 * @route   PUT /api/anime/:id
 * @access  Private/Admin or Creator
 */
export const updateAnime = async (req, res) => {
  try {
    // First find the anime to check ownership
    const anime = await Anime.findById(req.params.id);
    
    if (!anime) {
      return res.status(404).json({
        success: false,
        message: 'Anime not found',
      });
    }
    
    // Check if user is the creator or an admin
    if (anime.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this anime',
      });
    }
    
    // Update the anime
    const updatedAnime = await Anime.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
        context: 'query', // Only validate fields being updated
      }
    );
    
    res.status(200).json({
      success: true,
      message: 'Anime updated successfully',
      data: updatedAnime,
    });
  } catch (error) {
    console.error('Update anime error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

/**
 * @desc    Delete anime (admin only)
 * @route   DELETE /api/admin/anime/:id
 * @access  Private/Admin
 */
export const deleteAnime = async (req, res) => {
  try {
    const anime = await Anime.findByIdAndDelete(req.params.id);
    
    if (!anime) {
      return res.status(404).json({
        success: false,
        message: 'Anime not found',
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Anime deleted successfully',
    });
  } catch (error) {
    console.error('Delete anime error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};
