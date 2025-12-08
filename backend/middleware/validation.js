import Joi from 'joi';

// Anime validation schema (for creation)
export const animeSchema = Joi.object({
  title: Joi.string().required().min(1).max(200).trim(),
  description: Joi.string().required().min(10).max(2000).trim(),
  image: Joi.string().uri().required(),
  genre: Joi.string().valid('fantasy', 'thriller', 'slice-of-life', 'action', 'romance', 'comedy', 'drama').required(),
  episodes: Joi.number().integer().min(0).max(10000).optional().default(0),
  rating: Joi.number().min(0).max(10).optional().default(0),
  releaseYear: Joi.number().integer().min(1900).max(new Date().getFullYear() + 5).optional(),
  status: Joi.string().valid('ongoing', 'completed', 'upcoming').optional().default('completed'),
});

// Anime update validation schema (all fields optional for partial updates)
export const animeUpdateSchema = Joi.object({
  title: Joi.string().min(1).max(200).trim().optional(),
  description: Joi.string().min(10).max(2000).trim().optional(),
  image: Joi.string().uri().optional(),
  genre: Joi.string().valid('fantasy', 'thriller', 'slice-of-life', 'action', 'romance', 'comedy', 'drama').optional(),
  episodes: Joi.number().integer().min(0).max(10000).optional(),
  rating: Joi.number().min(0).max(10).optional(),
  releaseYear: Joi.number().integer().min(1900).max(new Date().getFullYear() + 5).optional(),
  status: Joi.string().valid('ongoing', 'completed', 'upcoming').optional(),
});

// Genre validation schema
export const genreSchema = Joi.object({
  name: Joi.string().required().min(1).max(100).trim(),
  description: Joi.string().required().min(10).max(1000).trim(),
  image: Joi.string().uri().allow('').optional(),
});

// Food validation schema
export const foodSchema = Joi.object({
  name: Joi.string().required().min(1).max(200).trim(),
  description: Joi.string().required().min(10).max(1000).trim(),
  image: Joi.string().uri().required(),
  animeAppearance: Joi.string().max(300).trim().allow('').optional(),
});

// Culture validation schema
export const cultureSchema = Joi.object({
  title: Joi.string().required().min(1).max(200).trim(),
  description: Joi.string().required().min(10).max(2000).trim(),
  image: Joi.string().uri().required(),
  category: Joi.string().valid('tradition', 'festival', 'custom', 'art', 'religion', 'history', 'other').required(),
});

// Validation middleware factory
export const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false, // Return all errors
      stripUnknown: true, // Remove unknown fields
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    // Replace req.body with validated and sanitized data
    req.body = value;
    next();
  };
};
