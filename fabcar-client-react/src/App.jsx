import React, { useState, useEffect } from 'react'
import { Building2, Search, Plus, Edit3, MapPin, User, Home, Ruler } from 'lucide-react'
import PropertyList from './components/PropertyList'
import PropertyForm from './components/PropertyForm'
import SearchBar from './components/SearchBar'

const API_BASE_URL = '/api'

function App() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  // Fetch all properties
  const fetchProperties = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/get-property`)
      if (!response.ok) throw new Error('Failed to fetch properties')
      const data = await response.json()
      setProperties(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Search properties by ID
  const searchById = async (id) => {
    if (!id.trim()) {
      setSearchResults([])
      setIsSearching(false)
      return
    }
    
    setIsSearching(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/get-property?key=${id}`)
      if (!response.ok) throw new Error('Failed to search properties')
      const data = await response.json()
      setSearchResults(data)
    } catch (err) {
      setError(err.message)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  // Search properties by city
  const searchByCity = async (city) => {
    if (!city.trim()) {
      setSearchResults([])
      setIsSearching(false)
      return
    }
    
    setIsSearching(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/search-city?city=${city}`)
      if (!response.ok) throw new Error('Failed to search properties')
      const data = await response.json()
      setSearchResults(data)
    } catch (err) {
      setError(err.message)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  // Create property
  const createProperty = async (propertyData) => {
    setLoading(true)
    setError(null)
    try {
      const formData = new URLSearchParams(propertyData)
      const response = await fetch(`${API_BASE_URL}/create`, {
        method: 'POST',
        body: formData
      })
      if (!response.ok) throw new Error('Failed to create property')
      await fetchProperties() // Refresh the list
      setShowForm(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Update property
  const updateProperty = async (propertyData) => {
    setLoading(true)
    setError(null)
    try {
      const formData = new URLSearchParams(propertyData)
      const response = await fetch(`${API_BASE_URL}/update`, {
        method: 'POST',
        body: formData
      })
      if (!response.ok) throw new Error('Failed to update property')
      await fetchProperties() // Refresh the list
      setShowForm(false)
      setEditingProperty(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Handle edit property
  const handleEditProperty = (property) => {
    setEditingProperty(property)
    setShowForm(true)
  }

  // Clear search
  const clearSearch = () => {
    setSearchResults([])
    setIsSearching(false)
  }

  // Load properties on component mount
  useEffect(() => {
    fetchProperties()
  }, [])

  const displayProperties = searchResults.length > 0 ? searchResults : properties

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-primary-600" />
              <h1 className="text-3xl font-bold text-gray-900">Property Tracker</h1>
            </div>
            <button
              onClick={() => {
                setShowForm(true)
                setEditingProperty(null)
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Property
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <SearchBar
            onSearchById={searchById}
            onSearchByCity={searchByCity}
            onClearSearch={clearSearch}
            isSearching={isSearching}
          />
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">{error}</div>
              </div>
            </div>
          </div>
        )}

        {/* Property List */}
        <PropertyList
          properties={displayProperties}
          loading={loading}
          onEditProperty={handleEditProperty}
          isSearchResults={searchResults.length > 0}
        />

        {/* Property Form Modal */}
        {showForm && (
          <PropertyForm
            property={editingProperty}
            onSubmit={editingProperty ? updateProperty : createProperty}
            onClose={() => {
              setShowForm(false)
              setEditingProperty(null)
            }}
            loading={loading}
          />
        )}
      </main>
    </div>
  )
}

export default App
