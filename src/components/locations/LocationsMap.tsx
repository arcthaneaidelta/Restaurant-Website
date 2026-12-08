import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { RestaurantLocation } from '../../data/locations';

interface LocationsMapProps {
  locations: RestaurantLocation[];
  selectedSlug: string | null;
  onSelectLocation: (slug: string) => void;
  heightClassName?: string;
  singleZoom?: number;
}

export const LocationsMap: React.FC<LocationsMapProps> = ({
  locations,
  selectedSlug,
  onSelectLocation,
  heightClassName = 'h-[420px] sm:h-[500px]',
  singleZoom,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const [tileWarning, setTileWarning] = useState(false);

  const createOliveMarkerIcon = (isSelected: boolean) =>
    L.divIcon({
      className: 'hearth-map-marker',
      iconSize: [34, 42],
      iconAnchor: [17, 40],
      popupAnchor: [0, -38],
      html: `
        <div style="display:flex;flex-direction:column;align-items:center;">
          <div style="
            width:${isSelected ? '32px' : '26px'};
            height:${isSelected ? '32px' : '26px'};
            border-radius:9999px;
            background:${isSelected ? '#B8795D' : '#59664D'};
            border:2.5px solid #F7F5EF;
            box-shadow:0 6px 14px rgba(41,44,39,0.28);
            display:flex;
            align-items:center;
            justify-content:center;
            transition:all 0.2s ease;
          ">
            <div style="width:7px;height:7px;border-radius:9999px;background:#F7F5EF;"></div>
          </div>
        </div>
      `,
    });

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialCenter: [number, number] =
      locations.length === 1 ? locations[0].coordinates : [48.2, -94.5];
    const initialZoom =
      singleZoom ?? (locations.length === 1 ? 14 : 4);

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const tileLayer = L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19,
      }
    );

    let tileErrors = 0;
    tileLayer.on('tileerror', () => {
      tileErrors += 1;
      if (tileErrors >= 3) {
        setTileWarning(true);
      }
    });

    tileLayer.addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    if (locations.length === 0) return;

    const bounds = L.latLngBounds([]);

    locations.forEach((loc) => {
      const isSelected = loc.slug === selectedSlug;
      const marker = L.marker(loc.coordinates, {
        icon: createOliveMarkerIcon(isSelected),
        title: `${loc.name} (${loc.city})`,
      }).addTo(map);

      marker.on('click', () => {
        onSelectLocation(loc.slug);
      });

      markersRef.current[loc.slug] = marker;
      bounds.extend(loc.coordinates);
    });

    if (selectedSlug) {
      const target = locations.find((l) => l.slug === selectedSlug);
      if (target) {
        map.flyTo(target.coordinates, singleZoom ?? Math.max(map.getZoom(), 11), {
          duration: 0.7,
        });
        return;
      }
    }

    if (locations.length === 1) {
      map.setView(locations[0].coordinates, singleZoom ?? 14);
    } else if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [48, 48], maxZoom: 11 });
    }
  }, [locations, selectedSlug, onSelectLocation, singleZoom]);

  return (
    <div className="relative border border-stone bg-linen overflow-hidden">
      <div ref={containerRef} className={`w-full z-10 ${heightClassName}`} />
      {tileWarning && (
        <div className="absolute bottom-3 left-3 z-20 bg-ivory/95 border border-stone px-3.5 py-2 text-[11px] text-muted max-w-xs">
          External map tiles are currently unreachable; interactive demonstration coordinate pins remain active.
        </div>
      )}
    </div>
  );
};
