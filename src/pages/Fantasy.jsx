import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimeCard from '../components/AnimeCard'
import SearchBar from '../components/SearchBar'
import animeData from '../data/animeData.json'
import genrePagesData from '../data/genrePagesData.json'
import axios from 'axios'

export default function Fantasy() {
  const [allAnime, setAllAnime] = useState(animeData.fantasy)
  const [filteredAnime, setFilteredAnime] = useState([])
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const genreData = genrePagesData.fantasy

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % genreData.backgroundImages.length)
    }, 2142) // 15s / 7 images ≈ 2.14s per image

    return () => clearInterval(interval)
  }, [genreData.backgroundImages.length])

  useEffect(() => {
    fetchAnime()
  }, [])

  const fetchAnime = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/anime?genre=fantasy&limit=100')
      if (response.data.success && response.data.data.length > 0) {
        const dbAnime = response.data.data.map(anime => ({
          id: anime._id,
          name: anime.title,
          image: anime.image,
          alt: anime.title
        }))
        // Combine database anime with static data
        const combined = [...dbAnime, ...animeData.fantasy]
        setAllAnime(combined)
        setFilteredAnime(combined)
      } else {
        setAllAnime(animeData.fantasy)
        setFilteredAnime(animeData.fantasy)
      }
    } catch (error) {
      console.error('Error fetching anime:', error)
      setAllAnime(animeData.fantasy)
      setFilteredAnime(animeData.fantasy)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (searchTerm) => {
    const filtered = allAnime.filter(anime =>
      anime.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredAnime(filtered)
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
        <img src="/images/nav.jpg" alt="" className="hidden" />
      </div>

      {/* Mid part */}
      <div 
        className="text-center py-4"
        style={{ backgroundColor: genreData.backgroundColor, color: 'azure' }}
      >
        <h2 className="text-2xl md:text-3xl font-bold">{genreData.title}</h2>
      </div>

      {/* Search */}
      <div className="px-4 py-4" style={{ backgroundColor: genreData.backgroundColor }}>
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Card section */}
      <div 
        className="flex flex-wrap gap-[30px] py-[110px] px-[110px] justify-center"
        style={{ backgroundColor: genreData.cardSectionBg, rowGap: '100px' }}
      >
        {filteredAnime.length > 0 ? (
          filteredAnime.map((anime) => (
            <div key={anime.id} className="group">
              <AnimeCard
                anime={anime}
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
