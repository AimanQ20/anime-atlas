import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchFilter from '../components/SearchFilter'
import cultureData from '../data/cultureData.json'

export default function Culture() {
  const [allCultures] = useState(cultureData.cultures)
  const [filteredCultures, setFilteredCultures] = useState(cultureData.cultures)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const pageData = cultureData

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % pageData.backgroundImages.length)
    }, 2142) // 15s / 7 images ≈ 2.14s per image

    return () => clearInterval(interval)
  }, [pageData.backgroundImages.length])

  const handleSearch = (searchTerm) => {
    const filtered = allCultures.filter(culture =>
      culture.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      culture.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredCultures(filtered)
  }

  const handleFilter = (filterGenre) => {
    setFilteredCultures(allCultures)
  }

  const currentBgImage = pageData.backgroundImages[currentBgIndex]

  return (
    <div className="flex flex-col min-h-screen w-full" style={{ backgroundColor: pageData.backgroundColor }}>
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
        style={{ backgroundColor: pageData.backgroundColor, color: 'azure' }}
      >
        <h2 className="text-2xl md:text-3xl font-bold">{pageData.title}</h2>
      </div>

      {/* Search/Filter */}
      <div className="px-4 py-4" style={{ backgroundColor: pageData.backgroundColor }}>
        <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
      </div>

      {/* Card section */}
      <div 
        className="flex flex-wrap gap-[30px] py-[110px] px-[110px]"
        style={{ backgroundColor: pageData.cardSectionBg, rowGap: '100px' }}
      >
        {filteredCultures.length > 0 ? (
          filteredCultures.map((culture) => (
            <div key={culture.id} className="group">
              <div className="bg-white rounded-[10px] shadow-[0_4px_6px_rgba(0,0,0,0.2)] flex h-[350px] relative flex-[1_1_200px] max-w-[300px] cursor-pointer">
                <img 
                  src={culture.image} 
                  alt={culture.name} 
                  className="w-full h-full rounded-[10px] object-cover min-h-[250px]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.8)] text-white p-[15px] text-center font-bold text-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-b-[10px]">
                  <div className="font-bold">{culture.name}</div>
                  <div className="text-sm font-normal mt-1">{culture.description}</div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-white text-center w-full">No culture items found matching your search.</p>
        )}
      </div>

      <Footer />
    </div>
  )
}

