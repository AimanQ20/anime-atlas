import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SearchFilter from '../components/SearchFilter'
import foodData from '../data/foodData.json'

export default function Food() {
  const [allFoods] = useState(foodData.foods)
  const [filteredFoods, setFilteredFoods] = useState(foodData.foods)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const pageData = foodData

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % pageData.backgroundImages.length)
    }, 2142) // 15s / 7 images ≈ 2.14s per image

    return () => clearInterval(interval)
  }, [pageData.backgroundImages.length])

  const handleSearch = (searchTerm) => {
    const filtered = allFoods.filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredFoods(filtered)
  }

  const handleFilter = (filterGenre) => {
    // For food page, filter doesn't apply but we keep the function for consistency
    setFilteredFoods(allFoods)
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
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <div key={food.id} className="group">
              <div className="bg-white rounded-[10px] shadow-[0_4px_6px_rgba(0,0,0,0.2)] flex h-[350px] relative flex-[1_1_200px] max-w-[300px] cursor-pointer">
                <img 
                  src={food.image} 
                  alt={food.name} 
                  className="w-full h-full rounded-[10px] object-cover min-h-[250px]"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.8)] text-white p-[15px] text-center font-bold text-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-b-[10px]">
                  <div className="font-bold">{food.name}</div>
                  <div className="text-sm font-normal mt-1">{food.description}</div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-white text-center w-full">No food found matching your search.</p>
        )}
      </div>

      <Footer />
    </div>
  )
}

