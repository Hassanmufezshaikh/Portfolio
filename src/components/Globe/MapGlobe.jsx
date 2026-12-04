"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import styles from "./MapGlobe.module.css";

/* CARTO light basemap (no labels) — same family vishwas.tech uses, no API key. */
const STYLE_URL =
  "https://basemaps.cartocdn.com/gl/positron-nolabels-gl-style/style.json";

/* Interpolate a great-circle path so routes hug the sphere instead of
   cutting straight through it. Returns [lng, lat] pairs. */
function greatCircle([lng1, lat1], [lng2, lat2], steps = 64) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const f1 = toRad(lat1);
  const l1 = toRad(lng1);
  const f2 = toRad(lat2);
  const l2 = toRad(lng2);

  const x1 = Math.cos(f1) * Math.cos(l1);
  const y1 = Math.cos(f1) * Math.sin(l1);
  const z1 = Math.sin(f1);
  const x2 = Math.cos(f2) * Math.cos(l2);
  const y2 = Math.cos(f2) * Math.sin(l2);
  const z2 = Math.sin(f2);

  const dot = Math.min(1, Math.max(-1, x1 * x2 + y1 * y2 + z1 * z2));
  const omega = Math.acos(dot);
  if (omega === 0) return [[lng1, lat1], [lng2, lat2]];
  const sinO = Math.sin(omega);

  const coords = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = Math.sin((1 - t) * omega) / sinO;
    const b = Math.sin(t * omega) / sinO;
    const x = a * x1 + b * x2;
    const y = a * y1 + b * y2;
    const z = a * z1 + b * z2;
    coords.push([
      toDeg(Math.atan2(y, x)),
      toDeg(Math.atan2(z, Math.hypot(x, y))),
    ]);
  }
  return coords;
}

export default function MapGlobe({
  locations = [],
  arcs = [],
  accentColor = "#e87040",
  /* Where to settle after the intro — defaults to the Indian subcontinent. */
  center = [80, 22],
  zoom = 2.6,
  /* Zoom the intro animation starts from (lower = more zoomed out). */
  introZoom = 1.2,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: STYLE_URL,
      center,
      zoom: introZoom,
      attributionControl: { compact: true },
      scrollZoom: false, // let the page (Lenis) own vertical scroll
    });
    mapRef.current = map;

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right",
    );

    const locMap = {};
    locations.forEach((loc) => {
      locMap[loc.id] = loc;
    });

    map.on("style.load", () => {
      map.setProjection({ type: "globe" });

      // Intro reveal: start zoomed out, then fly in to feature the region.
      map.flyTo({ center, zoom, duration: 4200, essential: true });

      // Travel routes as great-circle lines.
      const features = arcs
        .map((arc) => {
          const from = locMap[arc.from];
          const to = locMap[arc.to];
          if (!from || !to) return null;
          return {
            type: "Feature",
            geometry: {
              type: "LineString",
              coordinates: greatCircle(
                [from.lng, from.lat],
                [to.lng, to.lat],
              ),
            },
          };
        })
        .filter(Boolean);

      map.addSource("routes", {
        type: "geojson",
        data: { type: "FeatureCollection", features },
      });
      map.addLayer({
        id: "routes",
        type: "line",
        source: "routes",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": accentColor,
          "line-width": 1.6,
          "line-opacity": 0.85,
        },
      });
    });

    // Markers with popups linking to each place's page.
    locations.forEach((loc) => {
      const el = document.createElement("div");
      el.className = styles.marker;
      el.style.setProperty("--marker-color", accentColor);
      el.setAttribute("aria-label", loc.label);

      const popup = new maplibregl.Popup({
        offset: 14,
        closeButton: false,
      }).setHTML(`<a href="/travel/${loc.id}">${loc.label}</a>`);

      new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat([loc.lng, loc.lat])
        .setPopup(popup)
        .addTo(map);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={containerRef} className={styles.mapRoot} />;
}
