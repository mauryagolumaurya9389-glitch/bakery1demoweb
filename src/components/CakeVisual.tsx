import React, { useState } from 'react';
import type { CakeProduct } from '../types/bakery';

interface CakeVisualProps {
  image: string;
  alt: string;
  accentTone?: CakeProduct['accentTone'];
  className?: string;
  showPedestal?: boolean;
  rotationDeg?: number;
}

const TONE_BACKDROPS: Record<CakeProduct['accentTone'], string> = {
  chocolate: 'from-[#EFE6D8] via-[#E7D8C5] to-[#DFCCB4]',
  vanilla: 'from-[#FAF6EE] via-[#F2E8D8] to-[#E6D6C0]',
  strawberry: 'from-[#F8ECEA] via-[#F0D9D5] to-[#E5C4BF]',
  'red-velvet': 'from-[#F5E7E5] via-[#EAD0CE] to-[#DFB9B5]',
  floral: 'from-[#F7F1E8] via-[#EDE1D2] to-[#E2D0BC]',
};

const TONE_CAKE_LAYERS: Record<
  CakeProduct['accentTone'],
  { top: string; drip: string; body: string; crumb: string }
> = {
  chocolate: { top: '#3B2117', drip: '#26130B', body: '#4E2C1E', crumb: '#2E1810' },
  vanilla: { top: '#FAF4EA', drip: '#EFE3CE', body: '#F3E9D8', crumb: '#D9C3A3' },
  strawberry: { top: '#F5D6D8', drip: '#D96B78', body: '#F2C3C7', crumb: '#B74352' },
  'red-velvet': { top: '#FBF5EE', drip: '#EADBC8', body: '#8D242E', crumb: '#5D151C' },
  floral: { top: '#F9F3EA', drip: '#E6D6C2', body: '#EFE4D4', crumb: '#C99B8E' },
};

export function CakeVisual({
  image,
  alt,
  accentTone = 'chocolate',
  className = '',
  showPedestal = false,
  rotationDeg = 0,
}: CakeVisualProps) {
  const [imgError, setImgError] = useState(false);
  const isHiResPhoto =
    image.includes('hero-chocolate-cake') ||
    image.includes('featured-truffle') ||
    image.includes('cake-dna-slice') ||
    image.includes('stage-');

  const palette = TONE_CAKE_LAYERS[accentTone];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b ${TONE_BACKDROPS[accentTone]} ${className}`}
    >
      {!imgError && isHiResPhoto ? (
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          style={{
            transform: rotationDeg ? `rotate(${rotationDeg * 0.04}deg) scale(${1 + Math.abs(Math.sin((rotationDeg * Math.PI) / 180)) * 0.04})` : undefined,
          }}
          className="h-full w-full object-cover object-center transition-transform duration-300"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-5">
          {/* Studio artisan cake rendering paired with real photographic emblem */}
          <div
            className="relative flex flex-col items-center transition-transform duration-300"
            style={{ transform: `rotate(${rotationDeg * 0.03}deg)` }}
          >
            <svg
              viewBox="0 0 220 180"
              className="h-36 w-44 drop-shadow-[0_14px_18px_rgba(38,21,14,0.18)]"
              aria-hidden="true"
            >
              {/* Top frosting crown & curls */}
              <ellipse cx="110" cy="48" rx="68" ry="18" fill={palette.top} />
              <circle cx="80" cy="42" r="11" fill={palette.drip} />
              <circle cx="110" cy="38" r="13" fill={palette.drip} />
              <circle cx="140" cy="42" r="11" fill={palette.drip} />
              <path
                d="M96 32L110 14L124 32Z"
                fill={palette.crumb}
                opacity="0.92"
              />
              {/* Cake cylinder body */}
              <path
                d="M42 48V118C42 130 72 138 110 138C148 138 178 130 178 118V48C178 60 148 68 110 68C72 68 42 60 42 48Z"
                fill={palette.body}
              />
              {/* Satin drip */}
              <path
                d="M42 48C42 60 72 68 110 68C148 68 178 60 178 48V64C170 64 166 86 160 86C154 86 152 67 142 67C133 67 131 96 123 96C115 96 113 68 104 68C95 68 92 88 84 88C76 88 73 67 64 67C56 67 52 80 42 78V48Z"
                fill={palette.drip}
              />
              {/* Marble plate */}
              <ellipse cx="110" cy="138" rx="88" ry="16" fill="#FAF6F0" stroke="#DFD2C0" strokeWidth="1.5" />
              {showPedestal && (
                <>
                  <path d="M94 152H126L134 174H86L94 152Z" fill="#E6DCD0" />
                  <ellipse cx="110" cy="174" rx="34" ry="6" fill="#D5C6B5" />
                </>
              )}
            </svg>

            {!imgError && image && (
              <div className="mt-1 flex items-center gap-2 rounded-full border border-[#26150E]/12 bg-[#FAF6F0]/90 px-2.5 py-1 shadow-xs">
                <img
                  src={image}
                  alt={alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-5 w-5 rounded-full object-cover"
                />
                <span className="text-[11px] font-medium tracking-wide text-[#382117]">
                  Artisan Batch
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
