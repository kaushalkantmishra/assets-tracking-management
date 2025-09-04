import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Truck } from 'lucide-react';

const VehicleCards = ({ vehicles }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      moving: 'bg-green-100 text-green-800',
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
      {vehicles.map((vehicle, index) => (
        <motion.div
          key={vehicle.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -5 }}
          className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 hover:shadow-md transition-all duration-150"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <Truck className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{vehicle.id}</h3>
                <p className="text-sm text-gray-600">{vehicle.type}</p>
              </div>
            </div>
            {getStatusBadge(vehicle.status)}
          </div>

          <div className="space-y-3">
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              {vehicle.currentLocation}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <User className="w-4 h-4 mr-2" />
              {vehicle.assignedEmployee}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              View Details
            </button>
          </div>
        </motion.div>
      ))}
      
      {vehicles.length === 0 && (
        <div className="col-span-full text-center py-8 text-gray-500">
          No vehicles found
        </div>
      )}
    </div>
  );
};

export default VehicleCards;