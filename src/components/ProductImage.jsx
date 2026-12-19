import { useState } from 'react';

/**
 * Displays product or editorial imagery with a clean geometric eyewear SVG fallback
 * if an external CDN image fails to load.
 */
export default function ProductImage({
  src,
  alt,
  className = '',
  mode = 'contain',
  fallbackLabel = '',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F5F5F5] text-neutral-400 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 120 48" className="w-24 h-10 opacity-45" fill="none" stroke="currentColor" strokeWidth="2.5">
          <rect x="8" y="10" width="40" height="28" rx="6" />
          <rect x="72" y="10" width="40" height="28" rx="6" />
          <path d="M48 22 C54 16, 66 16, 72 22" />
          <path d="M2 16 L8 18" />
          <path d="M112 18 L118 16" />
        </svg>
        {fallbackLabel && (
          <span className="mt-2 px-3 text-center text-[11px] uppercase tracking-wider text-neutral-500">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${mode === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  );
}
