import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Package, Grid, List, History, Settings } from 'lucide-react';
import EquipmentGrid from './components/EquipmentGrid';
import EquipmentList from './components/EquipmentList';
import MovementTimeline from './components/MovementTimeline';
const MovableEquipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [filteredEquipment, setFilteredEquipment] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [showTimeline, setShowTimeline] = useState(false);

  useEffect(() => {
    // Simulate API data
    const mockEquipment = [
      {
        id: 'ME001',
        name: 'Projector',
        category: 'Presentation',
        currentLocation: 'Conference Room A',
        assignedTo: 'Marketing Team',
        status: 'assigned',
        lastMoved: '2024-01-15',
        movementHistory: [
          { date: '2024-01-15', from: 'Storage', to: 'Conference Room A', by: 'John Doe' },
          { date: '2024-01-10', from: 'Conference Room B', to: 'Storage', by: 'Jane Smith' }
        ]
      },
      {
        id: 'ME002',
        name: 'Whiteboard',
        category: 'Furniture',
        currentLocation: 'Training Room',
        assignedTo: 'HR Department',
        status: 'assigned',
        lastMoved: '2024-01-12',
        movementHistory: [
          { date: '2024-01-12', from: 'Storage', to: 'Training Room', by: 'Mike Johnson' }
        ]
      },
      {
        id: 'ME003',
        name: 'Sound System',
        category: 'Audio',
        currentLocation: 'Storage',
        assignedTo: 'Unassigned',
        status: 'idle',
        lastMoved: '2024-01-08',
        movementHistory: [
          { date: '2024-01-08', from: 'Auditorium', to: 'Storage', by: 'Tech Team' }
        ]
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
      const matchesLocation = locationFilter === 'all' || item.currentLocation.toLowerCase().includes(locationFilter.toLowerCase());
      
      return matchesSearch && matchesCategory && matchesLocation;
    });
    setFilteredEquipment(filtered);
  }, [equipment, searchTerm, categoryFilter, locationFilter]);

  const handleViewTimeline = (item) => {
    setSelectedEquipment(item);
    setShowTimeline(true);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <Package className="mr-3 text-emerald-600" />
            Movable Equipment
          </h1>
          <p className="text-gray-600">Track and manage movable assets and their transfers</p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.3 }}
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
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Categories</option>
                <option value="presentation">Presentation</option>
                <option value="furniture">Furniture</option>
                <option value="audio">Audio</option>
                <option value="tools">Tools</option>
              </select>

              <input
                type="text"
                placeholder="Filter by location..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                  viewMode === 'grid' ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Grid className="w-4 h-4 mr-2" />
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center ${
                  viewMode === 'list' ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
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
          transition={{ delay: 0.1, duration: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Equipment ({filteredEquipment.length})
          </h2>
          {viewMode === 'grid' ? (
            <EquipmentGrid equipment={filteredEquipment} onViewTimeline={handleViewTimeline} />
          ) : (
            <EquipmentList equipment={filteredEquipment} onViewTimeline={handleViewTimeline} />
          )}
        </motion.div>

        {/* Movement Timeline Modal */}
        {showTimeline && selectedEquipment && (
          <MovementTimeline
            equipment={selectedEquipment}
            onClose={() => setShowTimeline(false)}
          />
        )}
      </div>
    </div>
  );
};

export default MovableEquipment;