import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';

// Fix for default Leaflet icon not finding images in React/Vite
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons could be added here if needed, but default is fine for now

const MOCK_LOCATIONS = {
    farm: { lat: 18.5204, lng: 73.8567, name: "My Farm (Pune)" }, // Pune coordinates
    markets: [
        { id: 1, lat: 18.5314, lng: 73.8446, name: "Shivaji Market", price: 22, distance: "2.5 km", time: "10 min" },
        { id: 2, lat: 18.5074, lng: 73.8077, name: "Kothrud Mandi", price: 25, distance: "5.8 km", time: "20 min", best: true },
        { id: 3, lat: 18.5590, lng: 73.7868, name: "Aundh Agro Center", price: 19, distance: "8.2 km", time: "30 min" },
    ]
};

const AgriMap = () => {
    return (
        <div className="card" style={{ padding: '0', overflow: 'hidden', height: '450px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', background: 'white', zIndex: 10 }}>
                <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Navigation size={24} className="text-gradient" />
                    Live Market Logistics
                </h2>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontSize: '0.9rem', color: '#64748b' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <div style={{ width: '10px', height: '10px', background: '#3b82f6', borderRadius: '50%' }}></div> My Farm
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <div style={{ width: '10px', height: '10px', background: '#22c55e', borderRadius: '50%' }}></div> Best Price
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <div style={{ width: '10px', height: '10px', background: '#94a3b8', borderRadius: '50%' }}></div> Standard Market
                    </span>
                </div>
            </div>

            <div style={{ flex: 1, position: 'relative' }}>
                <MapContainer center={[MOCK_LOCATIONS.farm.lat, MOCK_LOCATIONS.farm.lng]} zoom={12} style={{ height: '100%', width: '100%' }}>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {/* My Farm Marker */}
                    <Marker position={[MOCK_LOCATIONS.farm.lat, MOCK_LOCATIONS.farm.lng]}>
                        <Popup>
                            <strong>🏠 My Farm</strong><br />
                            Stored: Tomatoes (500kg)
                        </Popup>
                    </Marker>

                    {/* Market Markers */}
                    {MOCK_LOCATIONS.markets.map(market => (
                        <Marker key={market.id} position={[market.lat, market.lng]}>
                            <Popup>
                                <div style={{ minWidth: '150px' }}>
                                    <strong style={{ fontSize: '1.1rem' }}>{market.name}</strong>
                                    <div style={{ margin: '0.5rem 0', padding: '0.25rem', background: market.best ? '#dcfce7' : '#f1f5f9', borderRadius: '4px', textAlign: 'center' }}>
                                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Current Price:</span><br />
                                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: market.best ? '#166534' : '#0f172a' }}>
                                            ₹{market.price}/kg
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#64748b' }}>
                                        <span>🚗 {market.time}</span>
                                        <span>📏 {market.distance}</span>
                                    </div>
                                    {market.best && (
                                        <button style={{
                                            width: '100%', marginTop: '0.5rem',
                                            background: '#22c55e', color: 'white', border: 'none',
                                            padding: '0.25rem', borderRadius: '4px', cursor: 'pointer'
                                        }}>
                                            Start Navigation
                                        </button>
                                    )}
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default AgriMap;
