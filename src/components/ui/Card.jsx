import React from 'react';

export function Card({ children, className = "", noPadding = false, ...props }) {
  return (
    <div 
      className={`bg-white rounded-xl border border-surface-200 shadow-card ${noPadding ? '' : 'p-6'} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
}
