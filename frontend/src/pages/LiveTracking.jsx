import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet's default icon path issues
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const LiveTracking = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [position, setPosition] = useState([12.9716, 77.5946]); // Default Bangalore
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setConnected(true);
      newSocket.emit('join_tracking', bookingId);
      console.log('Joined tracking room:', bookingId);
    });

    newSocket.on('receive_location', (data) => {
      console.log('Received location:', data);
      setPosition([data.lat, data.lng]);
    });

    return () => newSocket.close();
  }, [bookingId]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center bg-surface/80 p-4 rounded-xl border border-white/10 glass-card">
        <div>
          <h2 className="text-2xl font-bold">Live Tracking</h2>
          <p className="text-sm text-text-muted mt-1">Booking ID: {bookingId}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${connected ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${connected ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            </span>
            <span className="text-sm font-medium">{connected ? 'Live Sync Active' : 'Connecting...'}</span>
          </div>
          <button onClick={() => navigate('/dashboard')} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded transition-colors text-sm font-bold border border-white/10">
            Back to Dashboard
          </button>
        </div>
      </div>

      <div className="w-full h-[60vh] rounded-xl overflow-hidden shadow-2xl glass-card border border-white/10 p-1">
        <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              Vehicle current location <br /> Auto-updating.
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default LiveTracking;
