import React, { useState, useEffect } from 'react'
import { X, Save, Building2 } from 'lucide-react'

const PropertyForm = ({ property, onSubmit, onClose, loading }) => {
  const [formData, setFormData] = useState({
    propertyId: '',
    address: '',
    city: '',
    property_size: '',
    owner_name: '',
    property_type: ''
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (property) {
      setFormData({
        propertyId: property.Key || '',
        address: property.Record?.address || '',
        city: property.Record?.city || '',
        property_size: property.Record?.property_size || '',
        owner_name: property.Record?.owner_name || '',
        property_type: property.Record?.property_type || ''
      })
    }
  }, [property])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.propertyId.trim()) {
      newErrors.propertyId = 'Property ID is required'
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required'
    }
    
    if (!formData.property_size.trim()) {
      newErrors.property_size = 'Property size is required'
    }
    
    if (!formData.owner_name.trim()) {
      newErrors.owner_name = 'Owner name is required'
    }
    
    if (!formData.property_type.trim()) {
      newErrors.property_type = 'Property type is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  const propertyTypes = [
    'House',
    'Apartment',
    'Condo',
    'Townhouse',
    'Villa',
    'Studio',
    'Duplex',
    'Penthouse'
  ]

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-2/3 lg:w-1/2 shadow-lg rounded-md bg-white">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <Building2 className="h-6 w-6 text-primary-600" />
            <h3 className="text-lg font-medium text-gray-900">
              {property ? 'Edit Property' : 'Add New Property'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Property ID */}
            <div>
              <label htmlFor="propertyId" className="block text-sm font-medium text-gray-700">
                Property ID *
              </label>
              <input
                type="text"
                id="propertyId"
                name="propertyId"
                value={formData.propertyId}
                onChange={handleChange}
                disabled={!!property} // Disable editing ID for existing properties
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                  errors.propertyId ? 'border-red-300' : 'border-gray-300'
                } ${property ? 'bg-gray-100' : ''}`}
                placeholder="e.g., PROP100"
              />
              {errors.propertyId && (
                <p className="mt-1 text-sm text-red-600">{errors.propertyId}</p>
              )}
            </div>

            {/* Property Type */}
            <div>
              <label htmlFor="property_type" className="block text-sm font-medium text-gray-700">
                Property Type *
              </label>
              <select
                id="property_type"
                name="property_type"
                value={formData.property_type}
                onChange={handleChange}
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                  errors.property_type ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Select property type</option>
                {propertyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.property_type && (
                <p className="mt-1 text-sm text-red-600">{errors.property_type}</p>
              )}
            </div>
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">
              Address *
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                errors.address ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="e.g., 123 Main Street"
            />
            {errors.address && (
              <p className="mt-1 text-sm text-red-600">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                City *
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                  errors.city ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., New York"
              />
              {errors.city && (
                <p className="mt-1 text-sm text-red-600">{errors.city}</p>
              )}
            </div>

            {/* Property Size */}
            <div>
              <label htmlFor="property_size" className="block text-sm font-medium text-gray-700">
                Property Size *
              </label>
              <input
                type="text"
                id="property_size"
                name="property_size"
                value={formData.property_size}
                onChange={handleChange}
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                  errors.property_size ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="e.g., 1500 sq ft"
              />
              {errors.property_size && (
                <p className="mt-1 text-sm text-red-600">{errors.property_size}</p>
              )}
            </div>
          </div>

          {/* Owner Name */}
          <div>
            <label htmlFor="owner_name" className="block text-sm font-medium text-gray-700">
              Owner Name *
            </label>
            <input
              type="text"
              id="owner_name"
              name="owner_name"
              value={formData.owner_name}
              onChange={handleChange}
              className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                errors.owner_name ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="e.g., John Smith"
            />
            {errors.owner_name && (
              <p className="mt-1 text-sm text-red-600">{errors.owner_name}</p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {property ? 'Update Property' : 'Create Property'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PropertyForm
