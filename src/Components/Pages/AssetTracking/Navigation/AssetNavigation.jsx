import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Car, Monitor, Package, FileText } from 'lucide-react';

const AssetNavigation = () => {
  const location = useLocation();

  const navItems = [
    {
      path: '/',
      label: 'Dashboard',
      icon: LayoutDashboard,
      color: 'text-blue-600'
    },
    {
      path: '/vehicles',
      label: 'Vehicles',
      icon: Car,
      color: 'text-green-600'
    },
    {
      path: '/office-equipment',
      label: 'Office Equipment',
      icon: Monitor,
      color: 'text-indigo-600'
    },
    {
      path: '/movable-equipment',
      label: 'Movable Equipment',
      icon: Package,
      color: 'text-emerald-600'
    },
    {
      path: '/reports',
      label: 'Reports',
      icon: FileText,
      color: 'text-purple-600'
    }
  ];

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">Asset Tracking System</h1>
          </div>
          
          <div className="flex space-x-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || 
                             (item.path === '/' && location.pathname === '/dashboard');
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 mr-2 ${isActive ? item.color : ''}`} />
                    <span className="font-medium text-sm">{item.label}</span>
                  </motion.div>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AssetNavigation;