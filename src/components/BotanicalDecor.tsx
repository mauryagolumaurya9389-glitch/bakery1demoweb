import React from 'react';

export function BotanicalSketch({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const strokeColor = light ? 'rgba(245, 239, 230, 0.14)' : 'rgba(56, 33, 23, 0.14)';
  return (
    <svg
      viewBox="0 0 240 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M35 235C65 185 110 135 168 92"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M95 162C74 150 64 128 74 108C94 114 106 135 95 162Z"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <path
        d="M126 132C150 128 172 140 176 160C156 166 136 156 126 132Z"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <path
        d="M168 92C156 76 158 54 176 42C194 54 196 76 168 92Z"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <circle cx="176" cy="40" r="14" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" />
      <path
        d="M188 78C204 72 220 78 226 94C212 102 196 96 188 78Z"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <path
        d="M62 198C44 194 30 180 28 162C46 164 58 178 62 198Z"
        stroke={strokeColor}
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function HandwrittenArrow({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        d="M8 6C24 8 42 18 52 34"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M44 33L53 35L52 25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QualityStampSeal({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-36 w-36 items-center justify-center rounded-full border border-[#26150E]/25 bg-[#FAF6F0]/70 p-4 text-center shadow-sm ${className}`}
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#26150E]/20 px-2">
        <span className="font-script text-lg leading-tight text-[#26150E]">
          Real Ingredients.
        </span>
        <span className="font-script text-lg leading-tight text-[#26150E]">
          Better Moments.
        </span>
        <svg
          viewBox="0 0 24 22"
          fill="none"
          aria-hidden="true"
          className="mt-1.5 h-4 w-4 text-[#A67B4D]"
        >
          <path
            d="M12 20S3 14.2 3 7.8C3 4.9 5.2 2.8 7.9 2.8C9.6 2.8 11.1 3.7 12 5C12.9 3.7 14.4 2.8 16.1 2.8C18.8 2.8 21 4.9 21 7.8C21 14.2 12 20 12 20Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
