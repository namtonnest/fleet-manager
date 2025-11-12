'use client'

import React, { useEffect, useState } from 'react'
import Map, { Marker } from 'react-map-gl'
import { Phone, User, Car, Wrench, Circle } from 'lucide-react'

// Types for our fleet units
export interface FleetUnit {
  id: string
  name: string
  type: 'vehicle' | 'person'
  latitude: number
  longitude: number
  phone: string
  status: 'active' | 'inactive' | 'maintenance'
  lastUpdate: string
  model?: string
  department?: string
}

const FleetMap: React.FC = () => {
  const [units, setUnits] = useState<FleetUnit[]>([])
  const [selectedUnit, setSelectedUnit] = useState<FleetUnit | null>(null)
  const [viewport, setViewport] = useState({
    latitude: 40.7128,
    longitude: -74.0060,
    zoom: 10
  })

  // Mock data for demonstration
  useEffect(() => {
    const mockUnits: FleetUnit[] = [
      {
        id: '1',
        name: 'Vehicle Alpha',
        type: 'vehicle',
        latitude: 40.7128,
        longitude: -74.0060,
        phone: '+1-555-0101',
        status: 'active',
        lastUpdate: new Date().toISOString(),
        model: 'Ford Transit',
        department: 'Delivery'
      },
      {
        id: '2',
        name: 'John Smith',
        type: 'person',
        latitude: 40.7589,
        longitude: -73.9851,
        phone: '+1-555-0102',
        status: 'active',
        lastUpdate: new Date().toISOString(),
        department: 'Field Service'
      },
      {
        id: '3',
        name: 'Vehicle Beta',
        type: 'vehicle',
        latitude: 40.6892,
        longitude: -74.0445,
        phone: '+1-555-0103',
        status: 'maintenance',
        lastUpdate: new Date().toISOString(),
        model: 'Mercedes Sprinter',
        department: 'Logistics'
      },
      {
        id: '4',
        name: 'Sarah Johnson',
        type: 'person',
        latitude: 40.7505,
        longitude: -73.9934,
        phone: '+1-555-0104',
        status: 'inactive',
        lastUpdate: new Date().toISOString(),
        department: 'Maintenance'
      }
    ]
    setUnits(mockUnits)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'inactive': return 'bg-red-500'
      case 'maintenance': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getUnitIcon = (unit: FleetUnit) => {
    if (unit.type === 'vehicle') {
      return <Car className="w-4 h-4 text-white" />
    }
    return <User className="w-4 h-4 text-white" />
  }

  const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || 'your-mapbox-token-here'

  return (
    <div className="relative w-full h-full">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gray-900 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold">Fleet Manager</h1>
        <p className="text-gray-300">Real-time GPS tracking and management</p>
      </div>

      {/* Map */}
      <div className="pt-20 h-full">
        <Map
          {...viewport}
          style={{ width: '100%', height: '100%' }}
          mapStyle="mapbox://styles/mapbox/streets-v12"
          mapboxAccessToken={MAPBOX_TOKEN}
          onMove={evt => setViewport(evt.viewState)}
        >
          {units.map(unit => (
            <Marker
              key={unit.id}
              latitude={unit.latitude}
              longitude={unit.longitude}
              onClick={e => {
                e.originalEvent.stopPropagation()
                setSelectedUnit(unit)
              }}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer border-2 border-white shadow-lg hover:scale-110 transition-transform ${getStatusColor(unit.status)}`}
              >
                {getUnitIcon(unit)}
              </div>
            </Marker>
          ))}
        </Map>
      </div>

      {/* Units List Panel */}
      <div className="absolute top-24 left-4 w-80 bg-white rounded-lg shadow-lg p-4 z-20 max-h-96 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Fleet Units</h2>
        {units.map(unit => (
          <div
            key={unit.id}
            className={`p-3 mb-2 border rounded-lg cursor-pointer hover:bg-gray-50 ${
              selectedUnit?.id === unit.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
            }`}
            onClick={() => setSelectedUnit(unit)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {unit.type === 'vehicle' ? (
                  <Car className="w-4 h-4 text-gray-600" />
                ) : (
                  <User className="w-4 h-4 text-gray-600" />
                )}
                <span className="font-medium">{unit.name}</span>
              </div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(unit.status).replace('bg-', 'bg-')}`} />
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {unit.department}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Unit Info Panel */}
      {selectedUnit && (
        <div className="absolute top-24 right-4 w-80 bg-white rounded-lg shadow-lg p-4 z-20">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-semibold">{selectedUnit.name}</h2>
            <button
              onClick={() => setSelectedUnit(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              {selectedUnit.type === 'vehicle' ? (
                <Car className="w-5 h-5 text-gray-600" />
              ) : (
                <User className="w-5 h-5 text-gray-600" />
              )}
              <span className="capitalize">{selectedUnit.type}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Circle className={`w-5 h-5 ${getStatusColor(selectedUnit.status).replace('bg-', 'text-')}`} />
              <span className="capitalize">{selectedUnit.status}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-gray-600" />
              <a href={`tel:${selectedUnit.phone}`} className="text-blue-600 hover:underline">
                {selectedUnit.phone}
              </a>
            </div>

            {selectedUnit.model && (
              <div>
                <strong>Model:</strong> {selectedUnit.model}
              </div>
            )}

            {selectedUnit.department && (
              <div>
                <strong>Department:</strong> {selectedUnit.department}
              </div>
            )}

            <div>
              <strong>Location:</strong> {selectedUnit.latitude.toFixed(4)}, {selectedUnit.longitude.toFixed(4)}
            </div>

            <div>
              <strong>Last Update:</strong> {new Date(selectedUnit.lastUpdate).toLocaleString()}
            </div>

            <div className="pt-3 border-t">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 mb-2">
                Track Unit
              </button>
              <button className="w-full bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700">
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Warning for Mapbox Token */}
      {MAPBOX_TOKEN === 'your-mapbox-token-here' && (
        <div className="absolute bottom-4 left-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded z-20">
          <p className="text-sm">
            <strong>Note:</strong> Please add your Mapbox access token to the environment variables for the map to work properly.
            Add <code>NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN</code> to your <code>.env.local</code> file.
          </p>
        </div>
      )}
    </div>
  )
}

export default FleetMap