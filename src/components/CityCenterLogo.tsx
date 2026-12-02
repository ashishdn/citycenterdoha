import React from 'react';

interface CityCenterLogoProps {
  className?: string;
  compact?: boolean;
}

export const CityCenterLogo: React.FC<CityCenterLogoProps> = ({
  className = '',
  compact = false,
}) => {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={compact ? `w-8 h-6 ${className}` : `w-11 h-8 ${className}`}
      aria-hidden="true"
    >
      {/* Golden Doha Skyline Towers derived from official City Center Doha mark */}
      <rect x="20" y="13" width="4" height="17" rx="0.5" fill="#C9933B" />
      <rect x="25.5" y="7" width="5" height="23" rx="0.5" fill="#DFB464" />
      <rect x="32" y="10" width="4.5" height="20" rx="0.5" fill="#C9933B" />
      <rect x="38" y="15" width="4" height="15" rx="0.5" fill="#B57E28" />
      <rect x="14.5" y="18" width="4" height="12" rx="0.5" fill="#DFB464" />

      {/* Outer Golden Crescent Arc */}
      <path
        d="M11 26C11 33.732 20.402 40 32 40C43.598 40 53 33.732 53 26C53 24.4 52.5 22.9 51.6 21.5C50.4 28.6 41.9 34.2 31.8 34.2C21.2 34.2 12.6 28.4 11.4 21C11.1 22.6 11 24.3 11 26Z"
        fill="#C9933B"
      />

      {/* Royal Navy Sweep (#263A7C) anchoring the emblem */}
      <path
        d="M8 29.5C12.8 39.2 22.4 45 33.5 45C44.2 45 53.3 39.6 56.5 31.4C51.2 36.8 43 40.2 33.6 40.2C22.4 40.2 12.6 35.8 8 29.5Z"
        className="fill-[#263A7C] dark:fill-[#4B69C6]"
      />
    </svg>
  );
};
