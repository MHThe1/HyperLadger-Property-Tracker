import React, { useState } from 'react'
import { Search, MapPin, X } from 'lucide-react'

const SearchBar = ({ onSearchById, onSearchByCity, onClearSearch, isSearching }) => {
  const [idSearch, setIdSearch] = useState('')
  const [citySearch, setCitySearch] = useState('')

  const handleIdSearch = (e) => {
    e.preventDefault()
    onSearchById(idSearch)
  }

  const handleCitySearch = (e) => {
    e.preventDefault()
    onSearchByCity(citySearch)
  }

  const clearAllSearches = () => {
    setIdSearch('')
    setCitySearch('')
    onClearSearch()
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Search Properties</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Search by ID */}
        <div>
          <label htmlFor="id-search" className="block text-sm font-medium text-gray-700 mb-2">
            Search by Property ID
          </label>
          <form onSubmit={handleIdSearch} className="flex space-x-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                id="id-search"
                value={idSearch}
                onChange={(e) => setIdSearch(e.target.value)}
                placeholder="Enter Property ID (e.g., PROP0)"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching || !idSearch.trim()}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Search className="h-4 w-4" />
              )}
            </button>
          </form>
        </div>

        {/* Search by City */}
        <div>
          <label htmlFor="city-search" className="block text-sm font-medium text-gray-700 mb-2">
            Search by City
          </label>
          <form onSubmit={handleCitySearch} className="flex space-x-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                id="city-search"
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                placeholder="Enter City Name (e.g., New York)"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching || !citySearch.trim()}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearching ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <MapPin className="h-4 w-4" />
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Clear Search Button */}
      {(idSearch || citySearch) && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={clearAllSearches}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <X className="h-4 w-4 mr-1" />
            Clear Search
          </button>
        </div>
      )}
    </div>
  )
}

export default SearchBar
