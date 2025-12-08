import Favorite from '../models/Favorite.js';
import Anime from '../models/Anime.js';

/**
 * @desc    Get user's favorites
 * @route   GET /api/favorites
 * @access  Private
 */
export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id }).populate('anime');
    
    res.status(200).json({
      success: true,
      count: favorites.length,
      data: favorites,
    });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

/**
 * @desc    Add anime to favorites
 * @route   POST /api/favorites/:animeId
 * @access  Private
 */
export const addFavorite = async (req, res) => {
  try {
    const { animeId } = req.params;
    
    // Check if anime exists
    const anime = await Anime.findById(animeId);
    if (!anime) {
      return res.status(404).json({
        success: false,
        message: 'Anime not found',
      });
    }
    
    // Check if already favorited
    const existingFavorite = await Favorite.findOne({
      user: req.user.id,
      anime: animeId,
    });
    
    if (existingFavorite) {
      return res.status(400).json({
        success: false,
        message: 'Anime already in favorites',
      });
    }
    
    const favorite = await Favorite.create({
      user: req.user.id,
      anime: animeId,
    });
    
    await favorite.populate('anime');
    
    res.status(201).json({
      success: true,
      message: 'Added to favorites',
      data: favorite,
    });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};

/**
 * @desc    Remove anime from favorites
 * @route   DELETE /api/favorites/:animeId
 * @access  Private
 */
export const removeFavorite = async (req, res) => {
  try {
    const { animeId } = req.params;
    
    const favorite = await Favorite.findOneAndDelete({
      user: req.user.id,
      anime: animeId,
    });
    
    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: 'Favorite not found',
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Removed from favorites',
    });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
};
