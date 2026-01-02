"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function BookingsList() {
  const [activeTab, setActiveTab] = useState('hyperguest');
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('All Status');
  const [startDateOpen, setStartDateOpen] = useState(false);
  const [endDateOpen, setEndDateOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const hyperGuestBookings = [
    { source: 'HyperGuest', id: '1077901', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 06, 2025', end: 'Mar 07, 2025', price: '$0.00' },
    { source: 'HyperGuest', id: '1077814', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 06, 2025', end: 'Mar 07, 2025', price: '$2,000.00' },
    { source: 'HyperGuest', id: '1077803', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 04, 2025', end: 'Mar 08, 2025', price: '$2,000.00' },
    { source: 'HyperGuest', id: '1077791', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 04, 2025', end: 'Mar 08, 2025', price: '$1,000.00' },
    { source: 'HyperGuest', id: '1077707', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 04, 2025', end: 'Mar 08, 2025', price: '$0.00' },
    { source: 'HyperGuest', id: '1077671', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 01, 2025', end: 'Mar 02, 2025', price: '$1,000.00' },
    { source: 'HyperGuest', id: '1077656', ref: 'myref-1234', propertyId: 'Property 19912', email: 'anas.khan@mobiloitte.com', status: 'Cancelled', start: 'Mar 01, 2025', end: 'Mar 02, 2025', price: '$0.00' },
    { source: 'HyperGuest', id: '1078031', ref: 'myref-1234', propertyId: 'Property 19912', email: 'test@example.test', status: 'Cancelled', start: 'Feb 20, 2025', end: 'Feb 22, 2025', price: '$1,000.00' },
    { source: 'HyperGuest', id: '1078023', ref: 'myref-1234', propertyId: 'Property 19912', email: 'test@example.test', status: 'Cancelled', start: 'Feb 20, 2025', end: 'Feb 22, 2025', price: '$1,000.00' },
    { source: 'HyperGuest', id: '1047048', ref: 'myref-1234', propertyId: 'Property 19912', email: 'test@example.test', status: 'Cancelled', start: 'Feb 01, 2025', end: 'Feb 02, 2025', price: '$1,000.00' },
    { source: 'HyperGuest', id: '1047049', ref: 'myref-1234', propertyId: 'Property 19912', email: 'extra@example.test', status: 'Confirmed', start: 'Feb 01, 2025', end: 'Feb 02, 2025', price: '$500.00' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* ... Hero Header remains same ... */}
      <div className="relative h-[280px] w-full">
        <div className="absolute inset-0 overflow-hidden">
          <Image 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1400" 
            alt="Hero"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40 shadow-inner" />
        </div>
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-10 h-full flex flex-col pt-6">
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

          <Link href="/" className="flex items-center gap-2 text-white hover:text-white/90 mb-2 w-fit transition-all hover:-translate-x-1">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <h2 className="text-[28px] font-bold">All Bookings</h2>
          </Link>
          <p className="text-white/80 text-sm font-medium">Manage and view Activity and HyperGuest bookings</p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-10 -mt-10 relative z-20 pb-20">
        {/* Tab Toggle */}
        <div className="bg-white rounded-xl shadow-md p-1.5 flex mb-6 border border-gray-100 max-w-2xl mx-auto">
          <button 
            onClick={() => setActiveTab('activity')}
            className={`flex-1 py-3 px-6 rounded-lg font-bold text-sm transition-all ${activeTab === 'activity' ? 'bg-[#2d2d30] text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Activity Bookings
          </button>
          <button 
            onClick={() => setActiveTab('hyperguest')}
            className={`flex-1 py-3 px-6 rounded-lg font-bold text-sm transition-all ${activeTab === 'hyperguest' ? 'bg-[#2d2d30] text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            HyperGuest Bookings
          </button>
        </div>

        {activeTab === 'activity' ? (
          <div className="space-y-6">
            {/* Activity Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h4 className="text-[22px] font-bold text-[#1e293b] mb-8">Activity Booking Filters</h4>
              <div className="flex flex-wrap items-end gap-5">
                {/* Search Input with Floating Label */}
                <div className="flex-1 min-w-[220px] relative group h-12">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                    Search by (Name/ID)
                  </label>
                  <input 
                    type="text" 
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="w-full h-full border border-gray-200 rounded-xl px-4 text-sm focus:outline-none focus:border-gray-300 bg-white" 
                  />
                </div>

                {/* Custom Status Dropdown */}
                <div className="flex-1 min-w-[200px] relative h-12">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                    Booking Status
                  </label>
                  <button 
                    onClick={() => setStatusOpen(!statusOpen)}
                    className="w-full h-full border border-gray-200 rounded-xl px-4 flex items-center justify-between text-sm bg-white"
                  >
                    <span>{selectedStatus}</span>
                    <svg className={`w-2 h-2 text-black transition-transform ${statusOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 10 6">
                      <path d="M0 0l5 6 5-6H0z" />
                    </svg>
                  </button>

                  {statusOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden py-1">
                      {['All Status', 'Reserved', 'Confirmed', 'Cancelled'].map((status) => (
                        <div 
                          key={status}
                          onClick={() => { setSelectedStatus(status); setStatusOpen(false); }}
                          className={`px-5 py-3 text-sm font-medium cursor-pointer hover:bg-[#f0fdf4] ${selectedStatus === status ? 'bg-[#f0fdf4] text-black' : 'text-gray-700 hover:text-black'}`}
                        >
                          {status}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Custom Date Pickers */}
                {['Start Date', 'End Date'].map((label) => (
                  <div key={label} className="flex-1 min-w-[170px] relative h-12">
                    <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                      {label}
                    </label>
                    <button 
                      onClick={() => label === 'Start Date' ? setStartDateOpen(!startDateOpen) : setEndDateOpen(!endDateOpen)}
                      className="w-full h-full border border-gray-200 rounded-xl px-4 flex items-center justify-between text-sm bg-white text-gray-800"
                    >
                      <span className="font-bold">dd/mm/yyyy</span>
                      <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </button>

                    {((label === 'Start Date' && startDateOpen) || (label === 'End Date' && endDateOpen)) && (
                      <div className="absolute top-full left-0 mt-2 w-[280px] bg-white rounded-lg shadow-2xl border border-gray-100 z-50 p-4">
                        <div className="flex items-center justify-between mb-4">
                          <button className="text-sm font-bold flex items-center gap-1 group">
                             January 2026 <svg className="w-3 h-3 group-hover:rotate-180 transition-transform" fill="currentColor" viewBox="0 0 10 6"><path d="M0 0l5 6 5-6H0z" /></svg>
                          </button>
                          <div className="flex gap-2">
                             <button className="p-1 hover:bg-gray-100 rounded-md">
                               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                             </button>
                             <button className="p-1 hover:bg-gray-100 rounded-md">
                               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                             </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center mb-4">
                          {['S','M','T','W','T','F','S'].map(d => <span key={d} className="text-xs font-bold py-1">{d}</span>)}
                          {/* Mock Calendar Grid */}
                          {[28,29,30,31,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,1,2,3,4,5,6,7].slice(0, 35).map((d, i) => (
                            <button key={i} className={`text-xs py-2 rounded-md ${d === 2 ? 'bg-[#007bff] text-white font-bold' : 'text-gray-700 hover:bg-gray-100'} ${i < 4 ? 'text-gray-300' : ''}`}>
                              {d}
                            </button>
                          ))}
                        </div>
                        <div className="flex justify-between border-t border-gray-100 pt-3">
                          <button className="text-[13px] font-bold text-[#007bff] hover:underline">Clear</button>
                          <button className="text-[13px] font-bold text-[#007bff] hover:underline">Today</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <button className="h-12 px-6 border border-[#21a67a] text-[#21a67a] rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-[#f0fdf4] transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Clear
                </button>
                <button className="h-12 px-8 bg-[#21a67a] text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-[#198d66] transition-all shadow-md">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search
                </button>
              </div>
            </div>
            {/* Empty State */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 py-32 flex flex-col items-center justify-center text-gray-400 font-medium">
              No bookings found
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* HyperGuest Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h4 className="text-[22px] font-bold text-[#1e293b] mb-8">HyperGuest Filters</h4>
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[140px] relative h-11">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                    Agency Reference
                  </label>
                  <input type="text" className="w-full h-full border border-gray-200 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400" />
                </div>
                
                <div className="flex-1 min-w-[140px] relative h-11">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                    Client Email
                  </label>
                  <input type="text" className="w-full h-full border border-gray-200 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400" />
                </div>

                <div className="flex-1 min-w-[140px] relative h-11">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                    Booking ID
                  </label>
                  <input type="text" className="w-full h-full border border-gray-200 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400" />
                </div>
                
                <div className="flex-[1.8] min-w-[240px] relative h-11">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#94a3b8] z-10">
                    Check-in & Check-out Dates
                  </label>
                  <button 
                    onClick={() => setStartDateOpen(!startDateOpen)}
                    className="w-full h-full border border-gray-200 rounded-lg px-3 flex items-center justify-between text-sm bg-white"
                  >
                    <span className="text-[#94a3b8] font-medium truncate">Check-in & Check-out Dates</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </button>

                  {startDateOpen && (
                    <div className="absolute top-full left-0 mt-2 w-[580px] bg-white rounded-xl shadow-2xl border border-gray-100 z-50 flex overflow-hidden">
                      {/* January 2026 */}
                      <div className="flex-1 p-5 border-r border-gray-50">
                        <div className="flex items-center justify-between mb-6">
                           <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400">
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                           </button>
                           <h5 className="text-[15px] font-bold text-gray-800">January 2026</h5>
                           <div className="w-7 h-7" /> {/* Spacer */}
                        </div>
                        <div className="grid grid-cols-7 gap-y-2 text-center">
                          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
                            <span key={day} className="text-[10px] font-bold text-gray-500 pb-2">{day}</span>
                          ))}
                          {[28, 29, 30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31].map((d, i) => (
                            <div key={i} className="relative flex items-center justify-center h-9">
                              { (d === 2 || d === 3) && i > 3 && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-8 h-8 rounded-full bg-[#21a67a]" />
                                </div>
                              )}
                              <span className={`relative text-[13px] font-medium z-10 ${i < 4 ? 'text-gray-200' : (d === 2 || d === 3) ? 'text-white font-bold' : 'text-gray-700'}`}>
                                {d}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* February 2026 */}
                      <div className="flex-1 p-5">
                        <div className="flex items-center justify-between mb-6">
                           <div className="w-7 h-7" /> 
                           <h5 className="text-[15px] font-bold text-gray-800">February 2026</h5>
                           <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400">
                             <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                           </button>
                        </div>
                        <div className="grid grid-cols-7 gap-y-2 text-center">
                          {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
                            <span key={day} className="text-[10px] font-bold text-gray-500 pb-2">{day}</span>
                          ))}
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28].map((d, i) => (
                            <div key={i} className="relative flex items-center justify-center h-9">
                              <span className="relative text-[13px] font-medium text-gray-700 z-10">
                                {d}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-[140px] relative h-11">
                  <label className="absolute -top-2.5 left-4 bg-white px-1.5 text-[11px] font-bold text-[#21a67a] z-10">
                    Status
                  </label>
                  <button 
                    onClick={() => setStatusOpen(!statusOpen)}
                    className="w-full h-full border border-gray-200 rounded-lg px-3 flex items-center justify-between text-sm bg-white"
                  >
                    <span className="truncate">{selectedStatus === 'All Status' ? '' : selectedStatus}</span>
                    <svg className={`w-3 h-3 text-black transition-transform ${statusOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 10 6">
                      <path d="M0 0l5 6 5-6H0z" />
                    </svg>
                  </button>

                  {statusOpen && ( activeTab === 'hyperguest') && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden py-1">
                      {['All Status', 'Confirmed', 'Cancelled'].map((status) => (
                        <div 
                          key={status}
                          onClick={() => { setSelectedStatus(status); setStatusOpen(false); }}
                          className={`px-4 py-3 text-sm font-medium cursor-pointer hover:bg-[#f0fdf4] ${selectedStatus === status ? 'bg-[#f0fdf4] text-black' : 'text-gray-700 hover:text-black'}`}
                        >
                          {status}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button className="h-11 px-6 border border-gray-200 text-[#21a67a] rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-gray-50 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Clear
                </button>
                <button className="h-11 px-8 bg-[#21a67a] text-white rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-[#198d66] transition-all shadow-md whitespace-nowrap">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search
                </button>
              </div>
            </div>

            {/* Table Area */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-500 font-medium">Rows per page:</span>
                  <div className="relative">
                    <select className="border border-gray-200 rounded-lg pl-3 pr-8 py-1.5 text-sm focus:outline-none focus:border-[#21a67a] appearance-none bg-white font-medium">
                      <option>10</option>
                      <option>20</option>
                    </select>
                    <svg className="w-3 h-3 absolute right-2.5 top-3 text-gray-400 pointer-events-none" fill="currentColor" viewBox="0 0 10 6">
                      <path d="M0 0l5 6 5-6H0z" />
                    </svg>
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-5 py-2 rounded-lg font-bold text-[13px] hover:bg-gray-50 transition-colors shadow-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-[#2d2d30] text-white text-[12px] font-bold uppercase tracking-wider">
                      <th className="px-6 py-5">Source</th>
                      <th className="px-6 py-5">Booking ID</th>
                      <th className="px-6 py-5">Agency Reference</th>
                      <th className="px-6 py-5">Property Id</th>
                      <th className="px-6 py-5">Email</th>
                      <th className="px-6 py-5">Status</th>
                      <th className="px-6 py-5 flex items-center gap-1.5 cursor-pointer hover:text-gray-200 transition-colors">
                        Start Date
                        <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 10 6">
                          <path d="M0 0l5 6 5-6H0z" />
                        </svg>
                      </th>
                      <th className="px-6 py-5">End Date</th>
                      <th className="px-6 py-5">Total Price</th>
                      <th className="px-6 py-5">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {hyperGuestBookings.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage).map((b, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="bg-white border border-[#3b82f6] text-[#3b82f6] px-3 py-1 rounded-full text-[12px] font-bold shadow-sm inline-block">
                            {b.source}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[13px] font-medium text-gray-700">{b.id}</td>
                        <td className="px-6 py-4 text-[13px] font-medium text-gray-700">{b.ref}</td>
                        <td className="px-6 py-4 text-[13px] font-medium text-gray-700">{b.propertyId}</td>
                        <td className="px-6 py-4 text-[13px] font-medium text-gray-600">{b.email}</td>
                        <td className="px-6 py-4">
                          <span className={`${b.status === 'Cancelled' ? 'bg-red-500' : 'bg-green-500'} text-white px-4 py-1.5 rounded-full text-[11px] font-bold shadow-sm uppercase tracking-wide`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[13px] font-medium text-gray-700">{b.start}</td>
                        <td className="px-6 py-4 text-[13px] font-medium text-gray-700">{b.end}</td>
                        <td className="px-6 py-4 text-[13px] font-bold text-gray-800">{b.price}</td>
                        <td className="px-6 py-4">
                          <Link href={`/bookings/${b.id}`} className="p-2 hover:bg-gray-100 rounded-full transition-colors group flex items-center justify-center w-fit">
                            <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination Footer */}
              <div className="p-6 border-t border-gray-100 flex justify-between items-center text-sm">
                <div className="text-gray-500 font-medium">
                  Showing {(currentPage - 1) * rowsPerPage + 1}-{Math.min(currentPage * rowsPerPage, hyperGuestBookings.length)} of {hyperGuestBookings.length} records
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 text-gray-300 hover:text-gray-600 disabled:opacity-50 transition-colors" disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
                  </button>
                  <button className="p-2 text-gray-300 hover:text-gray-600 disabled:opacity-50 transition-colors" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                  </button>
                  
                  <div className="flex items-center gap-1 px-2">
                    {[1, 2].map(page => (
                      <button 
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold transition-all ${currentPage === page ? 'bg-[#5e5ce6] text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button className="p-2 text-gray-300 hover:text-gray-600 disabled:opacity-50 transition-colors" disabled={currentPage === 2} onClick={() => setCurrentPage(currentPage + 1)}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                  </button>
                  <button className="p-2 text-gray-300 hover:text-gray-600 disabled:opacity-50 transition-colors" disabled={currentPage === 2} onClick={() => setCurrentPage(2)}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#111] py-10 px-20 flex justify-between items-center text-xs font-medium border-t border-white/5">
        <div className="text-gray-500">
          © 2026-2027 ARAGO TRAVELS. All rights reserved.
        </div>
        <div className="text-gray-500">
          Developed by <span className="text-[#21a67a]">Mobiloitte Technologies India Pvt. Ltd.</span>
        </div>
      </footer>
    </div>
  );
}
