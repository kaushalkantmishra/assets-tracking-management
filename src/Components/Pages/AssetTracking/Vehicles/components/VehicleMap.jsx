import React, { useEffect, useRef } from 'react';
import { Wrapper } from '@googlemaps/react-wrapper';

const MapComponent = ({ vehicles }) => {
  const ref = useRef();

  useEffect(() => {
    const map = new window.google.maps.Map(ref.current, {
      center: { lat: 20.5937, lng: 78.9629 }, // India center
      zoom: 5,
      styles: [
        {
          featureType: 'all',
          elementType: 'geometry.fill',
          stylers: [{ weight: '2.00' }]
        }
      ]
    });

    vehicles.forEach(vehicle => {
      const marker = new window.google.maps.Marker({
        position: { lat: vehicle.lat, lng: vehicle.lng },
        map,
        title: vehicle.id,
        icon: {
          url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCAzMCAzMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTUiIGN5PSIxNSIgcj0iMTUiIGZpbGw9IiMzNDg1RkYiLz4KPHN2ZyB4PSI3IiB5PSI3IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSI+CjxwYXRoIGQ9Ik03IDE3SDE3VjE5SDE5VjE3SDIxVjE1SDE5VjEzSDE3VjExSDE1VjlIMTNWN0gxMVY1SDlWM0g3VjVINVY3SDNWOUgxVjExSDNWMTNIMVYxNUgzVjE3SDVWMTlIN1YxN1oiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo8L3N2Zz4K',
          scaledSize: new window.google.maps.Size(30, 30)
        }
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div class="p-3">
            <h3 class="font-semibold text-lg">${vehicle.id}</h3>
            <p class="text-sm text-gray-600">Type: ${vehicle.type}</p>
            <p class="text-sm text-gray-600">Location: ${vehicle.currentLocation}</p>
            <p class="text-sm">Assigned to: ${vehicle.assignedEmployee}</p>
            <p class="text-sm">Status: <span class="px-2 py-1 rounded text-xs ${
              vehicle.status === 'moving' ? 'bg-green-100 text-green-800' :
              vehicle.status === 'idle' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }">${vehicle.status}</span></p>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });
    });
  }, [vehicles]);

  return <div ref={ref} className="w-full h-96 rounded-lg" />;
};

const VehicleMap = ({ vehicles }) => {
  return (
    <Wrapper apiKey="YOUR_GOOGLE_MAPS_API_KEY" render={(status) => {
      if (status === 'LOADING') return <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">Loading map...</div>;
      if (status === 'FAILURE') return <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">Map failed to load</div>;
      return null;
    }}>
      <MapComponent vehicles={vehicles} />
    </Wrapper>
  );
};

export default VehicleMap;