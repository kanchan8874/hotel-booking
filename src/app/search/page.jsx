"use client";
import { useState } from 'react';
import { StickySearchBar } from '@/features/search/StickySearchBar';
import { FilterPanel } from '@/features/search/FilterPanel';
import { HotelCard } from '@/features/hotels/HotelCard';

const hotels = [
  { 
    name: "Rove Dubai Marina", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$2,382.73", 
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  { 
    name: "Rove City Centre", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$889.74", 
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  { 
    name: "Rove La Mer Beach", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$1,978.41", 
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  { 
    name: "Rove Trade Centre", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$1,446.33", 
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600",
    available: true
  },
  { 
    name: "Rove Downtown", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "", 
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600", 
    available: false 
  },
  { 
    name: "Rove Healthcare City", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "", 
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=600", 
    available: false 
  },
  { 
    name: "Palazzo Versace Dubai", 
    rating: "Excellent", 
    ratingScore: 4, 
    stars: 5, 
    price: "", 
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=600", 
    available: false 
  },
  { 
    name: "Millennium Place Barsh", 
    rating: "Very Good", 
    ratingScore: 4, 
    stars: 4, 
    price: "", 
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=600", 
    available: false 
  },
  { 
    name: "Anantara The Palm Duba", 
    rating: "Excellent", 
    ratingScore: 5, 
    stars: 5, 
    price: "", 
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=600", 
    available: false 
  },
  { 
    name: "Lotus Grand Hotel", 
    rating: "Very Good", 
    ratingScore: 4, 
    stars: 4, 
    price: "", 
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=600", 
    available: false 
  },
   { 
    name: "Rove Dubai Marina", 
    rating: "Good", 
    ratingScore: 3, 
    stars: 3, 
    price: "$2,382.73", 
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
    available: true
  },
];

export default function SearchPage() {
  const [activeTab, setActiveTab] = useState('hotel');

  return (
    <main className="min-h-screen bg-gray-50">
      <StickySearchBar onTabChange={setActiveTab} />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Searches</h2>
          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
            <span>List View</span>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <FilterPanel type={activeTab} />
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {hotels.map((hotel, index) => (
                <HotelCard key={index} hotel={hotel} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
