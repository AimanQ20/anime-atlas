import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimeCard from '../components/AnimeCard'
import { getFavorites, removeFromFavorites } from '../utils/favorites'

export default function Favorites() {
  const [favorites, setFavorites] = useState([])

  // Load favorites from LocalStorage
  useEffect(() => {
    loadFavorites()
    
    // Listen for favorites updates
    const handleFavoritesUpdate = () => {
      loadFavorites()
    }
    
    // Reload favorites when window regains focus (in case favorites were changed in another tab/page)
    const handleFocus = () => {
      loadFavorites()
    }
    
    // Also reload when storage changes (for cross-tab updates)
    const handleStorageChange = () => {
      loadFavorites()
    }
    
    window.addEventListener('favoritesUpdated', handleFavoritesUpdate)
    window.addEventListener('focus', handleFocus)
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('favoritesUpdated', handleFavoritesUpdate)
      window.removeEventListener('focus', handleFocus)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const loadFavorites = () => {
    const savedFavorites = getFavorites()
    setFavorites(savedFavorites)
  }

  const handleRemoveFavorite = (id) => {
    removeFromFavorites(id)
    loadFavorites() // Reload favorites after removal
  }

  return (
    <div className="bg-maroon min-h-screen w-full">
      <Header />
      
      {/* Header Section */}
      <div className="bg-black text-white py-12 px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">My Favorites</h1>
        <p className="text-gray-300 text-lg">
          {favorites.length === 0 
            ? "You haven't added any favorites yet. Start exploring and add your favorite anime!"
            : `You have ${favorites.length} favorite${favorites.length !== 1 ? 's' : ''} saved.`
          }
        </p>
      </div>

      {/* Favorites Grid */}
      {favorites.length > 0 ? (
        <div className="flex flex-wrap gap-[30px] py-[110px] px-[110px] justify-center" style={{ backgroundColor: 'maroon', rowGap: '100px' }}>
          {favorites.map((anime) => (
            <div key={anime.id} className="group relative">
              <AnimeCard
                anime={anime}
                variant="genre"
              />
              {/* Remove button overlay */}
              <button
                onClick={() => handleRemoveFavorite(anime.id)}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors opacity-0 group-hover:opacity-100 z-20"
                title="Remove from favorites"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-4">
          <div className="max-w-md mx-auto">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-24 w-24 mx-auto text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-2">No Favorites Yet</h2>
            <p className="text-gray-300 mb-6">
              Browse through anime genres or search for anime to add them to your favorites!
            </p>
            <Link
              to="/genres"
              className="inline-block bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Explore Genres
            </Link>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

