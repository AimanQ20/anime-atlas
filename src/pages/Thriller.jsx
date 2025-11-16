import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimeCard from '../components/AnimeCard'
import SearchFilter from '../components/SearchFilter'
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
    }, 3333) // 20s / 6 images ≈ 3.33s per image

    return () => clearInterval(interval)
  }, [genreData.backgroundImages.length])

  const handleSearch = (searchTerm) => {
    const filtered = allAnime.filter(anime =>
      anime.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredAnime(filtered)
  }

  const handleFilter = (filterGenre) => {
    if (filterGenre === 'all') {
      setFilteredAnime(allAnime)
    } else {
      setFilteredAnime(allAnime)
    }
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

      {/* Marquee ticker */}
      <div className="bg-black text-red-500 font-semibold text-2xl font-sans p-0 mb-[50px] overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-[scroll_20s_linear_infinite]">
          {genreData.tickerText} {genreData.tickerText} {genreData.tickerText}
        </div>
      </div>

      {/* Search/Filter */}
      <div className="px-4 py-4 bg-maroon">
        <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
      </div>

      {/* Card section */}
      <figure className="grid justify-items-center gap-[30px] bg-maroon p-10 grid-cols-[repeat(auto-fit,minmax(190px,1fr))]">
        {filteredAnime.length > 0 ? (
          filteredAnime.map((anime) => (
            <AnimeCard
              key={anime.id}
              name={anime.name}
              image={anime.image}
              alt={anime.alt}
              variant="thriller"
            />
          ))
        ) : (
          <p className="text-white text-center w-full col-span-full">No anime found matching your search.</p>
        )}
      </figure>

      <Footer />
    </div>
  )
}
