import { useState } from 'react'

// Component that searches for anime using Jikan API
export default function AnimeAPI() {
  const [searchTerm, setSearchTerm] = useState('')
  const [animeData, setAnimeData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasSearched, setHasSearched] = useState(false)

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
          {animeData.map((anime) => (
            <div
              key={anime.mal_id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
            >
              <img
                src={anime.images?.jpg?.image_url || anime.images?.webp?.image_url || '/images/logo.png'}
                alt={anime.title}
                className="w-full h-64 object-cover"
                onError={(e) => {
                  e.target.src = '/images/logo.png'
                }}
              />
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
          ))}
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
