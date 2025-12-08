import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import User from '../models/User.js';
import Anime from '../models/Anime.js';

/**
 * Anime API Tests
 * 
 * This test suite covers:
 * - POST /api/anime/add - Creating new anime entries
 * - PATCH /api/anime/:id - Updating existing anime entries
 * 
 * Authentication: All protected routes require JWT token in Authorization header
 * Ownership: Only the creator of an anime can update it (or admins)
 */

// Test database connection string
const MONGODB_URI = process.env.MONGODB_TEST_URI || 'mongodb://localhost:27017/anime-atlas-test';

// Test data
let testUser1Token;
let testUser2Token;
let testUser1Id;
let testUser2Id;
let testAnimeId;

/**
 * Setup - Runs before all tests
 * Connects to test database and drops old indexes
 */
beforeAll(async () => {
  // Connect to test database
  await mongoose.connect(MONGODB_URI);
  console.log('📊 Connected to test database');
  
  // Drop all indexes to avoid conflicts with old schema
  try {
    await User.collection.dropIndexes();
    await Anime.collection.dropIndexes();
    console.log('🗑️  Dropped old indexes');
  } catch (error) {
    // Ignore error if collections don't exist yet
    console.log('ℹ️  No indexes to drop');
  }
  
  // Recreate indexes based on current schema
  await User.createIndexes();
  await Anime.createIndexes();
  console.log('✅ Created fresh indexes');
});

/**
 * Cleanup - Runs after each test
 * Clears all test data to ensure test isolation
 */
afterEach(async () => {
  // Clean up database after each test
  await User.deleteMany({});
  await Anime.deleteMany({});
  console.log('🧹 Database cleaned');
});

/**
 * Teardown - Runs after all tests
 * Disconnects from database and cleans up
 */
afterAll(async () => {
  // Disconnect from test database
  await mongoose.connection.close();
  console.log('💤 Disconnected from test database');
});

/**
 * Helper function to create a test user and get their JWT token
 * @param {Object} userData - User data (name, email, password)
 * @returns {Object} - { user, token }
 */
const createUserAndGetToken = async (userData) => {
  // Register the user
  const registerResponse = await request(app)
    .post('/api/auth/register')
    .send(userData);

  expect(registerResponse.status).toBe(201);
  expect(registerResponse.body.data.token).toBeDefined();

  return {
    user: registerResponse.body.data.user,
    token: registerResponse.body.data.token,
  };
};

/**
 * Test Suite: POST /api/anime/add
 * Tests for creating new anime entries
 */
