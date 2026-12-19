import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { INDIA_MENU_PINS } from '../data/stores.js';

/**
 * Interactive miniature India store-hub map displayed inside the header's Stores mega-menu.
 */
export default function IndiaMiniMap({ onNavigate }) {
  const [hoveredCity, setHoveredCity] = useState(INDIA_MENU_PINS[0]);

  return (
    <div className="relative h-full min-h-[210px] border border-[#E5E5E5] bg-[#F8F8F6] overflow-hidden flex flex-col justify-between">
      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E5E5E5 1px, transparent 1px), linear-gradient(to bottom, #E5E5E5 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Simplified geometric India silhouette */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full p-2"
        aria-label="India store locations preview map"
      >
        <path
          d="M36 9 L45 11 L49 18 L55 24 L61 29 L68 35 L78 38 L86 41 L82 47 L75 50 L69 57 L61 65 L56 76 L51 87 L45 94 L40 89 L35 77 L28 66 L22 57 L19 48 L24 41 L30 34 L31 24 L33 16 Z"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Faint route arcs connecting hubs */}
        <path d="M40 27 Q32 42 25 58" stroke="#D4D4D4" strokeWidth="0.5" fill="none" strokeDasharray="1.5 1.5" />
        <path d="M40 27 Q55 37 71 49" stroke="#D4D4D4" strokeWidth="0.5" fill="none" strokeDasharray="1.5 1.5" />
        <path d="M25 58 Q35 63 44 67" stroke="#D4D4D4" strokeWidth="0.5" fill="none" strokeDasharray="1.5 1.5" />
        <path d="M44 67 L40 80 L52 82" stroke="#D4D4D4" strokeWidth="0.5" fill="none" strokeDasharray="1.5 1.5" />
      </svg>

      {/* Interactive Pin Buttons */}
      <div className="relative z-10 flex-1 w-full">
        {INDIA_MENU_PINS.map((pin) => {
          const active = hoveredCity?.city === pin.city;
          return (
            <Link
              key={pin.city}
              to={`/stores?city=${encodeURIComponent(pin.city)}`}
              onMouseEnter={() => setHoveredCity(pin)}
              onClick={onNavigate}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              title={`${pin.label} (${pin.count} stores)`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-200 ${
                active
                  ? 'h-5 w-5 bg-black text-white ring-4 ring-black/15 z-20'
                  : 'h-3 w-3 bg-white border-[1.8px] border-black hover:scale-125 z-10'
              }`}
            >
              {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
            </Link>
          );
        })}
      </div>

      {/* Top badge */}
      <div className="absolute top-2.5 left-2.5 z-20 bg-black text-white px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.14em]">
        Live Hub Map
      </div>

      {/* Bottom Interactive City Readout */}
      <Link
        to={`/stores?city=${encodeURIComponent(hoveredCity.city)}`}
        onClick={onNavigate}
        className="relative z-20 bg-white/95 border-t border-[#E5E5E5] px-3.5 py-2.5 flex items-center justify-between hover:bg-black hover:text-white transition-colors group"
      >
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <div className="truncate">
            <span className="text-[12.5px] font-semibold">{hoveredCity.label}</span>
            <span className="ml-1.5 text-[11px] opacity-65">{hoveredCity.count} stores</span>
          </div>
        </div>
        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
