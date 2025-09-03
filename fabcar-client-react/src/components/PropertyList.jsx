import React from 'react'
import { MapPin, User, Home, Ruler, Edit3, Building2 } from 'lucide-react'

const PropertyCard = ({ property, onEdit }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-2">
          <Building2 className="h-5 w-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            {property.Key}
          </h3>
        </div>
        <button
          onClick={() => onEdit(property)}
          className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <Edit3 className="h-4 w-4 mr-1" />
          Edit
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-start space-x-3">
          <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900">{property.Record.address}</p>
            <p className="text-sm text-gray-600">{property.Record.city}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <User className="h-5 w-5 text-gray-400" />
          <p className="text-sm text-gray-700">{property.Record.owner_name}</p>
        </div>

        <div className="flex items-center space-x-3">
          <Ruler className="h-5 w-5 text-gray-400" />
          <p className="text-sm text-gray-700">{property.Record.property_size}</p>
        </div>

        <div className="flex items-center space-x-3">
          <Home className="h-5 w-5 text-gray-400" />
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
            {property.Record.property_type}
          </span>
        </div>
      </div>
    </div>
  )
}

const PropertyList = ({ properties, loading, onEditProperty, isSearchResults }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <Building2 className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          {isSearchResults ? 'No properties found' : 'No properties available'}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {isSearchResults 
            ? 'Try adjusting your search criteria.' 
            : 'Get started by adding a new property.'
          }
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {isSearchResults ? 'Search Results' : 'All Properties'}
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          {isSearchResults 
            ? `${properties.length} property(ies) found`
            : `${properties.length} total properties`
          }
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <PropertyCard
            key={property.Key}
            property={property}
            onEdit={onEditProperty}
          />
        ))}
      </div>
    </div>
  )
}

export default PropertyList
