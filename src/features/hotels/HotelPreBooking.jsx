"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function HotelPreBooking({ hotel, room, plan, onCancel, onBook }) {
  const [formData, setFormData] = useState({
    title: 'MR',
    firstName: '',
    lastName: '',
    age: '',
    nationality: '',
    email: ''
  });

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Hero Header */}
      <div className="relative h-[320px] w-full">
        <div className="absolute inset-0 overflow-hidden">
          <Image 
            src={hotel.image} 
            alt={hotel.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 h-full flex flex-col pt-6">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="flex items-center gap-4 group">
              <img src="/LogoNeww.svg" alt="Logo" className="h-11 w-auto" />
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
          <h2 className="text-white text-[1.65rem] font-bold mb-4">Booking Confirmation</h2>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-[1100px] mx-auto  relative z-30 pb-20 space-y-6">
        
        {/* Hotel Information Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="px-8 py-8">
            <div className="border-b-2 border-[#21a67a] pb-3 mb-8">
              <h3 className="text-[24px] font-bold text-[#1e293b]">
                Hotel Information
              </h3>
            </div>
            
            <div className="grid grid-cols-2 gap-x-20 gap-y-6">
              <div className="flex justify-between items-center text-[15px]">
                <span className="text-gray-500 font-medium">Hotel Name</span>
                <span className="text-[#1e293b] font-bold text-right">{hotel.name}</span>
              </div>
              <div className="flex justify-between items-center text-[15px]">
                <span className="text-gray-500 font-medium">Rate Plan</span>
                <span className="text-[#1e293b] font-bold uppercase">{plan.name}</span>
              </div>
              <div className="flex justify-between items-center text-[15px] border-t border-gray-100 pt-6">
                <span className="text-gray-500 font-medium">Location</span>
                <span className="text-[#1e293b] font-bold">{hotel.location || 'New York'}</span>
              </div>
              <div className="flex justify-between items-center text-[15px] border-t border-gray-100 pt-6">
                <span className="text-gray-500 font-medium">Check-in</span>
                <span className="text-[#1e293b] font-bold">02 Jan 2026</span>
              </div>
              <div className="flex justify-between items-center text-[15px] border-t border-gray-100 pt-6">
                <span className="text-gray-500 font-medium">Room Type</span>
                <span className="text-[#1e293b] font-bold">{room.type}</span>
              </div>
              <div className="flex justify-between items-center text-[15px] border-t border-gray-100 pt-6">
                <span className="text-gray-500 font-medium">Check-out</span>
                <span className="text-[#1e293b] font-bold">03 Jan 2026</span>
              </div>
              <div className="flex justify-between items-center text-[15px] border-t border-gray-100 pt-6">
                <span className="text-gray-500 font-medium">Duration</span>
                <span className="text-[#1e293b] font-bold">1 Night</span>
              </div>
              <div className="flex justify-between items-center text-[15px] border-t border-gray-100 pt-6">
                <span className="text-gray-500 font-medium text-lg">Total</span>
                <span className="bg-[#21a67a] text-white px-6 py-2 rounded-full font-bold text-lg">
                  {plan.price}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="px-8 py-8">
            <div className="border-b-2 border-[#21a67a] pb-3 mb-8">
              <h3 className="text-[24px] font-bold text-[#1e293b]">
                Additional Information
              </h3>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-bold text-[15px]">Guest Count</span>
              <span className="text-[#1e293b] font-bold text-[15px]">Adults: 1, Children: 0, Infants: 0</span>
            </div>
          </div>
        </div>

        {/* Guest Details Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="px-8 py-8">
            <div className="border-b-2 border-[#21a67a] pb-3 mb-8">
              <h3 className="text-[24px] font-bold text-[#1e293b]">
                Guest Details
              </h3>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-[#1e293b]">Title <span className="text-red-500">*</span></label>
                <select className="w-full h-[50px] border border-gray-200 rounded-lg px-4 text-sm font-medium focus:outline-none focus:border-[#21a67a] appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22currentColor%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px_20px] bg-[right_1rem_center] bg-no-repeat">
                  <option>MR</option>
                  <option>MRS</option>
                  <option>MS</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-[#1e293b]">First Name <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Enter your first name" className="w-full h-[50px] border border-gray-200 rounded-lg px-4 text-sm font-medium focus:outline-none focus:border-[#21a67a]" />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-[#1e293b]">Last Name <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Enter your last name" className="w-full h-[50px] border border-gray-200 rounded-lg px-4 text-sm font-medium focus:outline-none focus:border-[#21a67a]" />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-[#1e293b]">Enter Your Age <span className="text-gray-400 font-normal">(Optional)</span></label>
                <input type="text" placeholder="Enter your age" className="w-full h-[50px] border border-gray-200 rounded-lg px-4 text-sm font-medium focus:outline-none focus:border-[#21a67a]" />
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-[#1e293b]">Nationality <span className="text-red-500">*</span></label>
                <select className="w-full h-[50px] border border-gray-200 rounded-lg px-4 text-sm font-medium focus:outline-none focus:border-[#21a67a] appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%22%20stroke%3D%22currentColor%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px_20px] bg-[right_1rem_center] bg-no-repeat">
                  <option>Select Nationality</option>
                  <option>Indian</option>
                  <option>American</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-[#1e293b]">Email Address <span className="text-red-500">*</span></label>
                <input type="email" placeholder="Enter your email address" className="w-full h-[50px] border border-gray-200 rounded-lg px-4 text-sm font-medium focus:outline-none focus:border-[#21a67a]" />
              </div>
            </div>

            <div className="bg-[#f8fafc] rounded-xl p-4 flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <span className="text-[14px] font-bold text-[#1e293b]">Guest Details Status</span>
                <span className="bg-[#fffbeb] text-[#d97706] px-4 py-1.5 rounded-lg text-xs font-bold border border-[#fef3c7] flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#d97706] rounded-full" />
                  Incomplete
                </span>
              </div>
              <span className="text-sm text-gray-500 font-medium italic">1 guest of 1 allowed</span>
            </div>

            <button className="bg-[#f1f5f9] text-[#64748b] px-8 py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors">
              Add Guest
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 pt-4">
          <button 
            disabled
            className="bg-[#cbd5e1] text-white px-16 py-3.5 rounded-xl font-bold min-w-[200px] cursor-not-allowed"
          >
            Book Now
          </button>
          <button 
            onClick={onCancel}
            className="bg-white text-gray-500 border border-gray-200 px-16 py-3.5 rounded-xl font-bold min-w-[200px] hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
