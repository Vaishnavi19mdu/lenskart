import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function createPinIcon(isActive) {
  return L.divIcon({
    className: 'lk-map-pin-wrapper',
    html: `<div style="
      width: ${isActive ? 34 : 26}px;
      height: ${isActive ? 34 : 26}px;
      background: ${isActive ? '#000000' : '#FFFFFF'};
      color: ${isActive ? '#FFFFFF' : '#111111'};
      border: 2px solid #000000;
      border-radius: 9999px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 14px rgba(0,0,0,${isActive ? 0.32 : 0.18});
      transition: transform 0.2s ease;
      transform: ${isActive ? 'scale(1.12)' : 'scale(1)'};
    ">
      <svg width="${isActive ? 16 : 12}" height="${isActive ? 16 : 12}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
    </div>`,
    iconSize: [isActive ? 34 : 26, isActive ? 34 : 26],
    iconAnchor: [isActive ? 17 : 13, isActive ? 17 : 13],
    popupAnchor: [0, -16],
  });
}

export default function StoreMap({
  stores,
  selectedStore,
  onSelectStore,
  onBookStore,
  cityView,
  heightClass = 'h-[440px] lg:h-[580px]',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: [13.0827, 80.2707],
      zoom: 12,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    // Standard OpenStreetMap tiles — no API key required
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Sync markers whenever filtered stores or selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    Object.values(markersRef.current).forEach((m) => m.remove());
    markersRef.current = {};

    stores.forEach((store) => {
      const isActive = selectedStore?.id === store.id;
      const marker = L.marker([store.lat, store.lng], {
        icon: createPinIcon(isActive),
        zIndexOffset: isActive ? 500 : 100,
      }).addTo(map);

      const popupEl = document.createElement('div');
      popupEl.style.fontFamily = 'var(--font-sans)';
      popupEl.style.minWidth = '210px';
      popupEl.innerHTML = `
        <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:#666;margin-bottom:4px;">${store.tag} · ${store.city}</div>
        <div style="font-size:14px;font-weight:600;color:#111;line-height:1.3;">${store.name}</div>
        <div style="font-size:11.5px;color:#555;margin-top:4px;line-height:1.4;">${store.hours}</div>
        <div style="margin-top:10px;display:flex;gap:6px;">
          <button data-book="${store.id}" style="flex:1;background:#000;color:#fff;border:none;padding:7px 10px;font-size:10.5px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;cursor:pointer;">Book Eye Test</button>
          <a href="https://www.google.com/maps/search/?api=1&query=${store.lat},${store.lng}" target="_blank" rel="noreferrer" style="border:1px solid #000;color:#000;padding:6px 9px;font-size:10.5px;font-weight:600;text-transform:uppercase;text-decoration:none;">Map</a>
        </div>
      `;

      const bookBtn = popupEl.querySelector(`[data-book="${store.id}"]`);
      if (bookBtn && onBookStore) {
        bookBtn.addEventListener('click', () => onBookStore(store));
      }

      marker.bindPopup(popupEl, { closeButton: true, maxWidth: 260 });
      marker.on('click', () => {
        if (onSelectStore) onSelectStore(store);
      });

      markersRef.current[store.id] = marker;
    });
  }, [stores, selectedStore, onSelectStore, onBookStore]);

  // Smooth pan/zoom when selecting a store
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedStore) return;
    map.flyTo([selectedStore.lat, selectedStore.lng], 13, { duration: 0.7 });
    const marker = markersRef.current[selectedStore.id];
    if (marker) {
      window.setTimeout(() => marker.openPopup(), 350);
    }
  }, [selectedStore]);

  // Pan/zoom when switching city filter with no specific store chosen
  useEffect(() => {
    const map = mapRef.current;
    if (!map || selectedStore || !cityView) return;
    if (cityView.id === 'All') {
      map.flyTo([13.0827, 80.2707], 12, { duration: 0.6 });
    } else {
      map.flyTo([cityView.lat, cityView.lng], cityView.zoom, { duration: 0.65 });
    }
  }, [cityView, selectedStore]);

  return (
    <div className={`relative w-full border border-[#E5E5E5] bg-[#F5F5F5] overflow-hidden ${heightClass}`}>
      <div ref={containerRef} className="h-full w-full z-10" />
      <div className="pointer-events-none absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-sm border border-[#E5E5E5] px-3 py-1.5 text-[11px] font-medium text-[#111111] shadow-sm">
        Showing <strong>{stores.length}</strong> store{stores.length === 1 ? '' : 's'}
      </div>
    </div>
  );
}
