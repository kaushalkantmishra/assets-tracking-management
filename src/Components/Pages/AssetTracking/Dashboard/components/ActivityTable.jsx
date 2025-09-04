import React from 'react';
import { motion } from 'framer-motion';

const ActivityTable = ({ data }) => {
  const getStatusBadge = (status) => {
    const statusConfig = {
      moving: 'bg-green-100 text-green-800',
      idle: 'bg-yellow-100 text-yellow-800',
      maintenance: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-3">
      {data.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="font-medium text-gray-900">{item.id}</p>
              <p className="text-sm text-gray-600">{item.type}</p>
            </div>
            {getStatusBadge(item.status)}
          </div>
          <div className="text-sm text-gray-600">
            <p>Assigned to: {item.assignedTo}</p>
            <p>Last movement: {item.lastMovement}</p>
          </div>
        </motion.div>
      ))}
      
      {data.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No recent activity
        </div>
      )}
    </div>
  );
};

export default ActivityTable;