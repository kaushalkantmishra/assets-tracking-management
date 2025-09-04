import React, { useEffect, useRef } from 'react';
import { Wrapper } from '@googlemaps/react-wrapper';

const MapComponent = ({ center, zoom }) => {
  const ref = useRef();

  useEffect(() => {
    const map = new window.google.maps.Map(ref.current, {
      center,
      zoom,
      styles: [
        {
          featureType: 'all',
          elementType: 'geometry.fill',
          stylers: [{ weight: '2.00' }]
        },
        {
          featureType: 'all',
          elementType: 'geometry.stroke',
          stylers: [{ color: '#9c9c9c' }]
        }
      ]
    });

    // Sample asset markers
    const assets = [
      { lat: 28.6139, lng: 77.2090, title: 'Vehicle AST001', type: 'vehicle', status: 'moving' },
      { lat: 28.6129, lng: 77.2295, title: 'Equipment AST002', type: 'equipment', status: 'idle' },
      { lat: 28.6169, lng: 77.2295, title: 'Vehicle AST003', type: 'vehicle', status: 'maintenance' }
    ];

    assets.forEach(asset => {
      const marker = new window.google.maps.Marker({
        position: { lat: asset.lat, lng: asset.lng },
        map,
        title: asset.title,
        icon: {
          url: asset.type === 'vehicle' ? 
            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTcgMTdIMTdWMTlIMTlWMTdIMjFWMTVIMTlWMTNIMTdWMTFIMTVWOUgxM1Y3SDExVjVIOVYzSDdWNUg1VjdIM1Y5SDFWMTFIM1YxM0gxVjE1SDNWMTdINVYxOUg3VjE3WiIgZmlsbD0iIzM0ODVGRiIvPgo8L3N2Zz4K' :
            'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjMTBCOTgxIi8+Cjwvc3ZnPgo=',
          scaledSize: new window.google.maps.Size(30, 30)
        }
      });

      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div class="p-2">
            <h3 class="font-semibold">${asset.title}</h3>
            <p class="text-sm text-gray-600">Type: ${asset.type}</p>
            <p class="text-sm">Status: <span class="px-2 py-1 rounded text-xs ${
              asset.status === 'moving' ? 'bg-green-100 text-green-800' :
              asset.status === 'idle' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }">${asset.status}</span></p>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });
    });
  }, [center, zoom]);

  return <div ref={ref} className="w-full h-96 rounded-lg" />;
};

const GoogleMapWidget = () => {
  const center = { lat: 28.6139, lng: 77.2090 }; // Delhi coordinates
  const zoom = 12;

  return (
    <Wrapper apiKey="YOUR_GOOGLE_MAPS_API_KEY" render={(status) => {
      if (status === 'LOADING') return <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">Loading map...</div>;
      if (status === 'FAILURE') return <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">Map failed to load</div>;
      return null;
    }}>
      <MapComponent center={center} zoom={zoom} />
    </Wrapper>
  );
};

export default GoogleMapWidget;