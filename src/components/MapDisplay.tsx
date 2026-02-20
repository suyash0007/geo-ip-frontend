
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { GeoData } from '../types';

// Fix for default Leaflet marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapDisplayProps {
  geoData: GeoData | null;
  loading: boolean;
}

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, 13);
  return null;
}

const MapDisplay: React.FC<MapDisplayProps> = ({ geoData, loading }) => {
  const getPosition = (): [number, number] => {
    if (geoData && geoData.loc) {
      const [lat, lng] = geoData.loc.split(',').map(Number);
      return [lat, lng];
    }
    return [51.505, -0.09]; // Default fallback
  };

  const position = getPosition();

  return (
    <div className="w-full lg:w-2/3 h-[500px] lg:h-auto bg-slate-200 rounded-xl shadow-md shadow-slate-200/50 overflow-hidden relative z-0">
      {!loading && geoData ? (
        <MapContainer 
          center={position} 
          zoom={13} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
        >
          <ChangeView center={position} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              {geoData.city}, {geoData.region} <br /> {geoData.ip}
            </Popup>
          </Marker>
        </MapContainer>
      ) : (
        <div className="flex h-full items-center justify-center text-slate-500">
          {loading ? 'Loading Map...' : 'Map unavailable'}
        </div>
      )}
    </div>
  );
};

export default MapDisplay;
