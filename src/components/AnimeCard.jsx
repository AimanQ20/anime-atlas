import { useState, useEffect } from 'react'
import { addToFavorites, removeFromFavorites, getFavorites } from '../utils/favorites'

export default function AnimeCard({ anime, name, image, alt, variant = 'default' }) {
  // Use anime object if provided, otherwise use individual props
  const animeObj = anime || { id: null, name, image, alt }
  const [isFavorite, setIsFavorite] = useState(false)

  // Check if anime is in favorites on mount and when anime changes
  useEffect(() => {
    const updateFavoriteStatus = () => {
      if (animeObj.id) {
        const favorites = getFavorites()
        setIsFavorite(favorites.some(fav => fav.id === animeObj.id))
      }
    }
    
    // Initial check
    updateFavoriteStatus()
    
    // Listen for favorites updates from other components
    window.addEventListener('favoritesUpdated', updateFavoriteStatus)
    
    return () => {
      window.removeEventListener('favoritesUpdated', updateFavoriteStatus)
    }
  }, [animeObj.id])

  const handleFavoriteClick = (e) => {
    e.stopPropagation() // Prevent card click event
    
    if (!animeObj.id) {
      console.error('Anime object must have an id to add to favorites')
      return
    }

    if (isFavorite) {
      removeFromFavorites(animeObj.id)
      setIsFavorite(false)
    } else {
      addToFavorites(animeObj)
      setIsFavorite(true)
    }
  }

  // All genre pages use the same card style with hover name
  if (variant === 'genre' || variant === 'thriller') {
    return (
      <div className="bg-white rounded-[10px] shadow-[0_4px_6px_rgba(0,0,0,0.2)] w-[300px] h-[350px] relative group cursor-pointer">
        <img 
          src={image || animeObj.image} 
          alt={alt || animeObj.alt} 
          className="w-full h-full rounded-[10px] object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.8)] text-white p-[15px] text-center font-bold text-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-b-[10px]">
          {name || animeObj.name}
        </div>
        {/* Favorite button */}
        {animeObj.id && (
          <button
            onClick={handleFavoriteClick}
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
        )}
      </div>
    )
  }
  
  // Default variant (if needed elsewhere)
  return (
    <div className="bg-white rounded-[10px] shadow-[0_4px_6px_rgba(0,0,0,0.2)] w-[300px] h-[350px] relative group cursor-pointer">
      <img 
        src={image || animeObj.image} 
        alt={alt || animeObj.alt} 
        className="w-full h-full rounded-[10px] object-cover"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.8)] text-white p-[15px] text-center font-bold text-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-b-[10px]">
        {name || animeObj.name}
      </div>
      {/* Favorite button */}
      {animeObj.id && (
        <button
          onClick={handleFavoriteClick}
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
      )}
    </div>
  )
}

