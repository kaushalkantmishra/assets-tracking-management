import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Monitor, Grid, List } from 'lucide-react';
import EquipmentGrid from './components/EquipmentGrid';
import EquipmentList from './components/EquipmentList';
const OfficeEquipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [filteredEquipment, setFilteredEquipment] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [conditionFilter, setConditionFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  useEffect(() => {
    // Simulate API data
    const mockEquipment = [
      {
        id: 'EQ001',
        name: 'Dell Laptop',
        category: 'Computer',
        assignedTo: 'John Doe',
        location: 'Floor 1 - Desk 12',
        condition: 'excellent',
        image: '/placeholder.svg'
      },
      {
        id: 'EQ002',
        name: 'HP Printer',
        category: 'Printer',
        assignedTo: 'Shared Resource',
        location: 'Floor 2 - Print Room',
        condition: 'good',
        image: '/placeholder.svg'
      },
      {
        id: 'EQ003',
        name: 'Samsung Monitor',
        category: 'Monitor',
        assignedTo: 'Jane Smith',
        location: 'Floor 1 - Desk 8',
        condition: 'fair',
        image: '/placeholder.svg'
      }
    ];
    setEquipment(mockEquipment);
    setFilteredEquipment(mockEquipment);
  }, []);

  useEffect(() => {
    let filtered = equipment.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || item.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchesCondition = conditionFilter === 'all' || item.condition === conditionFilter;
      const matchesLocation = locationFilter === 'all' || item.location.toLowerCase().includes(locationFilter.toLowerCase());
      
      return matchesSearch && matchesCategory && matchesCondition && matchesLocation;
    });
    setFilteredEquipment(filtered);
  }, [equipment, searchTerm, categoryFilter, conditionFilter, locationFilter]);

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
            <Monitor className="mr-3 text-indigo-600" />
            Office Equipment
          </h1>
          <p className="text-gray-600">Manage and track office equipment assignments</p>
        </motion.div>

        {/* Filters and Search */}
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
                  placeholder="Search equipment..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Categories</option>
                <option value="computer">Computer</option>
                <option value="printer">Printer</option>
                <option value="monitor">Monitor</option>
                <option value="phone">Phone</option>
              </select>

              <select
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Conditions</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>

              <input
                type="text"
                placeholder="Filter by location..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                  viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Grid className="w-4 h-4 mr-2" />
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                  viewMode === 'list' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <List className="w-4 h-4 mr-2" />
                List
              </button>
            </div>
          </div>
        </motion.div>

        {/* Equipment Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Equipment ({filteredEquipment.length})
          </h2>
          {viewMode === 'grid' ? (
            <EquipmentGrid equipment={filteredEquipment} />
          ) : (
            <EquipmentList equipment={filteredEquipment} />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default OfficeEquipment;