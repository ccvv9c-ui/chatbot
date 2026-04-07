import React from 'react';

// High-quality SVG icons for each emergency category
export function CPRIcon({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill={color} fillOpacity="0.15" />
      <path d="M24 34s-12-8-12-16a8 8 0 0 1 12-6.93A8 8 0 0 1 36 18c0 8-12 16-12 16z" fill={color} />
      <path d="M20 20h8M24 16v8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function BleedingIcon({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill={color} fillOpacity="0.15" />
      <path d="M24 10 L18 26 A6 6 0 1 0 30 26 Z" fill={color} />
      <path d="M20 23 L24 15 L28 23" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function RespiratoryIcon({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill={color} fillOpacity="0.15" />
      <path d="M24 14 Q18 14 16 18 L14 24 Q12 28 16 30 Q20 32 24 30" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M24 14 Q30 14 32 18 L34 24 Q36 28 32 30 Q28 32 24 30" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="14" r="3" fill={color} />
      <path d="M18 21 Q16 24 18 27" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M30 21 Q32 24 30 27" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function EnvironmentalIcon({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill={color} fillOpacity="0.15" />
      <path d="M24 10 Q20 16 22 20 Q18 18 18 22 Q18 28 24 32 Q30 28 30 22 Q30 18 26 20 Q28 16 24 10Z" fill={color} />
      <path d="M20 26 Q24 30 28 26" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function BitesIcon({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill={color} fillOpacity="0.15" />
      <ellipse cx="24" cy="22" rx="6" ry="10" fill={color} />
      <ellipse cx="24" cy="16" rx="3" ry="4" fill={color} opacity="0.7" />
      <path d="M21 14 L18 10 M27 14 L30 10" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M20 30 L18 36 M28 30 L30 36" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DisastersIcon({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill={color} fillOpacity="0.15" />
      <path d="M24 12 L36 34 H12 Z" fill={color} />
      <path d="M24 20 L24 27" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="31" r="1.5" fill="white" />
    </svg>
  );
}

export function getCategoryIcon(categoryId, size = 48, color = 'currentColor') {
  const icons = {
    cpr: CPRIcon,
    bleeding: BleedingIcon,
    respiratory: RespiratoryIcon,
    environmental: EnvironmentalIcon,
    bites: BitesIcon,
    disasters: DisastersIcon,
  };
  const IconComp = icons[categoryId];
  if (!IconComp) return null;
  return <IconComp size={size} color={color} />;
}
