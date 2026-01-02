import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

export function ActivityCard({ activity, onBookNow }) {
  const {
    id,
    name,
    description,
    subtitle,
    ratingScore,
    rating,
    price,
    image,
    available = true
  } = activity || {};

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all border border-gray-100 flex flex-col h-full group">
      {/* Image Container */}
      <div className="relative h-44 overflow-hidden">
        <Image 
          src={image} 
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Subtitle Overlay (Blue Bar) */}
        {subtitle && (
          <div className="absolute bottom-0 left-0 right-0 bg-[#0ea5e9] text-white py-1.5 px-3 text-[10px] font-bold uppercase tracking-wider">
            {subtitle}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Title */}
        <h3 className="font-bold text-black text-[17px] mb-1 leading-tight line-clamp-2 min-h-[42px]">
          {name}
        </h3>
        
        {/* Description */}
        <p className="text-gray-400 text-[11px] mb-3 line-clamp-2 leading-tight">
          {description}
        </p>

        <div className="mt-auto space-y-4">
          {/* Rating Section */}
          <div className="flex items-center gap-2">
            <div className="bg-[#21a67a] text-white w-[26px] h-[26px] rounded flex items-center justify-center font-bold text-[11px]">
              {ratingScore}
            </div>
            <span className="text-gray-400 text-[12px] font-medium whitespace-nowrap">{rating}</span>
            <div className="flex gap-0.5 ml-1">
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i} 
                  className="w-3.5 h-3.5 text-[#fbbf24]" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442a.562.562 0 01.313.988l-4.114 3.535a.563.563 0 00-.182.557l1.103 5.34a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.103-5.34a.563.563 0 00-.182-.557l-4.114-3.535a.562.562 0 01.313-.988l5.518-.442a.563.563 0 00.475-.345l2.125-5.111z" />
                </svg>
              ))}
            </div>
          </div>

          {/* Pricing & Button */}
          <div className="flex items-center justify-between">
            <div className="text-black text-xl font-bold tracking-tight">
              {price}
            </div>
            <Link 
              href={`/ActivityBooking?id=${id}`}
              className="bg-[#21a67a] hover:bg-[#198d66] text-white font-bold py-1.5 px-5 rounded-[10px] text-[13px] transition-all shadow-sm inline-block text-center"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
