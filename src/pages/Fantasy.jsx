import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimeCard from '../components/AnimeCard'
import SearchFilter from '../components/SearchFilter'
import animeData from '../data/animeData.json'
import genrePagesData from '../data/genrePagesData.json'

export default function Fantasy() {
  const [allAnime] = useState(animeData.fantasy)
  const [filteredAnime, setFilteredAnime] = useState(animeData.fantasy)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const genreData = genrePagesData.fantasy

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

  const handleFilter = (filterGenre) => {
    if (filterGenre === 'all') {
      setFilteredAnime(allAnime)
    } else {
      // For now, all anime shown are fantasy, so filter doesn't change anything
      setFilteredAnime(allAnime)
    }
  }

  const currentBgImage = genreData.backgroundImages[currentBgIndex]

  return (
    <div className="flex flex-col min-h-screen w-full" style={{ backgroundColor: genreData.backgroundColor }}>
      <Header />
      
      {/* Navbar with animated background */}
      <div 
        className="w-full h-[650px] bg-cover bg-center transition-all duration-1000"
        style={{ backgroundImage: `url(${currentBgImage})` }}
      >
        <img src="/pics/nav.jpg" alt="" className="hidden" />
      </div>

      {/* Mid part */}
      <div 
        className="text-center py-4"
        style={{ backgroundColor: genreData.backgroundColor, color: 'azure' }}
      >
        <h2 className="text-2xl md:text-3xl font-bold">{genreData.title}</h2>
      </div>

      {/* Search/Filter */}
      <div className="px-4 py-4" style={{ backgroundColor: genreData.backgroundColor }}>
        <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
      </div>

      {/* Card section */}
      <div 
        className="flex flex-wrap gap-[30px] py-[110px] px-[110px]"
        style={{ backgroundColor: genreData.cardSectionBg, rowGap: '100px' }}
      >
        {filteredAnime.length > 0 ? (
          filteredAnime.map((anime) => (
            <div key={anime.id} className="group">
              <AnimeCard
                name={anime.name}
                image={anime.image}
                alt={anime.alt}
                variant="genre"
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
