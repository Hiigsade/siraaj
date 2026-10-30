import React from 'react';

export const IslamicPattern: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <svg
      className={`text-secondary-fixed opacity-15 pointer-events-none select-none ${className}`}
      fill="none"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeDasharray="2 3" strokeWidth="0.8" />
      <path d="M50 5 L95 50 L50 95 L5 50 Z" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.6" />
      <polygon
        points="50,15 62,38 85,50 62,62 50,85 38,62 15,50 38,38"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
};

export const AmbientGlow: React.FC<{ top?: string; right?: string; bottom?: string; left?: string; color?: string }> = ({
  top,
  right,
  bottom,
  left,
  color = 'bg-secondary-container/15',
}) => {
  return (
    <div
      className={`absolute w-80 h-80 rounded-full ${color} blur-3xl pointer-events-none -z-0`}
      style={{ top, right, bottom, left }}
      aria-hidden="true"
    />
  );
};
