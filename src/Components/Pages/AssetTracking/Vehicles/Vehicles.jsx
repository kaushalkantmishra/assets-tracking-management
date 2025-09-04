import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Car } from 'lucide-react';
import VehicleMap from './components/VehicleMap';
import VehicleTable from './components/VehicleTable';
import VehicleCards from './components/VehicleCards';
const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [viewMode, setViewMode] = useState('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    // Simulate API data
    const mockVehicles = [
      {
        id: 'VH001',
        type: 'Truck',
        currentLocation: 'Delhi, India',
        status: 'moving',
        assignedEmployee: 'John Doe',
        lat: 28.6139,
        lng: 77.2090
      },
      {
        id: 'VH002',
        type: 'Van',
        currentLocation: 'Mumbai, India',
        status: 'idle',
        assignedEmployee: 'Jane Smith',
        lat: 19.0760,
        lng: 72.8777
      },
      {
        id: 'VH003',
        type: 'Car',
        currentLocation: 'Bangalore, India',
        status: 'maintenance',
        assignedEmployee: 'Mike Johnson',
        lat: 12.9716,
        lng: 77.5946
      }
    ];
    setVehicles(mockVehicles);
    setFilteredVehicles(mockVehicles);
  }, []);

  useEffect(() => {
    let filtered = vehicles.filter(vehicle => {
      const matchesSearch = vehicle.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vehicle.assignedEmployee.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
      const matchesType = typeFilter === 'all' || vehicle.type.toLowerCase() === typeFilter.toLowerCase();
      
      return matchesSearch && matchesStatus && matchesType;
    });
    setFilteredVehicles(filtered);
  }, [vehicles, searchTerm, statusFilter, typeFilter]);

  return (
    <div className="min-h-screen p-4">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Car className="mr-3 text-blue-600" />
            Vehicles Management
          </h1>
          <p className="text-gray-600">Track and manage your vehicle fleet</p>
        </motion.div>

        {/* Map Section Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <MapPin className="mr-2 text-blue-600" />
              Vehicle Locations
            </h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search locations..."
                  className="pl-10 pr-4 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="flex items-center px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                <Filter className="w-4 h-4 mr-1" />
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm h-[450px] flex flex-col mb-6"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <MapPin className="mr-2 text-blue-600" />
              Real-time Vehicle Tracking
            </h2>
          </div>
          <div className="flex-1 p-6">
            <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100"></div>
              <div className="relative z-10 text-center">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-gray-600 font-medium">Vehicle Tracking Map</p>
                <p className="text-sm text-gray-500">Real-time vehicle locations will appear here</p>
              </div>
              <div className="absolute top-4 left-4 bg-white rounded-lg p-2 shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Active (15)</span>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-white rounded-lg p-2 shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-xs text-gray-600">Idle (8)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.03, duration: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6"
        >
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search vehicles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="moving">Moving</option>
                <option value="idle">Idle</option>
                <option value="maintenance">Maintenance</option>
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Types</option>
                <option value="truck">Truck</option>
                <option value="van">Van</option>
                <option value="car">Car</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Table View
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'cards' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Card View
              </button>
            </div>
          </div>
        </motion.div>

        {/* Vehicle List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.09, duration: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Vehicles ({filteredVehicles.length})
          </h2>
          {viewMode === 'table' ? (
            <VehicleTable vehicles={filteredVehicles} />
          ) : (
            <VehicleCards vehicles={filteredVehicles} />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Vehicles;