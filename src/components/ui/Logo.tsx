import React from 'react';

export default function Logo({ className = "w-8 h-8", color = "#C8922A" }: { className?: string, color?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Hexagon / Frame */}
      <path 
        d="M50 5L89.1769 27.5V72.5L50 95L10.8231 72.5V27.5L50 5Z" 
        stroke={color} 
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Central "P" & "T" abstraction */}
      <path 
        d="M35 30V70M35 30H55C60.5228 30 65 34.4772 65 40C65 45.5228 60.5228 50 55 50H35" 
        stroke={color} 
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path 
        d="M45 50L65 70" 
        stroke={color} 
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Accent Dots representing rivets or metal work */}
      <circle cx="50" cy="15" r="2" fill={color} />
      <circle cx="50" cy="85" r="2" fill={color} />
      <circle cx="20" cy="32" r="1.5" fill={color} />
      <circle cx="80" cy="32" r="1.5" fill={color} />
      <circle cx="20" cy="68" r="1.5" fill={color} />
      <circle cx="80" cy="68" r="1.5" fill={color} />
    </svg>
  );
}
