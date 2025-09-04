import React from 'react';
import { AlertTriangle, Clock, Wrench } from 'lucide-react';

const AlertsPanel = () => {
  const alerts = [
    {
      id: 1,
      type: 'maintenance',
      message: 'Vehicle VH003 maintenance due',
      time: '2 hours ago',
      severity: 'high'
    },
    {
      id: 2,
      type: 'overdue',
      message: 'Equipment EQ015 overdue return',
      time: '1 day ago',
      severity: 'medium'
    },
    {
      id: 3,
      type: 'maintenance',
      message: 'Furniture FUR008 needs repair',
      time: '3 hours ago',
      severity: 'low'
    }
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'maintenance':
        return <Wrench className="w-4 h-4" />;
      case 'overdue':
        return <Clock className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-orange-600 bg-orange-100';
      case 'low':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div key={alert.id} className="p-3 border border-gray-200 rounded-lg">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-2">
              <div className={`p-1 rounded ${getSeverityColor(alert.severity)}`}>
                {getIcon(alert.type)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                <p className="text-xs text-gray-500">{alert.time}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {alerts.length === 0 && (
        <div className="text-center py-4 text-gray-500 text-sm">
          No alerts at this time
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;