import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimeCard from '../components/AnimeCard'
import SearchBar from '../components/SearchBar'
import animeData from '../data/animeData.json'
import genrePagesData from '../data/genrePagesData.json'

export default function Thriller() {
  const [allAnime] = useState(animeData.thriller)
  const [filteredAnime, setFilteredAnime] = useState(animeData.thriller)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const genreData = genrePagesData.thriller

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % genreData.backgroundImages.length)
    }, 2142) // 15s / 7 images ≈ 2.14s per image

    return () => clearInterval(interval)
  }, [genreData.backgroundImages.length])

  const handleSearch = (searchTerm) => {
    const filtered = allAnime.filter(anime =>
      anime.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredAnime(filtered)
  }

  const currentBgImage = genreData.backgroundImages[currentBgIndex]

  return (
    <div className="bg-maroon min-h-screen w-full">
      <Header />
      
      {/* Header with animated background */}
      <header 
        className="bg-black transition-all duration-1000 text-black py-20 px-20 font-black tracking-[10px] text-center text-5xl font-nightside"
        style={{ 
          backgroundImage: `url(${currentBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          textShadow: '0 0 5px red, 0 0 7px red, 0 0 17px red, 0 0 37px red, 0 0 77px red',
          marginBottom: '10px'
        }}
      >
        {genreData.title}
      </header>


      {/* Search */}
      <div className="px-4 py-4 bg-maroon">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Card section */}
      <div 
        className="flex flex-wrap gap-[30px] py-[110px] px-[110px] justify-center"
        style={{ backgroundColor: 'maroon', rowGap: '100px' }}
      >
        {filteredAnime.length > 0 ? (
          filteredAnime.map((anime) => (
            <div key={anime.id} className="group">
              <AnimeCard
                anime={anime}
                variant="thriller"
              />
            </div>
          ))
        ) : (
          <p className="text-white text-center w-full">No anime found matching your search.</p>
        )}
      </div>

      <Footer />
    </div>
  )
}
