import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AnimeCard from '../components/AnimeCard'
import SearchFilter from '../components/SearchFilter'
import genresData from '../data/genresData.json'
import { Link } from 'react-router-dom'

export default function Genres() {
  const [genres] = useState(genresData.genres)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const genreData = genresData

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % genreData.backgroundImages.length)
    }, 2142) // 15s / 7 images ≈ 2.14s per image

    return () => clearInterval(interval)
  }, [genreData.backgroundImages.length])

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

      {/* Card section */}
      <div 
        className="flex flex-wrap gap-[30px] py-[110px] px-[110px] justify-center"
        style={{ backgroundColor: genreData.cardSectionBg, rowGap: '100px' }}
      >
        {genres.map((genre) => (
          <Link key={genre.id} to={genre.path} className="no-underline">
            <div className="group">
              <AnimeCard
                name={genre.name}
                image={genre.image}
                alt={genre.name}
                variant="genre"
              />
              <p className="text-white text-center mt-2 max-w-[300px]">{genre.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <Footer />
    </div>
  )
}

