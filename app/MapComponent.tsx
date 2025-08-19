"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapComponent() {
  return (
    <MapContainer
      center={[41.0082, 28.9784]}
      zoom={13}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer url="http://mt1.google.com/vt?lyrs=m&x={x}&y={y}&z={z}" />

      <Marker position={[41.0082, 28.9784]}>
        <Popup>İstanbul</Popup>
      </Marker>
    </MapContainer>
  );
}
