import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';

// Fix for default marker icon in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = new Icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'shortage' | 'surplus' | 'warehouse';
  details: string;
}

const locations: Location[] = [
  { id: '1', name: 'Chennai, Tamil Nadu', lat: 13.0827, lng: 80.2707, type: 'shortage', details: 'Severe Rice Shortage (-500 Tons)' },
  { id: '2', name: 'Mumbai, Maharashtra', lat: 19.0760, lng: 72.8777, type: 'surplus', details: 'Wheat Surplus (+1200 Tons)' },
  { id: '3', name: 'Delhi', lat: 28.6139, lng: 77.2090, type: 'warehouse', details: 'Central Distribution Hub' },
  { id: '4', name: 'Kolkata, West Bengal', lat: 22.5726, lng: 88.3639, type: 'shortage', details: 'Vegetable Shortage (-200 Tons)' },
  { id: '5', name: 'Bangalore, Karnataka', lat: 12.9716, lng: 77.5946, type: 'surplus', details: 'Dairy Surplus (+800 Liters)' },
  { id: '6', name: 'Hyderabad, Telangana', lat: 17.3850, lng: 78.4867, type: 'warehouse', details: 'Regional Storage Facility' },
  { id: '7', name: 'Ahmedabad, Gujarat', lat: 23.0225, lng: 72.5714, type: 'surplus', details: 'Cotton/Grain Surplus (+600 Tons)' },
];

const InteractiveMap = () => {
  return (
    <div className="h-full w-full rounded-xl overflow-hidden shadow-inner border border-gray-200 z-0">
      <MapContainer 
        center={[20.5937, 78.9629]} 
        zoom={5} 
        scrollWheelZoom={false} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map((loc) => (
          <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={defaultIcon}>
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-sm text-gray-800">{loc.name}</h3>
                <p className={`text-xs font-semibold mt-1 ${
                  loc.type === 'shortage' ? 'text-red-600' : 
                  loc.type === 'surplus' ? 'text-green-600' : 'text-blue-600'
                }`}>
                  {loc.type.toUpperCase()}
                </p>
                <p className="text-xs text-gray-600">{loc.details}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default InteractiveMap;
