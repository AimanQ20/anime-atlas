import { useState } from 'react'

export default function SearchFilter({ onSearch, onFilter }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterGenre, setFilterGenre] = useState('all')

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  const handleFilterChange = (e) => {
    const value = e.target.value
    setFilterGenre(value)
    onFilter(value)
  }

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8 px-4">
      <input
        type="text"
        placeholder="Search anime..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="flex-1 px-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-red-500"
      />
      <select
        value={filterGenre}
        onChange={handleFilterChange}
        className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-red-500"
      >
        <option value="all">All</option>
        <option value="fantasy">Fantasy</option>
        <option value="sliceOfLife">Slice of Life</option>
        <option value="thriller">Thriller</option>
      </select>
    </div>
  )
}

