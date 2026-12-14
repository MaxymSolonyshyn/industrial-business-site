"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "../../../public/leaflet/marker-icon.png";
import markerIcon2x from "../../../public/leaflet/marker-icon-2x.png";
import markerShadow from "../../../public/leaflet/marker-shadow.png";

delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x.src,
    iconUrl: markerIcon.src,
    shadowUrl: markerShadow.src,
});

export default function Map() {
    return (
        <MapContainer
            center={[45.4642, 9.19]}
            zoom={16}
            className="w-full h-full rounded-[0.888vw] shadow-[0_4px_8px_#00000030] mobile:rounded-none mobile:shadow-none"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[45.4642, 9.19]}>
                <Popup>
                    Via Esempio, 1<br />
                    20121 Milano MI
                </Popup>
            </Marker>
        </MapContainer>
    );
}