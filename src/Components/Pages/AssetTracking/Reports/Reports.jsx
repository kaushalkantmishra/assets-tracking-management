import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';
import DateRangePicker from './components/DateRangePicker';
const Reports = () => {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    endDate: new Date()
  });

  // Sample data for charts
  const utilizationData = [
    { name: 'Vehicles', utilized: 85, total: 100 },
    { name: 'Office Equipment', utilized: 92, total: 100 },
    { name: 'Movable Equipment', utilized: 78, total: 100 }
  ];

  const movementTrendsData = [
    { month: 'Jan', movements: 45 },
    { month: 'Feb', movements: 52 },
    { month: 'Mar', movements: 38 },
    { month: 'Apr', movements: 61 },
    { month: 'May', movements: 55 },
    { month: 'Jun', movements: 67 }
  ];

  const assetStatusData = [
    { name: 'Active', value: 847, color: '#10B981' },
    { name: 'Idle', value: 123, color: '#F59E0B' },
    { name: 'Maintenance', value: 45, color: '#EF4444' },
    { name: 'Retired', value: 32, color: '#6B7280' }
  ];

  const reportTypes = [
    {
      title: 'Asset Utilization Report',
      description: 'Detailed analysis of asset usage and efficiency',
      icon: BarChart3,
      color: 'bg-blue-500'
    },
    {
      title: 'Movement History Report',
      description: 'Complete log of asset transfers and movements',
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      title: 'Maintenance Schedule Report',
      description: 'Upcoming and overdue maintenance activities',
      icon: FileText,
      color: 'bg-orange-500'
    },
    {
      title: 'Asset Inventory Report',
      description: 'Current status and location of all assets',
      icon: PieChart,
      color: 'bg-purple-500'
    }
  ];

  const handleDownload = (format, reportType) => {
    // Simulate download
    console.log(`Downloading ${reportType} as ${format}`);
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
            <FileText className="mr-3 text-blue-600" />
            Reports & Analytics
          </h1>
          <p className="text-gray-600">Generate comprehensive reports and analyze asset data</p>
        </motion.div>

        {/* Date Range Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 text-gray-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Report Period</h2>
            </div>
            <DateRangePicker
              startDate={dateRange.startDate}
              endDate={dateRange.endDate}
              onChange={setDateRange}
            />
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Asset Utilization Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset Utilization %</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={utilizationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="utilized" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Asset Status Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={assetStatusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {assetStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Movement Trends Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset Movement Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={movementTrendsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="movements" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Downloadable Reports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Downloadable Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reportTypes.map((report, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="border border-gray-200 shadow-sm rounded-lg p-6 hover:shadow-md transition-all"
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-lg ${report.color} bg-opacity-10 mr-4`}>
                    <report.icon className={`w-6 h-6 text-white`} style={{ color: report.color.replace('bg-', '').replace('-500', '') === 'blue' ? '#3B82F6' : report.color.replace('bg-', '').replace('-500', '') === 'green' ? '#10B981' : report.color.replace('bg-', '').replace('-500', '') === 'orange' ? '#F59E0B' : '#8B5CF6' }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{report.title}</h3>
                    <p className="text-sm text-gray-600">{report.description}</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownload('PDF', report.title)}
                    className="flex-1 bg-red-100 text-red-700 py-2 px-4 rounded-lg hover:bg-red-200 transition-colors text-sm font-medium flex items-center justify-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </button>
                  <button
                    onClick={() => handleDownload('CSV', report.title)}
                    className="flex-1 bg-green-100 text-green-700 py-2 px-4 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium flex items-center justify-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    CSV
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reports;