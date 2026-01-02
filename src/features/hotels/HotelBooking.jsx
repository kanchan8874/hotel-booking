"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { StickySearchBar } from '@/features/search/StickySearchBar';
import { HotelPreBooking } from './HotelPreBooking';

export function HotelBooking({ hotel, onBack }) {
  const [activeTab, setActiveTab] = useState('hotel');
  const [preBookingData, setPreBookingData] = useState(null);

  if (!hotel) return null;

  if (preBookingData) {
    return (
      <HotelPreBooking 
        hotel={hotel}
        room={preBookingData.room}
        plan={preBookingData.plan}
        onCancel={() => setPreBookingData(null)}
        onBook={() => console.log('Booking confirmed')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Hero Header Container */}
      <div className="relative h-[420px] w-full">
        <div className="absolute inset-0 overflow-hidden">
          <Image 
            src={hotel.image} 
            alt={hotel.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {/* Hero Content Area */}
        <div className="relative z-30 max-w-[1400px] mx-auto px-6 h-full flex flex-col pt-6">
          {/* Top Bar: Logo and Agent Info */}
          <div className="flex items-center justify-between mb-4 ">
            <Link href="/" className="flex items-center gap-4 group">
              <img src="/LogoNeww.svg" alt="Logo" className="h-11 w-auto transition-transform group-hover:scale-105" />
              <h1 className="text-white text-[19px] font-bold tracking-tight uppercase">
                ARAGO TRAVELS
              </h1>
            </Link>
            <div className="flex items-center gap-6">
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-3">
                <span className="text-white/80 text-sm font-medium">Welcome, Demo Agent</span>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-white text-[1.65rem] font-bold  mb-4">Choose Your Rate Plan</h2>

          {/* Integrated Search Bar */}
          <div className="-mx-6">
            <StickySearchBar onTabChange={setActiveTab} showHero={false} />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1200px] mx-auto px-6 -mt-12 relative z-20 pb-20">
        {/* Hotel Info Card */}
        <div className="bg-white rounded-4xl shadow-lg border border-gray-200 p-8 mb-8 flex items-center gap-12">
          <div className="flex-1">
            <h3 className="text-[32px] font-bold text-black mb-4 leading-tight">{hotel.name}</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-[#fbbf24]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <span className="bg-[#e5e7eb] text-[#374151] px-5 py-2 rounded-lg text-sm font-bold">
                Couple Friendly
              </span>
            </div>
            <div className="flex items-center gap-2 text-xl">
              <span className="text-black font-bold">Location:</span> 
              <span className="text-[#94a3b8] font-medium">{hotel.location || "New York"}</span>
            </div>
          </div>
          
          <div className="relative w-[340px] h-[200px] rounded-xl overflow-hidden shadow-sm">
            <Image src={hotel.image} alt="Main" fill className="object-cover" />
            <div className="absolute bottom-3 right-4 text-white text-sm font-bold drop-shadow-md">
              +45 images
            </div>
          </div>
        </div>

        {/* Table Header */}
        <div className="bg-gray-50 border border-gray-200 rounded-t-xl grid grid-cols-[350px_1fr] overflow-hidden">
          <div className="px-6 py-4 border-r border-gray-200 text-sm font-bold text-black uppercase tracking-wider">
            ROOM TYPE
          </div>
          <div className="px-6 py-4 text-sm font-bold text-black uppercase tracking-wider">
            CHOOSE YOUR RATE PLAN
          </div>
        </div>

        {/* Room List */}
        <div className="bg-white border-x border-b border-gray-200 rounded-b-xl overflow-hidden divide-y divide-gray-200">
          {(hotel.rooms || []).map((room, roomIdx) => (
            <div key={roomIdx} className="grid grid-cols-[350px_1fr]">
              {/* Room Info */}
              <div className="p-6 border-r border-gray-200 space-y-4">
                <h4 className="text-lg font-bold text-black">{room.type}</h4>
                <div className="space-y-2.5 text-sm text-[#475569] font-medium">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm0-4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM20 7H11c-1.1 0-2 .9-2 2v5H6c-.57 0-1.08.24-1.45.61L3 16.12V21h2v-2h14v2h2v-6.12l-1.55-1.51c-.37-.37-.88-.61-1.45-.61H20V7z" />
                    </svg>
                    <span>{room.beds}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>Bedrooms: {room.bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>ID: {room.id}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>Max Guests: {room.maxGuests}</span>
                  </div>
                  <div className="text-[#21a67a] font-bold">
                    Available Rooms: {room.availableRooms}
                  </div>
                </div>
              </div>

              {/* Plans Area */}
              <div className="p-4 space-y-4">
                {room.plans.map((plan, planIdx) => (
                  <div key={planIdx} className="bg-[#f8fafc]/40 p-6 rounded-2xl border border-gray-100 hover:border-[#21a67a] hover:bg-white transition-all duration-300 group cursor-default">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h5 className="text-[18px] font-bold text-black mb-3">{plan.name}</h5>
                        <div className="flex items-center gap-4">
                          <span className="bg-white text-[#9a3412] px-3 py-1.5 rounded-full text-[12px] font-bold border border-[#ffedd5] flex items-center gap-2 shadow-sm">
                            <span className="w-5 h-5 rounded-full bg-[#ea580c] text-white flex items-center justify-center text-[11px] font-black italic">i</span>
                            CANCELLATION POLICY
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#21a67a] text-2xl font-bold mb-1">{plan.price}</div>
                        <div className="text-gray-400 text-xs font-medium">per night</div>
                      </div>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-3">
                        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">ROOM FACILITIES</div>
                        <div className="flex flex-wrap gap-2">
                          {plan.facilities.map((f, i) => (
                            <span key={i} className={`px-4 py-1 rounded-md text-[13px] font-medium border ${f.startsWith('+') ? 'bg-[#f0f9ff] text-[#0ea5e9] border-[#e0f2fe]' : 'bg-[#f0f9ff] text-[#0ea5e9] border-[#e0f2fe]'}`}>
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <button 
                          onClick={() => setPreBookingData({ room, plan })}
                          className="bg-[#21a67a] text-white px-8 py-2.5 rounded-lg font-bold text-sm hover:bg-[#198d66] transition-all shadow-sm"
                        >
                          Book This Room
                        </button>
                        <button className="text-[#21a67a] text-[13px] font-bold hover:underline">
                          View room details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {room.plans.length > 2 && (
                  <div className="p-4 text-left">
                    <button className="text-[#21a67a] text-[13px] font-bold hover:underline">
                      Show {room.plans.length - 2} more
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
