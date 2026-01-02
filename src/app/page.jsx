"use client";
import { useState } from 'react';
import { StickySearchBar } from '@/features/search/StickySearchBar';
import { FilterPanel } from '@/features/search/FilterPanel';
import { HotelCard } from '@/features/hotels/HotelCard';
import { HotelCardList } from '@/features/hotels/HotelCardList';
import { ActivityCard } from '@/features/activities/ActivityCard';
import { ActivityBooking } from '@/features/activities/ActivityBooking';

import { activities, hotels } from '@/data/mockData';
import { useHeader } from '@/context/HeaderContext';
import { useEffect } from 'react';

export default function HomePage() {
  const { setIsVisible } = useHeader();
  const [activeTab, setActiveTab] = useState('hotel');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    setIsVisible(true);
  }, [setIsVisible]);

  return (
    <main className="min-h-screen bg-gray-50">
      <StickySearchBar onTabChange={setActiveTab} />
      
      <div className="pt-16 pb-12 max-w-[1600px] mx-auto px-3">
        <div className="flex gap-8">
          {/* Sidebar - Only show for Hotel tab */}
          {activeTab === 'hotel' && (
            <aside className="w-73 flex-shrink-0">
              <FilterPanel type={activeTab} />
            </aside>
          )}

          {/* Results Area */}
          <div className="flex-1">
            {/* Header - Now inside the results container */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-[26px] font-bold text-black tracking-tight">
                  {activeTab === 'hotel' ? 'Recent Searches' : 'Search Result'}
                </h2>
                {activeTab === 'activity' && (
                  <p className="text-[14px] text-gray-500 mt-1 font-normal">Tours and activities tailored to your interests.</p>
                )}
              </div>
              {activeTab === 'hotel' && (
                <button 
                  onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                  className="flex items-center gap-2 text-[13px] text-gray-900 font-semibold hover:opacity-70 transition-opacity"
                >
                  <span>{viewMode === 'grid' ? 'List View' : 'Grid View'}</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    {viewMode === 'grid' ? (
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    ) : (
                      <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    )}
                  </svg>
                </button>
              )}
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {activeTab === 'hotel' ? (
                  hotels.map((hotel, index) => (
                    <HotelCard key={index} hotel={hotel} />
                  ))
                ) : (
                  activities.map((activity, index) => (
                    <ActivityCard 
                      key={index} 
                      activity={activity} 
                    />
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {hotels.map((hotel, index) => (
                  <HotelCardList key={index} hotel={hotel} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