describe('POST /api/anime/add', () => {
  
  beforeEach(async () => {
    // Create test users before each test
    const user1 = await createUserAndGetToken({
      name: 'Test User 1',
      email: 'testuser1@example.com',
      password: 'Password123!',
    });
    
    testUser1Token = user1.token;
    testUser1Id = user1.user.id;
  });

  /**
   * Test 1: Successfully create anime with valid data
   * Expected: 201 status, anime object returned with all fields
   */
  test('should create a new anime successfully with valid data', async () => {
    const newAnime = {
      title: 'Attack on Titan',
      description: 'Humanity fights against giant humanoid creatures called Titans',
      image: 'https://example.com/aot.jpg',
      genre: 'action',
      episodes: 75,
      rating: 9.0,
      releaseYear: 2013,
      status: 'completed',
    };

    const response = await request(app)
      .post('/api/anime/add')
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(newAnime);

    // Assertions
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Anime created successfully');
    expect(response.body.data).toHaveProperty('_id');
    expect(response.body.data.title).toBe(newAnime.title);
    expect(response.body.data.description).toBe(newAnime.description);
    expect(response.body.data.genre).toBe(newAnime.genre);
    expect(response.body.data.createdBy.toString()).toBe(testUser1Id);

    // Verify anime was saved in database
    const savedAnime = await Anime.findById(response.body.data._id);
    expect(savedAnime).toBeTruthy();
    expect(savedAnime.title).toBe(newAnime.title);
  });

  /**
   * Test 2: Fail to create anime with missing required fields
   * Expected: 400 status, validation error message
   */
  test('should return 400 error when required fields are missing', async () => {
    const incompleteAnime = {
      title: 'Incomplete Anime',
      // Missing description, image, genre (required fields)
    };

    const response = await request(app)
      .post('/api/anime/add')
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(incompleteAnime);

    // Assertions
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBeDefined();
  });

  /**
   * Test 3: Fail to create anime with invalid genre
   * Expected: 400 status, validation error for enum field
   */
  test('should return 400 error when genre is invalid', async () => {
    const invalidGenreAnime = {
      title: 'Invalid Genre Anime',
      description: 'This anime has an invalid genre',
      image: 'https://example.com/invalid.jpg',
      genre: 'invalid-genre', // Not in enum: fantasy, thriller, slice-of-life, action, romance, comedy, drama
      episodes: 12,
      rating: 8.0,
      releaseYear: 2023,
      status: 'ongoing',
    };

    const response = await request(app)
      .post('/api/anime/add')
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(invalidGenreAnime);

    // Assertions
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  /**
   * Test 4: Fail to create anime without authentication
   * Expected: 401 status, unauthorized error
   */
  test('should return 401 error when no authentication token is provided', async () => {
    const newAnime = {
      title: 'Unauthorized Anime',
      description: 'This should fail without auth',
      image: 'https://example.com/unauthorized.jpg',
      genre: 'action',
      episodes: 12,
      rating: 7.5,
      releaseYear: 2023,
      status: 'ongoing',
    };

    const response = await request(app)
      .post('/api/anime/add')
      // No Authorization header
      .send(newAnime);

    // Assertions
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/not authorized|token/i);
  });

  /**
   * Test 5: Fail to create anime with invalid JWT token
   * Expected: 401 status, invalid token error
   */
  test('should return 401 error when invalid token is provided', async () => {
    const newAnime = {
      title: 'Invalid Token Anime',
      description: 'This should fail with invalid token',
      image: 'https://example.com/invalid-token.jpg',
      genre: 'comedy',
      episodes: 24,
      rating: 8.5,
      releaseYear: 2022,
      status: 'completed',
    };

    const response = await request(app)
      .post('/api/anime/add')
      .set('Authorization', 'Bearer invalid.token.here')
      .send(newAnime);

    // Assertions
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  /**
   * Test 6: Successfully create anime with minimum required fields
   * Expected: 201 status, default values applied for optional fields
   */
  test('should create anime with only required fields and apply defaults', async () => {
    const minimalAnime = {
      title: 'Minimal Anime',
      description: 'Only required fields provided',
      image: 'https://example.com/minimal.jpg',
      genre: 'fantasy',
    };

    const response = await request(app)
      .post('/api/anime/add')
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(minimalAnime);

    // Assertions
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.episodes).toBe(0); // Default value
    expect(response.body.data.rating).toBe(0); // Default value
    expect(response.body.data.status).toBe('completed'); // Default value
  });
});

/**
 * Test Suite: PATCH /api/anime/:id
 * Tests for updating existing anime entries
 */
describe('PATCH /api/anime/:id', () => {
  
  beforeEach(async () => {
    // Create two test users
    const user1 = await createUserAndGetToken({
      name: 'Creator User',
      email: 'creator@example.com',
      password: 'Password123!',
    });
    
    const user2 = await createUserAndGetToken({
      name: 'Other User',
      email: 'other@example.com',
      password: 'Password123!',
    });
    
    testUser1Token = user1.token;
    testUser1Id = user1.user.id;
    testUser2Token = user2.token;
    testUser2Id = user2.user.id;

    // Create a test anime by user 1
    const anime = await Anime.create({
      title: 'Original Anime',
      description: 'Original description',
      image: 'https://example.com/original.jpg',
      genre: 'action',
      episodes: 12,
      rating: 8.0,
      releaseYear: 2023,
      status: 'ongoing',
      createdBy: testUser1Id,
    });

    testAnimeId = anime._id.toString();
  });

  /**
   * Test 1: Creator successfully updates their own anime
   * Expected: 200 status, updated anime data returned
   */
  test('should allow creator to update their own anime', async () => {
    const updates = {
      title: 'Updated Anime Title',
      description: 'Updated description with more details',
      rating: 9.5,
      status: 'completed',
      episodes: 24,
    };

    const response = await request(app)
      .patch(`/api/anime/${testAnimeId}`)
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(updates);

    // Assertions
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Anime updated successfully');
    expect(response.body.data.title).toBe(updates.title);
    expect(response.body.data.description).toBe(updates.description);
    expect(response.body.data.rating).toBe(updates.rating);
    expect(response.body.data.status).toBe(updates.status);

    // Verify update in database
    const updatedAnime = await Anime.findById(testAnimeId);
    expect(updatedAnime.title).toBe(updates.title);
    expect(updatedAnime.rating).toBe(updates.rating);
  });

  /**
   * Test 2: Non-creator cannot update another user's anime
   * Expected: 403 status, forbidden error
   */
  test('should return 403 error when non-creator tries to update anime', async () => {
    const updates = {
      title: 'Unauthorized Update',
      description: 'This should fail',
      rating: 10.0,
    };

    const response = await request(app)
      .patch(`/api/anime/${testAnimeId}`)
      .set('Authorization', `Bearer ${testUser2Token}`) // Different user
      .send(updates);

    // Assertions
    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/not authorized/i);

    // Verify anime was NOT updated in database
    const unchangedAnime = await Anime.findById(testAnimeId);
    expect(unchangedAnime.title).toBe('Original Anime'); // Original title unchanged
  });

  /**
   * Test 3: Update fails with invalid anime ID
   * Expected: 404 status, anime not found error
   */
  test('should return 404 error when anime ID does not exist', async () => {
    const nonExistentId = new mongoose.Types.ObjectId();
    const updates = {
      title: 'Update Non-existent',
      description: 'This should fail',
    };

    const response = await request(app)
      .patch(`/api/anime/${nonExistentId}`)
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(updates);

    // Assertions
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/not found/i);
  });

  /**
   * Test 4: Update fails with malformed anime ID
   * Expected: 500 status (or 400), invalid ID error
   */
  test('should return error when anime ID is malformed', async () => {
    const malformedId = 'invalid-id-format';
    const updates = {
      title: 'Update with Bad ID',
      description: 'This should fail',
    };

    const response = await request(app)
      .patch(`/api/anime/${malformedId}`)
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(updates);

    // Assertions
    expect(response.status).toBeGreaterThanOrEqual(400);
    expect(response.body.success).toBe(false);
  });

  /**
   * Test 5: Update fails without authentication
   * Expected: 401 status, unauthorized error
   */
  test('should return 401 error when updating without authentication', async () => {
    const updates = {
      title: 'Unauthorized Update',
      description: 'No token provided',
    };

    const response = await request(app)
      .patch(`/api/anime/${testAnimeId}`)
      // No Authorization header
      .send(updates);

    // Assertions
    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  /**
   * Test 6: Update fails with invalid field values
   * Expected: 400 status, validation error
   */
  test('should return 400 error when update contains invalid field values', async () => {
    const invalidUpdates = {
      rating: 15, // Rating should be 0-10
      genre: 'action', // Must provide all required fields for validation
      title: 'Test',
      description: 'Test desc',
      image: 'https://example.com/test.jpg',
    };

    const response = await request(app)
      .patch(`/api/anime/${testAnimeId}`)
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(invalidUpdates);

    // Assertions
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  /**
   * Test 7: Partial update with valid fields
   * Expected: 200 status, only specified fields updated
   */
  test('should allow partial update of anime fields', async () => {
    const partialUpdate = {
      rating: 9.0,
      // Only updating rating, other fields remain unchanged
      title: 'Original Anime',
      description: 'Original description',
      image: 'https://example.com/original.jpg',
      genre: 'action',
    };

    const response = await request(app)
      .patch(`/api/anime/${testAnimeId}`)
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(partialUpdate);

    // Assertions
    expect(response.status).toBe(200);
    expect(response.body.data.rating).toBe(9.0);
    expect(response.body.data.title).toBe('Original Anime'); // Unchanged
    expect(response.body.data.episodes).toBe(12); // Unchanged
  });
});

/**
 * Additional Test Suite: Edge Cases and Integration
 */
describe('Anime API Edge Cases', () => {
  
  beforeEach(async () => {
    const user1 = await createUserAndGetToken({
      name: 'Test User',
      email: 'test@example.com',
      password: 'Password123!',
    });
    
    testUser1Token = user1.token;
    testUser1Id = user1.user.id;
  });

  /**
   * Test: Create and immediately update anime in sequence
   */
  test('should create and update anime in sequence', async () => {
    // Create anime
    const newAnime = {
      title: 'Sequential Test Anime',
      description: 'Testing create then update',
      image: 'https://example.com/sequential.jpg',
      genre: 'comedy',
      episodes: 12,
      rating: 7.0,
      releaseYear: 2024,
      status: 'ongoing',
    };

    const createResponse = await request(app)
      .post('/api/anime/add')
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(newAnime);

    expect(createResponse.status).toBe(201);
    const createdAnimeId = createResponse.body.data._id;

    // Update the created anime
    const updates = {
      title: 'Sequential Test Anime',
      description: 'Updated after creation',
      image: 'https://example.com/sequential.jpg',
      genre: 'comedy',
      rating: 8.5,
      status: 'completed',
    };

    const updateResponse = await request(app)
      .patch(`/api/anime/${createdAnimeId}`)
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(updates);

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.data.rating).toBe(8.5);
    expect(updateResponse.body.data.status).toBe('completed');
  });

  /**
   * Test: Verify createdBy field is automatically set
   */
  test('should automatically set createdBy field to authenticated user', async () => {
    const newAnime = {
      title: 'Auto CreatedBy Test',
      description: 'Testing automatic createdBy assignment',
      image: 'https://example.com/auto-created.jpg',
      genre: 'thriller',
      episodes: 10,
      rating: 8.0,
      releaseYear: 2024,
      status: 'ongoing',
    };

    const response = await request(app)
      .post('/api/anime/add')
      .set('Authorization', `Bearer ${testUser1Token}`)
      .send(newAnime);

    expect(response.status).toBe(201);
    expect(response.body.data.createdBy.toString()).toBe(testUser1Id);
    
    // Verify in database
    const savedAnime = await Anime.findById(response.body.data._id);
    expect(savedAnime.createdBy.toString()).toBe(testUser1Id);
  });
});
