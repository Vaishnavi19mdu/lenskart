import { useState, useEffect } from 'react';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import {
  FRAME_SHAPES,
  FRAME_MATERIALS,
  FRAME_COLOURS,
  FRAME_BRANDS,
  FRAME_TYPES,
  GENDERS,
  FRAME_SIZES,
} from '../data/products.js';

const PRICE_RANGES = [
  { id: 'under-1500', label: 'Under ₹1,500', min: 0, max: 1499 },
  { id: '1500-2500', label: '₹1,500 – ₹2,500', min: 1500, max: 2500 },
  { id: '2501-3500', label: '₹2,501 – ₹3,500', min: 2501, max: 3500 },
  { id: 'above-3500', label: 'Above ₹3,500', min: 3501, max: 999999 },
];

export { PRICE_RANGES };

export default function ProductFilters({ isOpen, onClose, filters, onApply, onReset }) {
  const [draft, setDraft] = useState(filters);
  const [openSections, setOpenSections] = useState({
    price: true,
    gender: true,
    shape: true,
    material: false,
    colour: false,
    brand: false,
    frameType: false,
    size: false,
  });

  useEffect(() => {
    if (isOpen) {
      setDraft(filters);
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    return undefined;
  }, [isOpen, filters]);

  if (!isOpen) return null;

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleMulti = (key, value) => {
    setDraft((prev) => {
      const list = prev[key] || [];
      return {
        ...prev,
        [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value],
      };
    });
  };

  const renderSection = (key, title, options, isPrice = false) => {
    const expanded = openSections[key];
    const selected = draft[key] || [];
    return (
      <div key={key} className="border-b border-[#E5E5E5]">
        <button
          type="button"
          onClick={() => toggleSection(key)}
          className="w-full py-4 flex items-center justify-between text-left"
        >
          <span className="text-[13.5px] font-medium text-[#111111]">
            {title}
            {selected.length > 0 && (
              <span className="ml-2 text-[11px] font-semibold bg-black text-white px-1.5 py-0.5">
                {selected.length}
              </span>
            )}
          </span>
          {expanded ? <ChevronUp className="w-4 h-4 text-[#666666]" /> : <ChevronDown className="w-4 h-4 text-[#666666]" />}
        </button>

        {expanded && (
          <div className="pb-4 grid grid-cols-2 gap-2">
            {options.map((opt) => {
              const value = isPrice ? opt.id : opt;
              const label = isPrice ? opt.label : opt;
              const checked = selected.includes(value);
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => toggleMulti(key, value)}
                  className={`px-3 py-2 text-left text-[12.5px] border transition-colors ${
                    checked
                      ? 'border-black bg-black text-white font-medium'
                      : 'border-[#E5E5E5] bg-white text-[#111111] hover:border-black'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <div className="fixed inset-0 bg-black/45 animate-fade-in" onClick={onClose} aria-hidden="true" />
      <aside
        className="relative z-10 w-full max-w-[420px] bg-white h-full flex flex-col shadow-2xl animate-drawer-right"
        role="dialog"
        aria-modal="true"
        aria-label="Filter products"
      >
        <div className="flex items-center justify-between px-6 h-[68px] border-b border-[#E5E5E5]">
          <div>
            <h2 className="font-editorial text-2xl text-[#111111]">Filters</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close filters" className="p-2 -mr-2 hover:bg-[#F5F5F5]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {renderSection('price', 'Price', PRICE_RANGES, true)}
          {renderSection('gender', 'Gender', GENDERS)}
          {renderSection('shape', 'Shape & Style', FRAME_SHAPES)}
          {renderSection('size', 'Frame Size', FRAME_SIZES)}
          {renderSection('brand', 'Brand', FRAME_BRANDS)}
          {renderSection('colour', 'Frame Color', FRAME_COLOURS)}
          {renderSection('frameType', 'Frame Type', FRAME_TYPES)}
          {renderSection('material', 'Material', FRAME_MATERIALS)}
        </div>

        <div className="p-5 border-t border-[#E5E5E5] bg-white grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="border border-black py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-[#F5F5F5] transition-colors"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
            className="bg-black text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.1em] hover:bg-neutral-800 transition-colors"
          >
            Apply
          </button>
        </div>
      </aside>
    </div>
  );
}
