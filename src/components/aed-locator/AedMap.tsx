"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import { countries, distanceKm, type Center, type Country, type Device, type Language } from "./locator-data";
import { mapCopy } from "./locator-copy";

type Library = typeof import("leaflet");
type MapState = { L: Library; map: LeafletMap };

export function deviceName(point: Device, language: Language) {
  return point.name || mapCopy[language].device;
}

export function deviceHref(point: Device) {
  return `https://www.openstreetmap.org/${point.id}`;
}

function popupContent(point: Device, language: Language) {
  const copy = mapCopy[language];
  const popup = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = deviceName(point, language);
  popup.append(title);
  const lines = [point.address, point.location, copy[point.access], point.hours && `${copy.hours} · ${point.hours}`];
  for (const text of lines) {
    if (!text) continue;
    const row = document.createElement("p");
    row.textContent = text;
    popup.append(row);
  }
  const link = document.createElement("a");
  link.href = deviceHref(point);
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = copy.mapLink;
  popup.append(link);
  return popup;
}

interface Props {
  country: Country;
  language: Language;
  points: Device[];
  center: Center | null;
  radius: number;
  view: number;
  selected: Device | null;
  onViewport: (points: Device[] | null) => void;
}

export default function AedMap({ country, language, points, center, radius, view, selected, onViewport }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<MapState>();
  const [mapError, setMapError] = useState(false);
  const [tilesError, setTilesError] = useState(false);
  const copy = mapCopy[language];

  useEffect(() => {
    let active = true;
    let instance: LeafletMap | undefined;
    let observer: ResizeObserver | undefined;
    import("leaflet").then((L) => {
      if (!active || !container.current) return;
      const element = container.current;
      const map = L.map(element, { preferCanvas: true, scrollWheelZoom: false, minZoom: 6, maxZoom: 19 });
      instance = map;
      map.fitBounds(countries[country].bounds, { padding: [16, 16] });
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxNativeZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).on("tileerror", () => setTilesError(true)).on("tileload", () => setTilesError(false)).addTo(map);
      observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
      observer.observe(element);
      setState({ L, map });
    }).catch(() => {
      if (active) setMapError(true);
    });
    return () => {
      active = false;
      observer?.disconnect();
      instance?.remove();
    };
  }, [country]);

  useEffect(() => {
    if (!state) return;
    const { L, map } = state;
    map.closePopup();
    if (!center) {
      map.fitBounds(countries[country].bounds, { padding: [16, 16] });
      return;
    }
    const [lat, lon] = center.coords;
    const dy = radius / 111;
    const dx = dy / Math.max(0.15, Math.cos((lat * Math.PI) / 180));
    map.fitBounds([[lat - dy, lon - dx], [lat + dy, lon + dx]], { maxZoom: 15, padding: [12, 12] });
    const tooltip = document.createElement("span");
    tooltip.textContent = center.label;
    const origin = L.circleMarker(center.coords, { radius: 6, weight: 2, color: "#fff", fillColor: "#2563eb", fillOpacity: 1 })
      .bindTooltip(tooltip).addTo(map);
    return () => { origin.remove(); };
  }, [state, country, center, radius, view]);

  useEffect(() => {
    if (!state) return;
    const { L, map } = state;
    const markers = L.layerGroup().addTo(map);

    function renderMarkers() {
      markers.clearLayers();
      const zoom = map.getZoom();
      const viewport = map.getBounds();
      const bounds = viewport.pad(0.15);
      const viewCenter = map.getCenter();
      if (!center && zoom >= 10) {
        const visible = points.filter(({ lat, lon }) => viewport.contains([lat, lon]))
          .map((point) => ({ point, distance: distanceKm([viewCenter.lat, viewCenter.lng], point) }))
          .sort((a, b) => a.distance - b.distance);
        onViewport(visible.map(({ point }) => point));
      } else {
        onViewport(null);
      }
      const groups = new Map<string, Device[]>();
      for (const point of points) {
        if (!bounds.contains([point.lat, point.lon])) continue;
        const pixel = map.project([point.lat, point.lon], zoom);
        const size = zoom <= 9 ? 76 : 58;
        const group = zoom >= 15 ? point.id : `${Math.floor(pixel.x / size)}:${Math.floor(pixel.y / size)}`;
        const existing = groups.get(group);
        if (existing) existing.push(point);
        else groups.set(group, [point]);
      }

      for (const group of groups.values()) {
        if (group.length === 1) {
          const [point] = group;
          L.circleMarker([point.lat, point.lon], {
            radius: 6, weight: 2, color: "#fff", fillColor: point.hours === "24/7" ? "#08755c" : "#b91814", fillOpacity: 1,
          }).bindPopup(() => popupContent(point, language)).addTo(markers);
          continue;
        }
        const bounds = L.latLngBounds(group.map(({ lat, lon }) => [lat, lon]));
        L.marker(bounds.getCenter(), {
          title: `${copy.devices} · ${group.length}`,
          icon: L.divIcon({ className: "aed-cluster", html: String(group.length), iconSize: [38, 38] }),
        }).on("click", () => map.fitBounds(bounds.pad(0.2), { maxZoom: 16, padding: [42, 42] })).addTo(markers);
      }
    }

    map.on("moveend", renderMarkers);
    renderMarkers();
    return () => {
      map.off("moveend", renderMarkers);
      markers.remove();
    };
  }, [state, language, points, copy.devices, center, onViewport]);

  useEffect(() => {
    if (!state) return;
    const { L, map } = state;
    if (!selected) {
      map.closePopup();
      return;
    }
    map.setView([selected.lat, selected.lon], Math.max(map.getZoom(), 15));
    L.popup().setLatLng([selected.lat, selected.lon]).setContent(popupContent(selected, language)).openOn(map);
  }, [state, selected, language, points]);

  return (
    <section className="aed-map-panel" aria-label={copy.map}>
      <div ref={container} className="aed-map-canvas" aria-label={copy.map} />
      {tilesError && <p className="aed-map-warning" role="status">{copy.tilesError}</p>}
      {mapError && <p className="aed-map-warning" role="alert">{copy.tilesError}</p>}
    </section>
  );
}
