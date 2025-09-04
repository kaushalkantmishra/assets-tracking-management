import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Package, History, Settings, UserCheck } from 'lucide-react';

const EquipmentGrid = ({ equipment, onViewTimeline }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      assigned: 'bg-green-100 text-green-800',
      idle: 'bg-yellow-100 text-yellow-800',
      maintenance: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {equipment.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -5 }}
          className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="p-2 bg-emerald-100 rounded-lg mr-3">
                <Package className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-600">{item.category}</p>
                <p className="text-xs text-gray-500">ID: {item.id}</p>
              </div>
            </div>
            {getStatusBadge(item.status)}
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              {item.currentLocation}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <User className="w-4 h-4 mr-2" />
              {item.assignedTo}
            </div>
            <div className="text-xs text-gray-500">
              Last moved: {new Date(item.lastMoved).toLocaleDateString()}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => onViewTimeline(item)}
              className="flex items-center justify-center bg-blue-100 text-blue-700 py-2 px-3 rounded-lg hover:bg-blue-200 transition-colors text-xs font-medium"
            >
              <History className="w-3 h-3 mr-1" />
              History
            </button>
            <button className="flex items-center justify-center bg-emerald-100 text-emerald-700 py-2 px-3 rounded-lg hover:bg-emerald-200 transition-colors text-xs font-medium">
              <UserCheck className="w-3 h-3 mr-1" />
              Reassign
            </button>
            <button className="flex items-center justify-center bg-gray-100 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-200 transition-colors text-xs font-medium">
              <Settings className="w-3 h-3 mr-1" />
              Actions
            </button>
          </div>
        </motion.div>
      ))}
      
      {equipment.length === 0 && (
        <div className="col-span-full text-center py-8 text-gray-500">
          No equipment found
        </div>
      )}
    </div>
  );
};

export default EquipmentGrid;