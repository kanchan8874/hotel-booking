import React from 'react';

export function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] rounded ${className}`}></div>
  );
}
