# Asset Tracking Management System

A comprehensive React-based asset tracking system with real-time monitoring, interactive maps, and detailed reporting capabilities.

## 🚀 Features

### 📊 Dashboard Overview
- **Animated KPI Cards** with count-up animations and hover effects
- **Real-time Google Maps** with GPS markers and asset locations
- **Latest Activity Table** with color-coded status badges
- **Responsive Design** optimized for desktop and tablet

### 🚗 Vehicles Management
- **Interactive Map** showing vehicle positions and live routes
- **Comprehensive Vehicle Table** with filtering and search
- **Card View** for quick vehicle stats overview
- **Advanced Filters** by status, type, and assigned employee

### 🖥️ Office Equipment
- **Grid/List View Toggle** for equipment display
- **Advanced Search & Filtering** by category, location, and condition
- **Equipment Cards** with condition badges and quick actions
- **Detailed Equipment Information** with assignment tracking

### 📦 Movable Equipment
- **Movement History Timeline** with interactive asset transfers
- **Quick Actions** for reassignment and maintenance scheduling
- **Location Tracking** with detailed movement logs
- **Status Management** (assigned, idle, maintenance)

### 📑 Reports & Analytics
- **Interactive Charts** using Recharts library
- **Date Range Picker** with preset options
- **Downloadable Reports** in PDF and CSV formats
- **Asset Utilization Analytics** and movement trends

## 🛠️ Technology Stack

- **React 18** with Hooks and Context API
- **Framer Motion** for smooth animations
- **Tailwind CSS** for responsive styling
- **Google Maps API** for location tracking
- **Recharts** for data visualization
- **Lucide React** for modern icons
- **React Router** for navigation

## 📋 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- Google Maps API key

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Google Maps API**
   - Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
   - Replace `YOUR_GOOGLE_MAPS_API_KEY` in the following files:
     - `src/Components/Pages/AssetTracking/Dashboard/components/GoogleMapWidget.jsx`
     - `src/Components/Pages/AssetTracking/Vehicles/components/VehicleMap.jsx`

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`
   - The dashboard will be the default home page

## 🎨 Styling Guidelines

- **Light Theme** with `bg-gray-100` background
- **Rounded Cards** using `rounded-xl` with soft shadows
- **Clean Typography** with Inter/Poppins fonts
- **Hover Animations** with scale and glow effects
- **Color Scheme**: Indigo, Emerald, Blue for charts and UI elements

## 📱 Responsive Design

- **Desktop First** approach with tablet optimization
- **Flexible Grid Layouts** that adapt to screen sizes
- **Mobile-friendly** navigation and interactions
- **Consistent Spacing** using Tailwind's spacing system

## 🔧 Customization

### Adding New Asset Types
1. Create new components in `src/Components/Pages/AssetTracking/`
2. Add routes in `src/App.jsx`
3. Update navigation in `AssetNavigation.jsx`

### Modifying Charts
- Edit chart configurations in `Reports.jsx`
- Add new chart types using Recharts components
- Customize colors and styling with Tailwind classes

### API Integration
- Replace mock data with actual API calls
- Update data fetching in `useEffect` hooks
- Add error handling and loading states

## 📊 Data Structure

### Asset Object
```javascript
{
  id: 'AST001',
  name: 'Asset Name',
  type: 'Vehicle/Equipment',
  status: 'active/idle/maintenance',
  location: 'Current Location',
  assignedTo: 'Employee Name',
  lastMovement: 'Date',
  coordinates: { lat: 0, lng: 0 }
}
```

### Movement History
```javascript
{
  date: '2024-01-15',
  from: 'Previous Location',
  to: 'New Location',
  by: 'Employee Name'
}
```

## 🚀 Deployment

1. **Build for Production**
   ```bash
   npm run build
   ```

2. **Deploy to Your Platform**
   - Upload `dist` folder to your web server
   - Configure environment variables for API keys
   - Set up proper routing for SPA

## 📝 Notes

- The system uses mock data for demonstration
- Google Maps requires a valid API key for full functionality
- All animations and interactions are optimized for performance
- The design follows modern UI/UX principles with accessibility in mind

## 🔗 Navigation Routes

- `/` or `/dashboard` - Main Dashboard
- `/vehicles` - Vehicle Management
- `/office-equipment` - Office Equipment Tracking
- `/movable-equipment` - Movable Assets with Timeline
- `/reports` - Analytics and Reports

The system is designed to be scalable and easily customizable for different asset tracking needs.