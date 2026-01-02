import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function HotelCardList({ hotel }) {
  const { 
    id,
    name = "Rove Dubai Marina", 
    rating = "Good", 
    ratingScore = 3,
    stars = 3,
    price = "$2,382.73",
    image = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
    available = true
  } = hotel || {};

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex">
      {/* Image with Navigation Arrows */}
      <div className="relative w-48 h-32 bg-gray-200 group flex-shrink-0">
        <Image 
          src={image} 
          alt={name}
          fill
          className="object-cover"
        />
        {/* Left Arrow */}
        <button className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
          <svg className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        {/* Right Arrow */}
        <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
          <svg className="w-4 h-4 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 flex items-center justify-between">
        <div className="flex-1">
          {/* Hotel Name */}
          <h3 className="font-semibold text-gray-900 text-lg mb-2">{name}</h3>

          {/* Rating Badge */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
              {ratingScore} {rating}
            </span>
          </div>
        </div>

        {/* Stars and Price */}
        <div className="flex items-center gap-8">
          {/* Stars */}
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i} 
                className={`w-5 h-5 ${i < stars ? 'text-yellow-400' : 'text-gray-300'}`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>

          {/* Price */}
          <div className="text-right">
            <div className="text-xl font-bold text-gray-900">{price}</div>
          </div>

          {/* Button */}
          {available ? (
            <Link 
              href={`/HotelBooking?id=${id}`}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 px-6 rounded-md text-sm transition-colors whitespace-nowrap inline-block"
            >
              Book Now
            </Link>
          ) : (
            <div className="bg-gray-200 text-gray-500 font-medium py-2 px-4 rounded-md text-sm text-center whitespace-nowrap">
              Rooms not<br/>available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
