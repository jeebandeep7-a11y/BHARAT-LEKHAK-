
import React from 'react';

export const COLORS = {
  saffron: '#FF9933',
  white: '#FFFFFF',
  green: '#138808',
  navy: '#000080',
  charcoal: '#333333',
  cream: '#FFFDD0'
};

export const CATEGORIES = [
  "Romance", "Motivation", "Horror", "Poetry", "Life", "Spiritual", "Short Stories"
];

export const INDIAN_LANGUAGES = [
  "Hindi", "Bengali", "Marathi", "Telugu", "Tamil", 
  "Gujarati", "Urdu", "Kannada", "Odia", "Malayalam", 
  "Punjabi", "Assamese", "Maithili"
];

export const Logo = ({ size = 64, animated = false }: { size?: number, animated?: boolean }) => (
  <div 
    style={{ width: size, height: size, perspective: '1000px' }} 
    className={`relative flex items-center justify-center ${animated ? 'animate-pulse' : ''}`}
  >
    {/* 3D Depth Layers */}
    <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-green-500/20 rounded-full blur-xl scale-125"></div>
    
    <div className="relative transform-gpu transition-transform duration-700" style={{ transformStyle: 'preserve-3d' }}>
      {/* Background Seal */}
      <svg width={size} height={size} viewBox="0 0 100 100" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" className="text-orange-500" />
      </svg>

      {/* Main Professional Icon */}
      <svg width={size * 0.8} height={size * 0.8} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]">
        {/* Stylized 'B' with Nib */}
        <path d="M7 3C7 3 12 3 15 3C18 3 20 5 20 8C20 11 18 13 15 13H7V3Z" stroke="#FF9933" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 13C7 13 13 13 16 13C19 13 21 15 21 18.5C21 22 19 24 16 24H7V13Z" stroke="#138808" strokeWidth="2" strokeLinecap="round"/>
        <path d="M7 2V25" stroke="#000080" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M4 25H10" stroke="#000080" strokeWidth="2" strokeLinecap="round"/>
        {/* Nib detail */}
        <path d="M12 8L12 18" stroke="#000080" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
        <circle cx="12" cy="11" r="1.5" fill="#000080" opacity="0.3"/>
      </svg>

      {/* Floating Accent */}
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full border-2 border-white shadow-sm"></div>
    </div>
  </div>
);
