import { useState, useEffect } from 'react'
import { addToFavorites, removeFromFavorites, getFavorites } from '../utils/favorites'

// Component that searches for anime using Jikan API
export default function AnimeAPI() {
  const [searchTerm, setSearchTerm] = useState('')
  const [animeData, setAnimeData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState(new Set())

  // Update favorite IDs when favorites change
  useEffect(() => {
    const updateFavoriteIds = () => {
      const favorites = getFavorites()
      setFavoriteIds(new Set(favorites.map(fav => fav.id)))
    }
    
    // Initial load
    updateFavoriteIds()
    
    // Listen for favorites updates from other components
    window.addEventListener('favoritesUpdated', updateFavoriteIds)
    
    return () => {
      window.removeEventListener('favoritesUpdated', updateFavoriteIds)
    }
  }, [animeData]) // Re-check when anime data changes

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    setLoading(true)
    setError(null)
    setHasSearched(true)

    try {
      // Using Jikan API (free public anime API) - search endpoint
      const response = await fetch(
        `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(searchTerm)}&limit=12`
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch anime data')
      }
      
      const data = await response.json()
      setAnimeData(data.data || [])
      
      // Update favorite IDs after fetching new data
      const favorites = getFavorites()
      setFavoriteIds(new Set(favorites.map(fav => fav.id)))
      
      if (data.data && data.data.length === 0) {
        setError('No anime found. Try a different search term.')
      }
    } catch (err) {
      setError(err.message)
      console.error('API Error:', err)
      setAnimeData([])
    } finally {
      setLoading(false)
    }
  }

  const handleFavoriteClick = (anime) => {
    // Convert API anime object to our format
    const animeObj = {
      id: anime.mal_id,
      name: anime.title,
      image: anime.images?.jpg?.image_url || anime.images?.webp?.image_url || '/images/logo.png',
      alt: anime.title,
      score: anime.score,
      year: anime.year,
      synopsis: anime.synopsis,
      genres: anime.genres
    }

    if (favoriteIds.has(anime.mal_id)) {
      removeFromFavorites(anime.mal_id)
      setFavoriteIds(prev => {
        const newSet = new Set(prev)
        newSet.delete(anime.mal_id)
        return newSet
      })
    } else {
      addToFavorites(animeObj)
      setFavoriteIds(prev => new Set(prev).add(anime.mal_id))
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-white text-center mb-8">Search Anime</h2>
      
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for anime (e.g., Naruto, One Piece, Attack on Titan)..."
            className="flex-1 px-4 py-3 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-red-500 text-lg"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !searchTerm.trim()}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {/* Loading State */}
      {loading && (
        <div className="text-white text-center py-8">
          <p>Searching for anime...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="text-red-400 text-center py-8">
          <p>Error: {error}</p>
          <p className="text-sm mt-2">Please try again later.</p>
        </div>
      )}

      {/* Results */}
      {!loading && !error && hasSearched && animeData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {animeData.map((anime) => {
            const isFavorite = favoriteIds.has(anime.mal_id)
            return (
              <div
                key={anime.mal_id}
                className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow relative"
              >
                <img
                  src={anime.images?.jpg?.image_url || anime.images?.webp?.image_url || '/images/logo.png'}
                  alt={anime.title}
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.target.src = '/images/logo.png'
                  }}
                />
                {/* Favorite button */}
                <button
                  onClick={() => handleFavoriteClick(anime)}
                  className="absolute top-2 right-2 bg-white/90 hover:bg-white rounded-full p-2 transition-all z-10"
                  title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-6 w-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
                    viewBox="0 0 24 24"
                    fill={isFavorite ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </button>
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 min-h-[3rem]">
                    {anime.title}
                  </h3>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-400 text-sm">
                      Score: {anime.score ? anime.score.toFixed(1) : 'N/A'}
                    </p>
                    {anime.year && (
                      <p className="text-gray-400 text-sm">{anime.year}</p>
                    )}
                  </div>
                  <p className="text-gray-300 text-sm line-clamp-3">
                    {anime.synopsis || 'No synopsis available'}
                  </p>
                  {anime.genres && anime.genres.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {anime.genres.slice(0, 2).map((genre, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-red-500 text-white px-2 py-1 rounded"
                        >
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* No Results */}
      {!loading && !error && hasSearched && animeData.length === 0 && (
        <div className="text-white text-center py-8">
          <p>No anime found matching "{searchTerm}". Try a different search term.</p>
        </div>
      )}

      {/* Initial State */}
      {!hasSearched && !loading && (
        <div className="text-white text-center py-8">
          <p className="text-lg">Enter an anime name above to search and see live results!</p>
        </div>
      )}
    </div>
  )
}
