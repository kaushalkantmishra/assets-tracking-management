import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Truck, Monitor, Package, Activity, Sofa, TrendingUp, AlertTriangle, Filter, Calendar } from 'lucide-react';
import GoogleMapWidget from './components/GoogleMapWidget';
import KPICard from './components/KPICard';
import ActivityTable from './components/ActivityTable';
import AssetChart from './components/AssetChart';
import AlertsPanel from './components/AlertsPanel';
const Dashboard = () => {
  const [kpiData, setKpiData] = useState({
    totalAssets: 0,
    vehiclesInTransit: 0,
    equipmentAssigned: 0,
    idleAssets: 0,
    furnitureItems: 0,
    maintenanceAlerts: 0
  });

  const [activityData, setActivityData] = useState([]);

  useEffect(() => {
    // Simulate API data loading
    setTimeout(() => {
      setKpiData({
        totalAssets: 1547,
        vehiclesInTransit: 23,
        equipmentAssigned: 892,
        idleAssets: 45,
        furnitureItems: 287,
        maintenanceAlerts: 12
      });

      setActivityData([
        {
          id: 'AST001',
          type: 'Vehicle',
          lastMovement: '2 hours ago',
          assignedTo: 'John Doe',
          status: 'moving'
        },
        {
          id: 'AST002',
          type: 'Equipment',
          lastMovement: '1 day ago',
          assignedTo: 'Jane Smith',
          status: 'idle'
        },
        {
          id: 'AST003',
          type: 'Vehicle',
          lastMovement: '30 minutes ago',
          assignedTo: 'Mike Johnson',
          status: 'maintenance'
        }
      ]);
    }, 1000);
  }, []);

  const kpiCards = [
    {
      title: 'Total Assets',
      value: kpiData.totalAssets,
      icon: Package,
      color: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      title: 'Vehicles in Transit',
      value: kpiData.vehiclesInTransit,
      icon: Truck,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      title: 'Equipment Assigned',
      value: kpiData.equipmentAssigned,
      icon: Monitor,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-600'
    },
    {
      title: 'Furniture Items',
      value: kpiData.furnitureItems,
      icon: Sofa,
      color: 'bg-amber-500',
      textColor: 'text-amber-600'
    },
    {
      title: 'Idle Assets',
      value: kpiData.idleAssets,
      icon: Activity,
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    },
    {
      title: 'Maintenance Alerts',
      value: kpiData.maintenanceAlerts,
      icon: AlertTriangle,
      color: 'bg-red-500',
      textColor: 'text-red-600'
    }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Asset Tracking Dashboard</h1>
          <p className="text-gray-600">Monitor and manage your assets in real-time</p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {kpiCards.map((card, index) => (
            <KPICard key={index} {...card} delay={index * 0.05} />
          ))}
        </div>

        {/* Analytics Section Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-900">Analytics & Monitoring</h3>
            <div className="flex items-center gap-3">
              <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500">
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
              <button className="flex items-center px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                <Filter className="w-4 h-4 mr-1" />
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Top Section - Map and Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Map Widget */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.2 }}
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-[450px]">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="mr-2 text-blue-600" />
                Real-time Asset Locations
              </h2>
              <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100"></div>
                <div className="relative z-10 text-center">
                  <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Sample Map View</p>
                  <p className="text-sm text-gray-500">Asset locations will appear here</p>
                </div>
                <div className="absolute top-4 left-4 bg-white rounded-lg p-2 shadow-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-600">Active (23)</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white rounded-lg p-2 shadow-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-xs text-gray-600">Maintenance (3)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Asset Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.2 }}
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-[450px]">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="mr-2 text-green-600" />
                Asset Distribution
              </h2>
              <AssetChart />
            </div>
          </motion.div>
        </div>

        {/* Activity Section Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-900">Activity & Notifications</h3>
            <div className="flex items-center gap-3">
              <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500">
                <option>All Activities</option>
                <option>High Priority</option>
                <option>Recent Only</option>
              </select>
              <button className="flex items-center px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                <Calendar className="w-4 h-4 mr-1" />
                Date Range
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section - Activity, Alerts, Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.2 }}
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-[350px] flex flex-col">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Latest Activity</h2>
              <div className="overflow-y-auto flex-1">
                <ActivityTable data={activityData} />
              </div>
            </div>
          </motion.div>

          {/* Alerts Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.2 }}
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-[350px]">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="mr-2 text-red-600" />
                Alerts
              </h2>
              <AlertsPanel />
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.2 }}
          >
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-[350px]">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Stats</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Assets in Use</span>
                  <span className="font-semibold text-green-600">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Maintenance Due</span>
                  <span className="font-semibold text-orange-600">8 items</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">New Acquisitions</span>
                  <span className="font-semibold text-blue-600">15 this month</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Value</span>
                  <span className="font-semibold text-gray-900">$2.4M</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;