"use client";
import React, { useState, useEffect } from 'react';

export function StickySearchBar({ onTabChange, showHero = true }) {
  const [activeTab, setActiveTab] = useState('hotel');
  const [showCalendar, setShowCalendar] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);
  const [showRecentSearches, setShowRecentSearches] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [rooms, setRooms] = useState([{ adults: 1, children: 0, infants: 0 }]);
  const [selectedDates, setSelectedDates] = useState({
    checkIn: new Date(2025, 11, 31), // Dec 31, 2025
    checkOut: new Date(2026, 0, 1)   // Jan 1, 2026
  });

  const recentSearches = [
    "New Zealand - Dubai - United Arab Emirates",
    "New Zealand"
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Make sticky when scrolled past 200px
      setIsSticky(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  const formatDateRange = () => {
    const options = { month: 'short', day: 'numeric' };
    const checkIn = selectedDates.checkIn.toLocaleDateString('en-US', options);
    const checkOut = selectedDates.checkOut.toLocaleDateString('en-US', options);
    const year = selectedDates.checkOut.getFullYear();
    return `${checkIn} - ${checkOut}, ${year}`;
  };

  const getTotalGuests = () => {
    const total = rooms.reduce((sum, room) => sum + room.adults + room.children, 0);
    return `${rooms.length} Room${rooms.length > 1 ? 's' : ''}, ${total} Guest${total > 1 ? 's' : ''}`;
  };

  const updateRoom = (index, field, value) => {
    const newRooms = [...rooms];
    newRooms[index][field] = Math.max(0, value);
    setRooms(newRooms);
  };

  const addRoom = () => {
    setRooms([...rooms, { adults: 1, children: 0, infants: 0 }]);
  };

  const removeRoom = (index) => {
    if (rooms.length > 1) {
      setRooms(rooms.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="relative">
      {/* Hero Background Section */}
      {showHero && (
        <div 
          className="relative h-[380px] bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80')"
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>
          
          {/* Content - Centered */}
          <div className="relative max-w-7xl mx-auto px-6 pt-24 flex flex-col items-center">
            {/* Tabs - Centered */}
            <div className="flex gap-0 mb-6 border-[0.5px] border-white rounded-xl overflow-hidden">
              <button
                onClick={() => handleTabChange('hotel')}
                className={`px-10 py-2.5 font-semibold text-sm transition-all ${
                  activeTab === 'hotel'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-700/80 text-white hover:bg-gray-600/80'
                }`}
              >
                Hotel
              </button>
              <button
                onClick={() => handleTabChange('activity')}
                className={`px-10 py-2.5 font-semibold text-sm transition-all ${
                  activeTab === 'activity'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-700/80 text-white hover:bg-gray-600/80'
                }`}
              >
                Activities
              </button>
            </div>

            {/* Heading - Centered */}
            <h1 className="text-white text-3xl font-bold mb-6 text-center">
              {activeTab === 'hotel' ? 'Where do you want to stay?' : 'What activity are you looking for?'}
            </h1>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className={`transition-all duration-300 ${isSticky ? 'fixed top-0 left-0 right-0 z-50' : showHero ? 'absolute top-56 left-0 right-0 z-50' : 'relative z-50 mt-4'}`}>
        <div className="max-w-7xl mx-auto px-6  flex justify-center">
          <div className="bg-white rounded-xl shadow-lg p-4 w-full max-w-7xl py-7">
            {activeTab === 'hotel' ? (
              <div className="grid grid-cols-12 gap-3 items-end">
                {/* Hotel Search Fields */}
                <div className="col-span-4 relative">
                  <div className={`relative rounded-md ${showRecentSearches ? 'ring-2 ring-emerald-500 border-emerald-500' : ''}`}>
                    <input
                      type="text"
                      placeholder="Search destinations, hotels..."
                      onFocus={() => setShowRecentSearches(true)}
                      className="w-full px-4 py-3 border-2 border-emerald-500 rounded-md text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 pr-10"
                    />
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  
                  {/* Recent Searches Dropdown */}
                  {showRecentSearches && (
                    <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden min-w-[300px]">
                      <div className="px-4 py-2.5 bg-[#f8f9fa] border-b border-gray-100">
                        <span className="text-[10px] font-bold text-[#6b7280] uppercase tracking-wider">RECENT SEARCHES</span>
                      </div>
                      <div className="py-0">
                        {recentSearches.map((search, index) => (
                          <button
                            key={index}
                            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100 last:border-0 ${index === 0 ? 'bg-gray-50 border-x-2 border-x-emerald-500 border-y-2 border-y-emerald-500' : ''}`}
                            onClick={() => setShowRecentSearches(false)}
                          >
                            <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm text-[#1f2937] font-medium">{search}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="col-span-3 relative">
                  <div className={`relative ${showCalendar ? 'ring-2 ring-emerald-500 rounded-md' : ''}`}>
                    <input
                      type="text"
                      value={formatDateRange()}
                      readOnly
                      onClick={() => setShowCalendar(!showCalendar)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    />
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>

                  {/* Calendar Dropdown */}
                  {showCalendar && (
                    <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-2xl border border-gray-200 p-6 z-50 w-[640px]">
                      <div className="grid grid-cols-2 gap-8">
                        {/* January 2026 */}
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                              </svg>
                            </button>
                            <h3 className="font-bold text-gray-800">January 2026</h3>
                            <div className="w-7"></div>
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-gray-400 mb-4 tracking-widest">
                            <div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div><div>SUN</div>
                          </div>
                          <div className="grid grid-cols-7 gap-y-2 text-center text-sm font-medium">
                            {[...Array(31)].map((_, i) => {
                              const day = i + 1;
                              const isSelected = day === 2 || day === 3;
                              return (
                                <button
                                  key={i}
                                  className={`aspect-square flex items-center justify-center rounded-full transition-colors ${
                                    isSelected 
                                      ? 'bg-emerald-500 text-white font-bold' 
                                      : day < 4 ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-100'
                                  }`}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* February 2026 */}
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <div className="w-7"></div>
                            <h3 className="font-bold text-gray-800">February 2026</h3>
                            <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
                              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-gray-400 mb-4 tracking-widest">
                            <div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div><div>SUN</div>
                          </div>
                          <div className="grid grid-cols-7 gap-y-2 text-center text-sm font-medium">
                            {[...Array(28)].map((_, i) => {
                              const day = i + 1;
                              return (
                                <button
                                  key={i}
                                  className="aspect-square flex items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 transition-colors"
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="col-span-3 relative">
                  <div className={`relative ${showGuestPicker ? 'ring-2 ring-emerald-500 rounded-md' : ''}`}>
                    <input
                      type="text"
                      value={getTotalGuests()}
                      readOnly
                      onClick={() => setShowGuestPicker(!showGuestPicker)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    />
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>

                  {/* Guest Picker Dropdown */}
                  {showGuestPicker && (
                    <div className="absolute top-full mt-2 right-0 bg-[#f3f4f6] rounded-2xl shadow-2xl p-6 z-50 w-96 border border-gray-200">
                      <div className="flex items-center justify-between mb-6">
                        <span className="font-bold text-gray-800 text-lg">No. of Rooms</span>
                        <div className="relative">
                          <select
                            value={rooms.length}
                            onChange={(e) => {
                              const count = parseInt(e.target.value);
                              if (count > rooms.length) {
                                setRooms([...rooms, ...Array(count - rooms.length).fill({ adults: 1, children: 0, infants: 0 })]);
                              } else {
                                setRooms(rooms.slice(0, count));
                              }
                            }}
                            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500 text-gray-500 shadow-sm"
                          >
                            {[1, 2, 3, 4, 5].map(num => (
                              <option key={num} value={num}>{num} Room{num > 1 ? 's' : ''}</option>
                            ))}
                          </select>
                          <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {rooms.map((room, index) => (
                          <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-white">
                            <div className="flex items-center justify-between mb-4">
                              <span className="font-bold text-gray-800">Room {index + 1}</span>
                              <button className="text-emerald-500 hover:text-emerald-600 font-bold p-1">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                              {/* Adults */}
                              <div>
                                <div className="relative">
                                  <select
                                    value={room.adults}
                                    onChange={(e) => updateRoom(index, 'adults', parseInt(e.target.value))}
                                    className="appearance-none w-full bg-white border border-gray-200 rounded-lg px-2 py-2 pr-6 text-xs font-bold text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                  >
                                    {[1, 2, 3, 4, 5, 6].map(num => (
                                      <option key={num} value={num}>{num} Adult{num > 1 ? 's' : ''}</option>
                                    ))}
                                  </select>
                                  <svg className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              </div>
                              {/* Children */}
                              <div>
                                <div className="relative">
                                  <select
                                    value={room.children}
                                    onChange={(e) => updateRoom(index, 'children', parseInt(e.target.value))}
                                    className="appearance-none w-full bg-white border border-gray-200 rounded-lg px-2 py-2 pr-6 text-xs font-bold text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                  >
                                    {[0, 1, 2, 3, 4].map(num => (
                                      <option key={num} value={num}>{num} {num === 1 ? 'Child' : 'Children'}</option>
                                    ))}
                                  </select>
                                  <svg className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              </div>
                              {/* Infants */}
                              <div>
                                <div className="relative">
                                  <select
                                    value={room.infants}
                                    onChange={(e) => updateRoom(index, 'infants', parseInt(e.target.value))}
                                    className="appearance-none w-full bg-white border border-gray-200 rounded-lg px-2 py-2 pr-6 text-xs font-bold text-gray-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                                  >
                                    {[0, 1, 2].map(num => (
                                      <option key={num} value={num}>{num} Infant{num > 1 ? 's' : ''}</option>
                                    ))}
                                  </select>
                                  <svg className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 flex justify-end">
                        <button
                          onClick={() => setShowGuestPicker(false)}
                          className="bg-emerald-500 text-white px-10 py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-200"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-span-2">
                  <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-emerald-50 text-sm">
                    Search
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-3 items-end">
                {/* Activity Search Fields */}
                <div className="col-span-4 relative">
                  <div className={`relative rounded-md ${showRecentSearches ? 'ring-2 ring-emerald-500 border-emerald-500' : ''}`}>
                    <input
                      type="text"
                      placeholder="Search destination or city (optional)"
                      onFocus={() => setShowRecentSearches(true)}
                      className="w-full px-4 py-3 border-2 border-emerald-500 rounded-md text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 pr-10"
                    />
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>

                  {/* Recent Searches Dropdown for Activities */}
                  {showRecentSearches && (
                    <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden min-w-[300px]">
                      <div className="px-4 py-2.5 bg-[#f8f9fa] border-b border-gray-100">
                        <span className="text-[10px] font-bold text-[#6b7280] uppercase tracking-wider">RECENT SEARCHES</span>
                      </div>
                      <div className="py-0">
                        {recentSearches.map((search, index) => (
                          <button
                            key={index}
                            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left border-b border-gray-100 last:border-0 ${index === 0 ? 'bg-gray-50 border-x-2 border-x-emerald-500 border-y-2 border-y-emerald-500' : ''}`}
                            onClick={() => setShowRecentSearches(false)}
                          >
                            <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-sm text-[#1f2937] font-medium">{search}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-span-3">
                  <input
                    type="text"
                    placeholder="Search by activity name (optional)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="col-span-3">
                  <input
                    type="text"
                    placeholder="Search by supplier id (optional)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="col-span-2">
                  <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-emerald-50 text-sm">
                    Search
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(showCalendar || showGuestPicker || showRecentSearches) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowCalendar(false);
            setShowGuestPicker(false);
            setShowRecentSearches(false);
          }}
        />
      )}
    </div>
  );
}
