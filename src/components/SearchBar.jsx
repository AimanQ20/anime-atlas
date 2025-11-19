import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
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
    </div>
  )
}



