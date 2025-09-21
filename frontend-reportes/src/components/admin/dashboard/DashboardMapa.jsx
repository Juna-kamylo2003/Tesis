import React from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import L from 'leaflet';

const HeatLayer = ({ puntos }) => {
  const map = useMap();
  React.useEffect(() => {
    if (!puntos || !puntos.length) return;
    map.eachLayer(layer => {
      if (layer.options && layer.options.radius) map.removeLayer(layer);
    });
    // Gradiente: poco amarillo, naranja, mucho rojo
    const gradient = {
      0.1: '#fffde7',    // amarillo claro
      0.3: '#ffe082',    // amarillo
      0.5: '#ff9800',    // naranja
      0.7: '#ff5722',    // naranja fuerte
      0.85: '#f44336',   // rojo
      1.0: '#b71c1c'     // rojo intenso
    };
    const heat = L.heatLayer(
      puntos.map(p => [p.latitud, p.longitud, p.total || 1]),
      { radius: 35, blur: 12, maxZoom: 17, gradient }
    ).addTo(map);
    return () => {
      map.removeLayer(heat);
    };
  }, [puntos, map]);
  return null;
};

const DashboardMapa = ({ mapaCalor }) => {
  const center = [3.45, -76.53];
  return (
    <div style={{ width: '100%', height: '400px', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 4px 18px rgba(255,87,34,0.08)' }}>
      <MapContainer
        center={center}
        zoom={13}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <HeatLayer puntos={mapaCalor} />
      </MapContainer>
    </div>
  );
};

export default DashboardMapa;