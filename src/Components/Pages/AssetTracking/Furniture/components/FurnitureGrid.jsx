import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Sofa, Calendar } from 'lucide-react';

const FurnitureGrid = ({ furniture }) => {
  const getConditionBadge = (condition) => {
    const conditionConfig = {
      excellent: 'bg-green-100 text-green-800',
      good: 'bg-blue-100 text-blue-800',
      fair: 'bg-yellow-100 text-yellow-800',
      poor: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${conditionConfig[condition]}`}>
        {condition}
      </span>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {furniture.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.02, y: -5 }}
          className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 hover:shadow-md transition-all duration-150"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Sofa className="w-6 h-6 text-amber-600" />
            </div>
            {getConditionBadge(item.condition)}
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
            <p className="text-sm text-gray-600">{item.category}</p>
            <p className="text-xs text-gray-500 mt-1">ID: {item.id}</p>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <User className="w-4 h-4 mr-2" />
              {item.assignedTo}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              {item.location}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              {new Date(item.purchaseDate).toLocaleDateString()}
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-amber-600 text-white py-2 px-3 rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium">
              Edit
            </button>
            <button className="flex-1 bg-gray-200 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium">
              View
            </button>
          </div>
        </motion.div>
      ))}
      
      {furniture.length === 0 && (
        <div className="col-span-full text-center py-8 text-gray-500">
          No furniture found
        </div>
      )}
    </div>
  );
};

export default FurnitureGrid;