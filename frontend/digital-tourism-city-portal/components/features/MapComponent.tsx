"use client";

import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default marker icons in Next.js
export default function MapComponent() {
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
  }, []);

  const markers = [
    { position: [-6.200000, 106.816666], name: "Taman Nasional Hutan Raya", category: "Alam" },
    { position: [-6.210000, 106.820000], name: "Keraton Kasepuhan", category: "Budaya" },
    { position: [-6.195000, 106.825000], name: "Skydeck City Tower", category: "Modern" },
  ];

  return (
    <div className="h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white relative z-10">
      <MapContainer 
        center={[-6.200000, 106.816666]} 
        zoom={13} 
        scrollWheelZoom={false} 
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <ZoomControl position="bottomright" />
        {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.position as [number, number]}>
            <Popup>
              <div className="text-center p-1">
                <span className="text-xs font-bold text-blue-500 uppercase">{marker.category}</span>
                <h3 className="font-bold text-sm mt-1 mb-2">{marker.name}</h3>
                <button className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded-md">Lihat Rute</button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
