"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
// @ts-expect-error -- CSS import
import "leaflet/dist/leaflet.css";
import { Circuit } from "@/data/circuits";

// Custom F1 marker icon
const f1Icon = new L.DivIcon({
  html: `<div class="f1-marker">
    <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z" fill="#E10600"/>
      <circle cx="14" cy="14" r="7" fill="white"/>
      <text x="14" y="18" text-anchor="middle" fill="#E10600" font-weight="bold" font-size="11" font-family="Arial">F1</text>
    </svg>
  </div>`,
  className: "f1-div-icon",
  iconSize: [28, 36],
  iconAnchor: [14, 36],
  popupAnchor: [0, -36],
});

interface CircuitMapProps {
  circuits: Circuit[];
  selectedCircuit: Circuit | null;
  onCircuitSelect: (circuit: Circuit) => void;
}

export default function CircuitMap({
  circuits,
  selectedCircuit,
  onCircuitSelect,
}: CircuitMapProps) {
  const [map, setMap] = useState<L.Map | null>(null);

  useEffect(() => {
    if (map && selectedCircuit) {
      map.flyTo([selectedCircuit.lat, selectedCircuit.lng], 8, {
        duration: 1.5,
      });
    }
  }, [map, selectedCircuit]);

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      minZoom={2}
      className="h-full w-full rounded-xl"
      ref={setMap}
      style={{ background: "#1a1a2e" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &bull; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {circuits.map((circuit) => (
        <Marker
          key={circuit.id}
          position={[circuit.lat, circuit.lng]}
          icon={f1Icon}
          eventHandlers={{
            click: () => onCircuitSelect(circuit),
          }}
        >
          <Popup>
            <div className="min-w-[200px] p-1">
              <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                Round {circuit.round}
              </p>
              <h3 className="mt-1 text-sm font-bold text-gray-900">
                {circuit.name}
              </h3>
              <p className="text-xs text-gray-600">
                {circuit.location}, {circuit.country}
              </p>
              <div className="mt-2 flex gap-3 text-xs text-gray-500">
                <span>📅 {circuit.date}</span>
              </div>
              <div className="mt-1 flex gap-3 text-xs text-gray-500">
                <span>🏁 {circuit.laps} laps</span>
                <span>📏 {circuit.circuitLength}</span>
              </div>
              <div className="mt-1 text-xs text-gray-400">
                📍 {circuit.lat.toFixed(4)}, {circuit.lng.toFixed(4)}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
