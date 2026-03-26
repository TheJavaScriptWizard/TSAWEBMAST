import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import type { Resource } from '../types';
import L from 'leaflet';
import { MapPin } from 'lucide-react';
import { renderToString } from 'react-dom/server';

const createCustomIcon = (category: string) => {
  let colorClass = 'text-ocean-500'; 
  if (category === 'Environmental Stewardship & Resilience') colorClass = 'text-seafoam-green';
  if (category === 'Educational & Youth Excellence') colorClass = 'text-purple-400';
  if (category === 'Municipal Hub & Events') colorClass = 'text-yellow-400';

  const html = renderToString(<MapPin className={`w-8 h-8 ${colorClass} drop-shadow-md`} />);
  
  return L.divIcon({
    html,
    className: 'custom-leaflet-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

interface MapProps {
  resources: Resource[];
}

const Map = ({ resources }: MapProps) => {
  const center: [number, number] = [28.1764, -80.5925];

  return (
    <div className="h-[400px] md:h-[500px] w-full mt-10 rounded-2xl overflow-hidden glass p-2 relative z-0">
      <MapContainer 
        center={center} 
        zoom={14} 
        scrollWheelZoom={false}
        className="h-full w-full rounded-xl"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {resources.map((resource) => (
          (resource.latitude && resource.longitude) && (
            <Marker 
              key={resource.id} 
              position={[resource.latitude, resource.longitude]}
              icon={createCustomIcon(resource.category)}
            >
              <Popup className="custom-popup">
                <div className="p-1">
                  <span className="text-xs uppercase tracking-wider font-bold text-ocean-500 block mb-1">{resource.category}</span>
                  <h4 className="font-display font-bold text-lg mb-2">{resource.name}</h4>
                  <Link 
                    to={`/resource/${resource.id}`}
                    className="text-xs text-ocean-400 hover:text-ocean-100 underline decoration-ocean-700 underline-offset-2"
                  >
                    Learn More
                  </Link>
                </div>
              </Popup>
            </Marker>
          )
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;
