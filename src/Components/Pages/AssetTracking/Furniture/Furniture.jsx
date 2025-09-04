import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Sofa, Grid, List } from 'lucide-react';
import FurnitureGrid from './components/FurnitureGrid';
import FurnitureList from './components/FurnitureList';

const Furniture = () => {
  const [furniture, setFurniture] = useState([]);
  const [filteredFurniture, setFilteredFurniture] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [conditionFilter, setConditionFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  useEffect(() => {
    const mockFurniture = [
      {
        id: 'FUR001',
        name: 'Executive Desk',
        category: 'Desk',
        assignedTo: 'CEO Office',
        location: 'Floor 3 - Room 301',
        condition: 'excellent',
        purchaseDate: '2023-01-15'
      },
      {
        id: 'FUR002',
        name: 'Conference Table',
        category: 'Table',
        assignedTo: 'Meeting Room A',
        location: 'Floor 2 - Conference Room',
        condition: 'good',
        purchaseDate: '2022-08-20'
      },
      {
        id: 'FUR003',
        name: 'Office Chair',
        category: 'Chair',
        assignedTo: 'John Doe',
        location: 'Floor 1 - Desk 12',
        condition: 'fair',
        purchaseDate: '2021-11-10'
      },
      {
        id: 'FUR004',
        name: 'Filing Cabinet',
        category: 'Storage',
        assignedTo: 'HR Department',
        location: 'Floor 2 - HR Office',
        condition: 'excellent',
        purchaseDate: '2023-03-05'
      }
    ];
    setFurniture(mockFurniture);
    setFilteredFurniture(mockFurniture);
  }, []);

  useEffect(() => {
    let filtered = furniture.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || item.category.toLowerCase() === categoryFilter.toLowerCase();
      const matchesCondition = conditionFilter === 'all' || item.condition === conditionFilter;
      const matchesLocation = locationFilter === 'all' || item.location.toLowerCase().includes(locationFilter.toLowerCase());
      
      return matchesSearch && matchesCategory && matchesCondition && matchesLocation;
    });
    setFilteredFurniture(filtered);
  }, [furniture, searchTerm, categoryFilter, conditionFilter, locationFilter]);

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
            <Sofa className="mr-3 text-amber-600" />
            Furniture Management
          </h1>
          <p className="text-gray-600">Track and manage office furniture inventory</p>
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
                  placeholder="Search furniture..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              >
                <option value="all">All Categories</option>
                <option value="desk">Desk</option>
                <option value="chair">Chair</option>
                <option value="table">Table</option>
                <option value="storage">Storage</option>
              </select>

              <select
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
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
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                  viewMode === 'grid' ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Grid className="w-4 h-4 mr-2" />
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                  viewMode === 'list' ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <List className="w-4 h-4 mr-2" />
                List
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06, duration: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Furniture ({filteredFurniture.length})
          </h2>
          {viewMode === 'grid' ? (
            <FurnitureGrid furniture={filteredFurniture} />
          ) : (
            <FurnitureList furniture={filteredFurniture} />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Furniture;