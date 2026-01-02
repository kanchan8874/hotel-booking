import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function ActivityBooking({ activity, onBack }) {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showLightbox, setShowLightbox] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Picker States
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTravellerPicker, setShowTravellerPicker] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [bookingStep, setBookingStep] = useState('details'); // 'details' or 'form'
  const [activeFormSection, setActiveFormSection] = useState(1); // 1: Contact, 2: Activity, 3: Pickup
  const [selectedTime, setSelectedTime] = useState(null);
  const [travellers, setTravellers] = useState({
    adults: 2,
    youth: 0,
    children: 0
  });

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 14)); // Viewing date (Initial: Jan 14, 2026)
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 0, 14)); // Actually selected date

  if (!activity) return null;

  // Calendar Helpers
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const prevMonth = (e) => {
    e.stopPropagation();
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const nextMonth = (e) => {
    e.stopPropagation();
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleDateClick = (day) => {
    setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
    setShowDatePicker(false);
  };

  const isSelected = (day) => {
    return selectedDate.getDate() === day && 
           selectedDate.getMonth() === currentDate.getMonth() && 
           selectedDate.getFullYear() === currentDate.getFullYear();
  };

  const formatDateLabel = (date) => {
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = weekdays[date.getDay()];
    const day = date.getDate();
    const monthName = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${dayName}, ${day} ${monthName} ${year}`;
  };

  // Generate calendar days
  const calendarDays = [];
  const startDay = firstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  const totalDays = daysInMonth(currentDate.getFullYear(), currentDate.getMonth());

  for (let i = 0; i < startDay; i++) calendarDays.push(null);
  for (let i = 1; i <= totalDays; i++) calendarDays.push(i);

  const updateTraveller = (type, increment) => {
    setTravellers(prev => ({
      ...prev,
      [type]: Math.max(0, prev[type] + (increment ? 1 : -1))
    }));
  };

  const galleryImages = [
    activity.image,
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1433086566270-27a0506e81a3?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200"
  ];

  const accordions = [
    { id: 'included', title: "What's included" },
    { id: 'inclusions', title: "Inclusions Details" },
    { id: 'exclusions', title: "Exclusions Details" },
    { id: 'excluded', title: "What's excluded" },
    { id: 'knowBefore', title: "Things to Know Before You Go" },
    { id: 'attention', title: "Attention Details" },
    { id: 'questions', title: "Booking Questions" },
    { id: 'vendor', title: "Vendor Details" },
  ];

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setShowLightbox(true);
  };

  if (bookingStep === 'form') {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* New Hero Header (Image 1 match) */}
        <div className="relative h-[220px] w-full">
          <Image 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200"
            alt="Hero"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          
          <div className="absolute inset-0 max-w-[1400px] mx-auto px-8 flex items-center justify-between">
            <div className="flex flex-col gap-3 mt-4">
              <Link href="/" className="flex items-center gap-4 group">
                <img src="/LogoNeww.svg" alt="Logo" className="h-12 w-auto transition-transform group-hover:scale-105" />
                <h1 className="text-white text-[28px] font-bold tracking-tight uppercase">
                  ARAGO TRAVELS
                </h1>
              </Link>
              <h2 className="text-white text-[32px] font-bold tracking-tight leading-none mt-3">
                Activity Booking Details
              </h2>
            </div>

            <button 
              onClick={() => setBookingStep('details')}
              className="bg-[#21a67a] hover:bg-[#198d66] text-white px-6 py-2.5 rounded-full flex items-center gap-2 font-bold transition-all shadow-xl text-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to Activities</span>
            </button>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-8 py-10 grid grid-cols-12 gap-8">
          {/* Form Left Side */}
          <div className="col-span-8 space-y-6">
            <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-semibold">1</div>
                <h3 className="text-[18px] font-bold text-black">Contact Details</h3>
              </div>

              <p className="text-gray-500 text-[13px] font-medium mb-8">We'll use this information to send you confirmation and updates about your booking.</p>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-black">First Name *</label>
                  <input type="text" placeholder="Enter your first name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-black">Last Name *</label>
                  <input type="text" placeholder="Enter your last name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-bold text-black">Enter Your Age</label>
                  <input type="number" placeholder="Enter your age" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[13px] font-semibold text-black">Nationality *</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm appearance-none bg-white">
                      <option>Select Nationality</option>
                    </select>
                    <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[13px] font-semibold text-black">Email Address *</label>
                  <input type="email" placeholder="Enter your email address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm transition-all" />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[13px] font-bold text-black">Phone Number</label>
                  <div className="flex gap-2">
                    <input type="text" defaultValue="+91" className="w-16 px-3 py-3 rounded-xl border border-gray-200 text-sm text-center" />
                    <input type="tel" placeholder="Enter your phone number" className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm transition-all" />
                  </div>
                </div>
              </div>

              {activeFormSection === 1 && (
                <button 
                  onClick={() => setActiveFormSection(2)}
                  className="w-full mt-10 bg-[#21a67a] hover:bg-[#1a8a64] text-white font-bold py-3.5 rounded-xl text-[16px] transition-all"
                >
                  Next
                </button>
              )}
            </div>

            {/* Section 2: Activity Details */}
            <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-4">
              <div 
                onClick={() => setActiveFormSection(2)}
                className={`bg-[#f8fafc] rounded-2xl p-4 flex items-center justify-between border border-gray-100 cursor-pointer hover:bg-gray-100 transition-all ${activeFormSection === 2 ? 'ring-2 ring-[#21a67a]/10' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${activeFormSection === 2 ? 'bg-black text-white' : 'bg-gray-200 text-gray-400'}`}>2</div>
                  <h3 className={`text-[17px] font-bold ${activeFormSection === 2 ? 'text-[#1e293b]' : 'text-gray-400'}`}>Activity Details</h3>
                </div>
                {activeFormSection !== 2 && (
                  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </div>
              
              {activeFormSection === 2 && (
                <div className="p-4 pt-6 space-y-6">
                  <p className="text-gray-500 text-[13px] font-medium">Please provide any additional details for your activity.</p>
                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-black">Special Requirements</label>
                    <textarea 
                      placeholder="Any special requests or details..." 
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#21a67a] outline-none text-sm transition-all min-h-[80px] resize-none"
                    />
                  </div>
                  <button 
                    onClick={() => setActiveFormSection(3)}
                    className="w-full bg-[#21a67a] hover:bg-[#1a8a64] text-white font-bold py-3.5 rounded-xl text-[16px] transition-all"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {/* Section 3: PickUp Details */}
            <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-4">
              <div 
                onClick={() => setActiveFormSection(3)}
                className={`bg-[#f8fafc] rounded-2xl p-4 flex items-center justify-between border border-gray-100 cursor-pointer hover:bg-gray-100 transition-all ${activeFormSection === 3 ? 'ring-2 ring-[#21a67a]/10' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${activeFormSection === 3 ? 'bg-black text-white' : 'bg-gray-200 text-gray-400'}`}>3</div>
                  <h3 className={`text-[17px] font-bold ${activeFormSection === 3 ? 'text-[#1e293b]' : 'text-gray-400'}`}>PickUp Details</h3>
                </div>
                {activeFormSection !== 3 && (
                  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </div>

              {activeFormSection === 3 && (
                <div className="mt-6 border border-gray-100 rounded-3xl p-8 bg-white">
                  <div className="grid grid-cols-2 gap-12">
                    {/* Pick Up Location */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#21a67a] flex items-center justify-center text-white shadow-lg shadow-[#21a67a]/20">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                          </svg>
                        </div>
                        <span className="text-[17px] font-bold text-black">Pick Up Location</span>
                      </div>
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="Click to select pickup location..." 
                          className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-[#21a67a] outline-none text-[14px] font-medium bg-[#f0f9f6] transition-all shadow-sm"
                        />
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#21a67a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                      </div>
                    </div>

                    {/* Drop Off Location */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#3b82f6] flex items-center justify-center text-white shadow-lg shadow-[#3b82f6]/20">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                          </svg>
                        </div>
                        <span className="text-[17px] font-bold text-black">Drop Off Location</span>
                      </div>
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="Click to select dropoff location..." 
                          className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:border-[#21a67a] outline-none text-[14px] font-medium bg-white transition-all shadow-sm"
                        />
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form Right Side Summary */}
          <div className="col-span-4 space-y-6">
            <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm p-6 space-y-6 relative overflow-hidden">
              <div className="flex gap-4">
                <div className="flex-1">
                  <h4 className="text-[15px] font-bold text-black leading-snug mb-1">
                    {activity.name}
                  </h4>
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="flex text-yellow-400">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>
                    <span className="text-[11px] font-bold text-gray-400">0 (0)</span>
                  </div>
                  <div className="text-[11px] font-bold text-[#21a67a]">by Iceland Paradise Tours</div>
                  <div className="text-[11px] font-bold text-gray-400 mt-1">English Tour</div>
                </div>
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src={activity.image} alt="Activity" width={80} height={80} className="object-cover w-full h-full" />
                </div>
              </div>

              <div className="space-y-2 border-t border-gray-50 pt-6">
                <div className="flex justify-between text-[13px] font-bold">
                  <span className="text-gray-400">Date</span>
                  <span className="text-gray-800">{formatDateLabel(selectedDate).split(' ').slice(1).join(' ')}</span>
                </div>
                <div className="flex justify-between text-[13px] font-bold">
                  <span className="text-gray-400">Time</span>
                  <span className="text-gray-800">{selectedTime}</span>
                </div>
                <div className="flex justify-between text-[13px] font-bold">
                  <span className="text-gray-400">Travellers</span>
                  <span className="text-gray-800">{travellers.adults} Adults</span>
                </div>
              </div>

              <div className="bg-[#f0f9f6] border border-[#d1ebd8] rounded-xl p-4 flex gap-3">
                <div className="w-5 h-5 rounded-full bg-[#21a67a] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-[11px] font-bold text-[#1a8a64] leading-relaxed">
                  Free cancellation before 12:00 PM on {formatDateLabel(new Date(selectedDate.getTime() + 86400000)).split(' ').slice(1).join(' ')} (tour local time)
                </p>
              </div>

              <div className="border border-[#21a67a] rounded-xl p-4 flex items-center justify-between">
                <span className="text-[14px] font-bold text-black uppercase">Total</span>
                <span className="text-[18px] font-bold text-[#21a67a]">${((travellers.adults * 708.43) + (travellers.youth * 500) + (travellers.children * 300)).toFixed(2)}</span>
              </div>

              {/* Payment Method & How it works (Image 1/2 Match) */}
              <div className="space-y-6 pt-2">
                <h5 className="text-[14px] font-bold text-black uppercase">Payment Method</h5>
                
                <div className="space-y-4">
                  <div className="text-[13px] font-bold text-black">Reserve & Pay Later</div>
                  <div className="border border-gray-200 rounded-xl p-4 flex items-start gap-3 bg-gray-50/50">
                    <div className="w-5 h-5 rounded-full border-2 border-[#21a67a] flex items-center justify-center p-1 mt-0.5">
                      <div className="w-full h-full rounded-full bg-[#21a67a]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeWidth={2} /></svg>
                        <span className="text-[13px] font-bold text-gray-800">Book now, pay manually to agent</span>
                      </div>
                      <div className="inline-block px-2 py-1 rounded bg-gray-100 text-[11px] font-bold text-[#21a67a] border border-gray-200">
                        USD {((travellers.adults * 708.43) + (travellers.youth * 500) + (travellers.children * 300)).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {/* How it works box */}
                  <div className="bg-[#f0f9f6] border border-[#d1ebd8] rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full border border-[#21a67a] flex items-center justify-center">
                        <svg className="w-3 h-3 text-[#21a67a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-[12px] font-bold text-black">How it works:</span>
                    </div>
                    <div className="space-y-1.5 pl-7">
                      <p className="text-[11px] font-semibold text-gray-600">1. Reserve your booking now (free)</p>
                      <p className="text-[11px] font-semibold text-gray-600">2. Agent will collect payment manually</p>
                      <p className="text-[11px] font-semibold text-gray-600">3. Booking will be confirmed after payment</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full bg-[#21a67a] hover:bg-[#1a8a64] text-white font-bold py-3.5 rounded-xl text-[16px] transition-all shadow-lg">
              Submit Booking
            </button>
          </div>
        </div>

        {/* Footer (Image Match) */}
        <footer className="mt-20 bg-[#111111] text-white py-6 border-t border-white/5">
          <div className="max-w-[1400px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[12px] font-medium text-gray-400">
              © 2024-2025 ARAGO TRAVELS. All rights reserved.
            </div>
            <div className="text-[12px] font-medium text-gray-400">
              Developed by <span className="text-[#21a67a] font-bold">Mobiloitte Technologies India Pvt. Ltd.</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Lightbox Modal */}
      {showLightbox && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col">
          {/* Lightbox Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h4 className="text-white font-bold text-lg truncate pr-10">
              {activity.name} - {currentImageIndex + 1} of {galleryImages.length}
            </h4>
            <div className="flex items-center gap-4">
              <button className="text-white hover:text-[#21a67a] transition-colors p-2">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </button>
              <button 
                onClick={() => setShowLightbox(false)}
                className="text-white hover:text-[#eb4833] transition-colors p-2"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Lightbox Main Image */}
          <div className="flex-1 relative flex items-center justify-center p-12">
            <button 
              onClick={() => setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1))}
              className="absolute left-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm z-10"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="relative w-full h-full max-w-5xl">
              <Image 
                src={galleryImages[currentImageIndex]} 
                alt="Full View"
                fill
                className="object-contain"
                priority
              />
            </div>

            <button 
              onClick={() => setCurrentImageIndex((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0))}
              className="absolute right-8 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all backdrop-blur-sm z-10"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Thumbnails Footer */}
          <div className="bg-black/50 backdrop-blur-lg p-6 flex justify-center gap-2 overflow-x-auto">
            {galleryImages.map((img, i) => (
              <button 
                key={i}
                onClick={() => setCurrentImageIndex(i)}
                className={`relative w-16 h-12 rounded-lg overflow-hidden flex-shrink-0 transition-all border-2 ${currentImageIndex === i ? 'border-[#21a67a] opacity-100 scale-110' : 'border-transparent opacity-50 hover:opacity-100'}`}
              >
                <Image src={img} alt={`Thumb ${i}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hero Header */}
      <div className="relative h-[240px] w-full">
        <Image 
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1600"
          alt="Hero"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="absolute inset-0 max-w-[1400px] mx-auto px-8 flex items-center justify-between">
          <div className="flex flex-col gap-5 mt-4">
            <Link href="/" className="flex items-center gap-4 pl-4 border-l-[3px] border-[#21a67a] group">
              <img 
                src="/LogoNeww.svg" 
                alt="Logo" 
                className="h-10 w-auto transition-transform group-hover:scale-105"
              />
              <h1 className="text-white text-[24px] font-bold tracking-tight uppercase">
                ARAGO TRAVELS
              </h1>
            </Link>
            
            <h2 className="text-white text-[42px] font-bold tracking-tight leading-none pl-4">
              Activity Booking
            </h2>
          </div>

          <div className="mt-16">
            <button 
              onClick={onBack}
              className="bg-[#21a67a] hover:bg-[#198d66] text-white px-8 py-3 rounded-full flex items-center gap-3 font-bold transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to Activities</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-8 py-12">
        {/* Gallery Section - Full Width */}
        <div className="grid grid-cols-12 gap-4 h-[440px] mb-12">
          <div 
            onClick={() => openLightbox(0)}
            className="col-span-8 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <Image 
              src={galleryImages[0]} 
              alt={activity.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 z-10">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
              1/{galleryImages.length}
            </div>
          </div>
          <div className="col-span-4 grid grid-rows-2 gap-4 h-full">
            <div 
              onClick={() => openLightbox(1)}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <Image 
                src={galleryImages[1]} 
                alt="Gallery 2"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div 
              onClick={() => openLightbox(2)}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <Image 
                src={galleryImages[2]} 
                alt="Gallery 3"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Info Grid - Reorganized */}
        <div className="grid grid-cols-12 gap-12">
          {/* Left Side: About & Details */}
          <div className="col-span-8 space-y-12">
            {/* Title & Rating */}
            <div className="space-y-4">
              <h3 className="text-[28px] font-bold text-black leading-tight">
                {activity.name}
              </h3>
              <div className="flex items-center gap-4">
                <div className="bg-[#21a67a] text-white px-3 py-1.5 rounded-lg flex items-center gap-2 font-bold text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  0
                </div>
                <span className="text-gray-400 font-bold text-sm">No Rating (0 reviews)</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442a.562.562 0 01.313.988l-4.114 3.535a.563.563 0 00-.182.557l1.103 5.34a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.103-5.34a.563.563 0 00-.182-.557l-4.114-3.535a.562.562 0 01.313-.988l5.518-.442a.563.563 0 00.475-.345l2.125-5.111z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="space-y-6">
              <h4 className="text-2xl font-bold text-black uppercase tracking-tight">About</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="font-bold text-black text-[15px]">Tour timings and Pickup :</p>
                  <p className="text-gray-600 font-semibold text-[15px]">
                    This tour starts the afternoon at 13:00 and ends the next day at 13:00. We pick and drop you back
                  </p>
                </div>
                
                <div className="space-y-2">
                  <p className="font-bold text-black text-[15px] uppercase">GLAMPING</p>
                  <div className={`relative ${!showFullDescription ? 'max-h-[100px] overflow-hidden' : ''}`}>
                    <p className="text-gray-600 font-semibold text-[15px] leading-relaxed">
                      <span className="font-bold text-black">As something completely new,</span> We launch glamping as part of the experience in Denmark. The glamping tents are part of the vision to create Scandinavia's leading nature attraction. The tents are inspired by traditional yurts from the plains of Mongolia, imported from the United States, and now developed to be part of Camp Adventure. The tents are insulated ...
                      {showFullDescription && (
                        <span>
                           The tents are uniquely designed to provide a comfortable stay while being close to nature. Each tent features premium bedding and a private deck with stunning views of the forest.
                        </span>
                      )}
                    </p>
                    {!showFullDescription && (
                      <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-white to-transparent" />
                    )}
                  </div>
                  
                  <button 
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    className="flex items-center gap-1.5 text-black font-bold text-[15px] hover:text-[#21a67a] transition-colors mt-2"
                  >
                    <span>{showFullDescription ? 'Read less' : 'Read more'}</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${showFullDescription ? 'rotate-180' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-y-4 border-t border-gray-100 pt-8">
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-5 h-5 flex-shrink-0 text-gray-800">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-[15px] text-gray-600">0</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-5 h-5 flex-shrink-0 text-gray-800">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-[15px] text-gray-600">Duration: 2 days</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-5 h-5 flex-shrink-0 text-gray-800">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-[15px] text-gray-600">Start time: Check availability</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-5 h-5 flex-shrink-0 text-gray-800">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-semibold text-[15px] text-gray-600">Mobile ticket</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-5 h-5 flex-shrink-0 text-gray-800">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-[15px] text-gray-600">Guidance Type: Guided</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-5 h-5 flex-shrink-0 text-gray-800">
                  <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <span className="font-semibold text-[15px] text-gray-600">Live guide: English</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="space-y-2 border-t border-gray-100 pt-10">
              {accordions.map((acc) => (
                <div key={acc.id} className="border-b border-gray-100 last:border-0 py-4">
                  <button 
                    onClick={() => setActiveAccordion(activeAccordion === acc.id ? null : acc.id)}
                    className="w-full flex items-center justify-between text-lg font-bold text-black group"
                  >
                    <span>{acc.title}</span>
                    <svg 
                      className={`w-6 h-6 transition-transform duration-300 ${activeAccordion === acc.id ? 'rotate-180' : ''}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {activeAccordion === acc.id && (
                    <div className="mt-4 text-gray-500 font-medium pb-4">
                      Details for {acc.title} will appear here.
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Booking Sidebar */}
          <div className="col-span-4">
            <div className="top-28 bg-white rounded-[34px] border border-gray-300 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-8">
              <div className="space-y-6">
                <div>
                  <div className="text-[28px] font-bold text-[#64748b] leading-tight">$708.43</div>
                  <div className="text-gray-500 text-[11px] font-semibold mt-1 uppercase tracking-wider">PER ADULT (1 PASSENGER)</div>
                </div>

                <div className="space-y-4">
                  <h5 className="text-[15px] font-bold text-black">Select date and traveller</h5>
                  
                  <div className="flex gap-3 relative">
                    {/* Date Picker Trigger */}
                    <div 
                      onClick={() => {
                        setShowDatePicker(!showDatePicker);
                        setShowTravellerPicker(false);
                      }}
                      className={`flex-1 border-2 rounded-2xl p-4 flex items-center justify-between transition-all cursor-pointer ${showDatePicker ? 'border-[#21a67a] bg-[#f0f9f6]' : 'border-gray-200'}`}
                    >
                      <span className="text-[13px] font-medium text-black">{formatDateLabel(selectedDate)}</span>
                      <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>

                    {/* Date Picker Dropdown (Image 0 match) */}
                    {showDatePicker && (
                      <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white border-2 border-[#21a67a] rounded-3xl shadow-xl z-50 overflow-hidden">
                        <div className="p-6 text-left">
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-1.5">
                              <span className="text-lg font-bold text-black">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
                              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <div className="flex items-center gap-4">
                              <button 
                                onClick={prevMonth}
                                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition-all font-bold"
                              >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                                </svg>
                              </button>
                              <button 
                                onClick={nextMonth}
                                className="w-8 h-8 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-[#21a67a] transition-all font-bold"
                              >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-7 text-center mb-4">
                            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                              <span key={day} className="text-[11px] font-bold text-black">{day}</span>
                            ))}
                          </div>
                          
                          <div className="grid grid-cols-7 gap-y-3 text-center">
                            {calendarDays.map((day, i) => {
                              if (day === null) return <span key={`empty-${i}`} />;
                              const active = isSelected(day);
                              const isAvailable = [2, 14].includes(day); // Placeholder fallback
                              return (
                                <button 
                                  key={day}
                                  onClick={(e) => { e.stopPropagation(); handleDateClick(day); }}
                                  className={`h-9 flex items-center justify-center rounded-full text-[13px] font-bold transition-all ${active ? 'bg-[#21a67a] text-white shadow-lg' : isAvailable ? 'border-2 border-[#21a67a] text-black hover:bg-[#f0f9f6]' : 'text-gray-400 hover:text-black'}`}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Traveller Picker Trigger */}
                    <div 
                      onClick={() => {
                        setShowTravellerPicker(!showTravellerPicker);
                        setShowDatePicker(false);
                      }}
                      className={`w-[84px] border-2 rounded-2xl p-4 flex items-center justify-center gap-2 transition-all cursor-pointer ${showTravellerPicker ? 'border-[#21a67a] bg-[#f0f9f6]' : 'border-gray-200'}`}
                    >
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" />
                      </svg>
                      <span className="text-[13px] font-bold text-black">{travellers.adults + travellers.youth + travellers.children}</span>
                    </div>

                    {/* Traveller Picker Dropdown (Image 1 match) */}
                    {showTravellerPicker && (
                      <div className="absolute top-[calc(100%+8px)] right-0 w-[240px] bg-white border-2 border-[#21a67a] rounded-[24px] shadow-xl z-50 overflow-hidden text-left">
                        <div className="p-5 space-y-6">
                          <div className="space-y-4">
                            {/* Adults */}
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <div className="text-[13px] font-bold text-black">Adults</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tight font-sans">NO. OF ADULT</div>
                              </div>
                              <div className="flex items-center gap-3">
                                <button onClick={(e) => { e.stopPropagation(); updateTraveller('adults', false); }} className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold pb-1 hover:bg-gray-800">-</button>
                                <span className="text-sm font-bold w-4 text-center">{travellers.adults}</span>
                                <button onClick={(e) => { e.stopPropagation(); updateTraveller('adults', true); }} className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold pb-1 hover:bg-gray-800">+</button>
                              </div>
                            </div>

                            {/* Children (11-16) */}
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <div className="text-[13px] font-bold text-black">Children</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tight font-sans">NO. OF YOUTH (11 - 16)</div>
                              </div>
                              <div className="flex items-center gap-3">
                                <button onClick={(e) => { e.stopPropagation(); updateTraveller('youth', false); }} className={`w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold pb-1 ${travellers.youth === 0 ? 'bg-gray-200 text-gray-400' : 'bg-black text-white'}`}>-</button>
                                <span className="text-sm font-bold w-4 text-center">{travellers.youth}</span>
                                <button onClick={(e) => { e.stopPropagation(); updateTraveller('youth', true); }} className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold pb-1 hover:bg-gray-800">+</button>
                              </div>
                            </div>

                            {/* Children (6-10) */}
                            <div className="flex items-center justify-between">
                              <div className="space-y-0.5">
                                <div className="text-[13px] font-bold text-black">Children</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tight font-sans">NO. OF CHILD (6 - 10)</div>
                              </div>
                              <div className="flex items-center gap-3">
                                <button onClick={(e) => { e.stopPropagation(); updateTraveller('children', false); }} className={`w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold pb-1 ${travellers.children === 0 ? 'bg-gray-200 text-gray-400' : 'bg-black text-white'}`}>-</button>
                                <span className="text-sm font-bold w-4 text-center">{travellers.children}</span>
                                <button onClick={(e) => { e.stopPropagation(); updateTraveller('children', true); }} className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xl font-bold pb-1 hover:bg-gray-800">+</button>
                              </div>
                            </div>
                          </div>

                          <button 
                            onClick={(e) => { e.stopPropagation(); setShowTravellerPicker(false); }}
                            className="w-full bg-[#21a67a] text-white font-bold py-2.5 rounded-xl text-[14px] hover:bg-[#1a8a64] transition-colors"
                          >
                            Update search
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="py-2">
                  <div className="flex items-center gap-1.5 text-[13px] font-bold text-black">
                    <span>Cancellation Policy</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-400 font-medium">No availability for this date</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border-[1.5px] border-[#21a67a] space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-[15px] font-bold text-black leading-tight">
                      Private Glamping in Copenhagen
                    </div>
                    <div className="w-6 h-6 rounded-full border-2 border-black flex items-center justify-center p-1 mt-0.5 flex-shrink-0">
                      <div className="w-full h-full rounded-full bg-black" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="text-[13px] font-bold text-gray-500">{travellers.adults} ADULTS × $708.43</div>
                    <div className="text-[17px] font-bold text-black">Total ${((travellers.adults * 708.43) + (travellers.youth * 500) + (travellers.children * 300)).toFixed(2)}</div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">
                      (PRICE INCLUDES TAXES AND BOOKING FEES)
                    </div>

                    {/* Time Selection (Image 0 match) */}
                    <div className="pt-2 space-y-3">
                      <div className="grid grid-cols-3 gap-2">
                        {['12:00 am', '12:15 am', '12:30 am'].map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-1 rounded-full border-[1.5px] text-[11px] font-bold transition-all ${selectedTime === time ? 'bg-[#f0f9f6] border-[#21a67a] text-black' : 'border-black text-black hover:border-gray-400'}`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                      <button className="text-[11px] font-bold text-black hover:underline px-1">Show More</button>
                    </div>
                  </div>

                  {!selectedTime && (
                    <div className="bg-[#f3f4f6] text-gray-500 text-center py-3.5 rounded-xl text-[13px] font-medium border border-transparent">
                      Not available for this date
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => selectedTime && setBookingStep('form')}
                  className={`w-full font-bold py-3.5 rounded-xl text-[15px] transition-all shadow-lg ${selectedTime ? 'bg-[#21a67a] hover:bg-[#1a8a64] text-white' : 'bg-[#9ed2c2] text-white cursor-not-allowed'}`}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
