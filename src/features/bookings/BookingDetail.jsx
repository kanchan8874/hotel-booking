"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export function BookingDetail({ id }) {
  const [activeTab, setActiveTab] = useState('details');
  const [isVoucherOpen, setIsVoucherOpen] = useState(false);

  const booking = {
    id: id || "1077901",
    ref: "myref-1234",
    property: "Property 19912",
    agencyRef: "myref-1234",
    checkIn: "Mar 06, 2025",
    checkOut: "Mar 07, 2025",
    totalPrice: "$1,158.08",
    created: "Not provided",
    paymentMethod: "credit_card",
    status: "Cancelled",
    guestInfo: {
      firstName: "Test",
      lastName: "Example",
      email: "anas.khan@mobiloitte.com",
      phone: "555-6162",
      address: "308 Negra Arroyo Lane",
      city: "Albuquerque",
      country: "US"
    },
    priceBreakdown: [
      { item: "Original amount", amount: "$173.00", description: "Including various taxes" },
      { item: "Adjustments", amount: "$827.00", description: "Total of price adjustments" },
      { item: "TESTING INCLUDED FEES of 10% per night", amount: "$15.99", description: "TESTING INCLUDED FEES of 10% per night (Included in price)" },
      { item: "TESTING ADD TAXES of 15% per room per night", amount: "$130.43", description: "TESTING ADD TAXES of 15% per room per night (Included in price)" },
    ],
    stayDetails: {
      occupancy: "2 Adults",
      board: "RO - Room Only",
      specialRequests: "Non-smoking room preferred; Twin bed please",
      remarks: "This is a general message that should be shown to the user before and after they make a reservation! Please note that this rate applies for daily use between the hours 10:00 and 16:00. It is NOT a nightly rate plan, and the guests should leave their rooms by 16:00 the same day as they checked-in"
    },
    cancellationPolicy: [
      { from: "Feb 11, 2025 09:01", to: "Feb 13, 2025 00:00", penalty: "See rate conditions" },
      { from: "Feb 13, 2025 00:00", to: "Feb 20, 2025 00:00", penalty: "See rate conditions" },
      { from: "Feb 20, 2025 00:00", to: "Feb 27, 2025 00:00", penalty: "$5.00" },
      { from: "Feb 27, 2025 00:00", to: "Mar 03, 2025 00:00", penalty: "$1,000.00" },
      { from: "Mar 03, 2025 00:00", to: "Mar 06, 2025 00:00", penalty: "$1,000.00" },
    ],
    rooms: [
      { name: "Double room", ratePlan: "Daily 10:00-16:00", guests: "2", board: "RO", price: "$1,158.08" }
    ]
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] no-scrollbar overflow-y-auto">
      {/* Premium Hero Section */}
      <div className="relative h-[280px] w-full overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1400" 
          alt="Hero"
          fill
          className="object-cover scale-105"
        />
        <div className="relative z-10 max-w-[1240px] mx-auto px-6 h-full flex flex-col justify-center">
          <Link href="/bookings" className="group flex items-center gap-3 text-white/90 hover:text-white mb-6 w-fit transition-all">
            <div className="bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20 group-hover:bg-white/20">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </div>
            <span className="text-[18px] font-bold tracking-tight">Back to Bookings</span>
          </Link>
          <div>
            <h2 className="text-white text-[32px] font-bold tracking-tight">Booking ID: <span className="text-[#21a67a]">#{booking.id}</span></h2>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 -mt-16 pb-12 space-y-5 relative z-20">
        
        {/* Summary Card with Glassmorphism influence */}
        <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-white p-7 flex flex-col lg:flex-row justify-between gap-6">
          <div className="space-y-5 flex-1">
            <div className="flex items-center gap-4">
               <div className="h-12 w-1.5 bg-[#21a67a] rounded-full" />
               <h3 className="text-[28px] font-bold text-[#1e293b]">{booking.ref}</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              <SummaryItem icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>} label="Property" value={booking.property} />
              <SummaryItem icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} label="Agency Reference" value={booking.agencyRef} />
              <SummaryItem icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} label="Check-In" value={booking.checkIn} />
              <SummaryItem icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} label="Check-Out" value={booking.checkOut} />
            </div>
          </div>

          <div className="flex flex-col items-end gap-6 lg:min-w-[340px] bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex flex-wrap justify-end gap-3 w-full">
              <span className="bg-red-500/10 text-red-600 border border-red-200 px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-wider shadow-sm">
                {booking.status}
              </span>
              <div className="flex gap-2">
                <ActionButton icon={<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>} />
                <button 
                  onClick={() => setIsVoucherOpen(true)}
                  className="flex items-center gap-2 bg-[#21a67a] text-white px-5 py-2.5 rounded-xl font-bold text-[13px] hover:bg-[#198d66] transition-all shadow-md"
                >
                  <span>View Voucher</span>
                </button>
              </div>
            </div>

            <div className="w-full space-y-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-[14px] font-bold text-slate-400 uppercase tracking-widest">Total Price</span>
                <span className="text-[32px] font-bold text-[#21a67a] tracking-tight">{booking.totalPrice}</span>
              </div>
              <DataRow label="Created On" value={booking.created} />
              <DataRow label="Payment" value={booking.paymentMethod} />
            </div>
          </div>
        </div>

        {/* Info Grid - Guest & Stay */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <SectionCard title="Lead Guest Info" icon={<svg className="w-6 h-6 text-[#21a67a]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}>
                <div className="grid grid-cols-2 gap-8">
                    <GuestDetail label="Name" value={`${booking.guestInfo.firstName} ${booking.guestInfo.lastName}`} />
                    <GuestDetail label="Email" value={booking.guestInfo.email} isEmail />
                    <GuestDetail label="Phone" value={booking.guestInfo.phone} />
                    <GuestDetail label="Address" value={`${booking.guestInfo.address}, ${booking.guestInfo.city}, ${booking.guestInfo.country}`} />
                </div>
            </SectionCard>

            <SectionCard title="Stay Details" icon={<svg className="w-6 h-6 text-[#21a67a]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>}>
                <div className="space-y-3">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[13px] text-slate-500 font-bold uppercase tracking-widest mb-3">Special Requests</p>
                <p className="text-[15px] font-bold text-slate-800 leading-relaxed italic border-l-4 border-[#21a67a] pl-5">
                  "{booking.stayDetails.specialRequests}"
                </p>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[13px] text-slate-500 font-bold uppercase tracking-widest mb-3">Staff Remarks</p>
                <p className="text-[14px] text-slate-600 font-medium leading-relaxed bg-white/50 p-4 rounded-xl">
                  {booking.stayDetails.remarks}
                </p>
              </div>
            </div>
            </SectionCard>
        </div>

        {/* Detailed Tables */}
        <div className="space-y-10">
            <EnhancedTable title="Price Breakdown" headers={['Item', 'Amount', 'Description']}>
                {booking.priceBreakdown.map((item, i) => (
                    <tr key={i} className="group hover:bg-[#21a67a]/5 transition-colors">
                        <td className="px-8 py-5 text-[14px] font-bold text-slate-700">{item.item}</td>
                        <td className="px-8 py-5 text-[15px] font-bold text-[#21a67a]">{item.amount}</td>
                        <td className="px-8 py-5 text-[14px] font-medium text-slate-500 italic group-hover:text-slate-700">{item.description}</td>
                    </tr>
                ))}
            </EnhancedTable>

            <EnhancedTable title="Cancellation Policy" headers={['From', 'To', 'Penalty']}>
                {booking.cancellationPolicy.map((policy, i) => (
                    <tr key={i} className="group hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-5 text-[14px] font-medium text-slate-700">{policy.from}</td>
                        <td className="px-8 py-5 text-[14px] font-medium text-slate-700">{policy.to}</td>
                        <td className="px-8 py-5 text-[14px] font-bold text-red-500 transition-transform origin-left">{policy.penalty}</td>
                    </tr>
                ))}
            </EnhancedTable>

            <EnhancedTable title="Rooms Configuration" headers={['Room Name', 'Rate Plan', 'Guests', 'Board', 'Price']}>
                <tbody className="divide-y divide-slate-100">
                    {booking.rooms.map((room, index) => (
                        <tr key={index} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="px-6 py-4">
                                <span className="text-[14px] font-bold text-slate-800 group-hover:text-[#21a67a] transition-colors">{room.name}</span>
                            </td>
                            <td className="px-6 py-4">
                                <span className="text-[13px] text-slate-500 font-medium">{room.ratePlan}</span>
                            </td>
                            <td className="px-6 py-4 text-center">
                                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-[12px] font-bold">{room.guests}</span>
                            </td>
                            <td className="px-6 py-4 text-[14px] font-medium text-slate-600">{room.board}</td>
                            <td className="px-6 py-4 text-[16px] font-bold text-[#21a67a]">{room.price}</td>
                        </tr>
                    ))}
                </tbody>
            </EnhancedTable>
        </div>
      </div>

      {/* Elegant Footer */}
      <footer className="bg-[#1e293b] py-12 px-10 text-xs font-bold border-t border-white/5">
        <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
                <div className="h-8 w-8 bg-[#21a67a] rounded-lg flex items-center justify-center text-white">AT</div>
                <p className="text-slate-400 tracking-widest uppercase">© 2026-2027 ARAGO TRAVELS. All rights reserved.</p>
            </div>
            <div className="text-slate-400 uppercase tracking-widest flex items-center gap-2">
                Designed & Developed by <span className="text-[#21a67a]">Mobiloitte Tech</span>
            </div>
        </div>
      </footer>

      {/* Voucher Modal */}
      {isVoucherOpen && (
        <VoucherModal 
          isOpen={isVoucherOpen} 
          onClose={() => setIsVoucherOpen(false)} 
          booking={booking} 
        />
      )}
    </div>
  );
}

// Sub-components for cleaner code
function SummaryItem({ icon, label, value }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-2.5 bg-slate-50 text-[#21a67a] rounded-xl border border-slate-100 shadow-sm">
                {icon}
            </div>
            <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
                <p className="text-[14px] text-slate-800 font-bold mt-0.5 line-clamp-1">{value}</p>
            </div>
        </div>
    );
}

function SectionCard({ title, icon, children }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-[#21a67a]/10 rounded-lg">{icon}</div>
                <h4 className="text-[18px] font-bold text-slate-800 tracking-tight">{title}</h4>
            </div>
            {children}
        </div>
    );
}

function GuestDetail({ label, value, isEmail }) {
    return (
        <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
            <p className={`text-[15px] font-bold text-slate-800 mt-1 ${isEmail ? 'text-blue-600 border-b border-blue-200 border-dotted w-fit' : ''}`}>{value}</p>
        </div>
    );
}

function DataRow({ label, value }) {
    return (
        <div className="flex justify-between items-center text-[14px]">
            <span className="font-bold text-slate-400 uppercase tracking-widest text-[11px]">{label}</span>
            <span className="font-bold text-slate-700">{value}</span>
        </div>
    );
}

function ActionButton({ icon }) {
    return (
        <button className="p-2 bg-white border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-[#21a67a] transition-all shadow-sm">
            {icon}
        </button>
    );
}

function EnhancedTable({ title, headers, children }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50">
                <h4 className="text-[18px] font-bold text-slate-800 tracking-tight">{title}</h4>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-900/5 text-slate-500 text-[11px] font-bold uppercase tracking-widest">
                            {headers.map((h, i) => (
                                <th key={i} className="px-6 py-3">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {children}
                    </tbody>
                </table>
            </div>
            <div className="h-2 bg-gradient-to-r from-[#21a67a]/10 via-transparent to-[#21a67a]/10" />
        </div>
    );
}

function VoucherModal({ isOpen, onClose, booking }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop with a softer blur */}
            <div 
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
                onClick={onClose}
            />
            
            {/* Modal Content - Dominant White, Balanced Spacing */}
            <div className="relative bg-white w-full max-w-[950px] h-[92vh] rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
                
                {/* Close Button - Clean & Subtle */}
                <button 
                    onClick={onClose}
                    className="absolute top-6 right-6 z-50 p-2.5 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-all border border-slate-100"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Scrollable Area - Professional Typography & Layout */}
                <div className="flex-1 overflow-y-auto p-10 no-scrollbar bg-white">
                    <div className="max-w-[820px] mx-auto space-y-8">
                        
                        {/* 1. Optimized Header Section */}
                        <div className="flex justify-between items-start border-b border-slate-100 pb-8">
                            <div className="space-y-3">
                                <h1 className="text-[26px] font-extrabold text-slate-900 tracking-tight">ARAGO TRAVELS LTD</h1>
                                <div className="text-[14px] text-slate-500 font-medium space-y-1">
                                    <p className="flex items-center gap-2">
                                        <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        128, City Road - London EC1V 2NX
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                        tejas@aragotravels.com
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                        +91 9820043603
                                    </p>
                                </div>
                            </div>
                            <div className="text-right space-y-4">
                                <span className="inline-block px-3 py-1 bg-slate-50 text-slate-400 text-[11px] font-bold uppercase tracking-[0.2em] rounded-md border border-slate-100">Consultant</span>
                                <div className="text-[14px] text-slate-800 space-y-1">
                                    <p className="font-extrabold text-[16px]">Tejas Vakil</p>
                                    <p className="font-medium text-slate-500">128, City Road</p>
                                    <p className="font-medium text-slate-500 underline decoration-slate-200">tejas@aragotravels.com</p>
                                    <p className="font-medium text-slate-500">+91 9820043603</p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Grid-based Voucher Details - Clean Typography */}
                        <div className="grid grid-cols-4 gap-x-8 gap-y-6">
                            <ModalInfo label="Voucher No" value={booking.id} />
                            <ModalInfo label="Hotel" value={booking.property} />
                            <ModalInfo label="Location" value="-" />
                            <ModalInfo label="Check-In" value={`Thu, ${booking.checkIn}`} />
                            <ModalInfo label="Check-Out" value={`Fri, ${booking.checkOut}`} />
                            <ModalInfo label="Nights" value="1" />
                            <ModalInfo label="Room" value="Double Room" />
                            <ModalInfo label="Board" value="Room Only (RO)" />
                            <ModalInfo label="Adults" value="1" />
                            <ModalInfo label="Children" value="-" />
                        </div>

                        {/* 3. Elegant Section Header Bar */}
                        <div className="space-y-6">
                            <div className="bg-[#2d5296] text-white px-7 py-3.5 rounded-xl flex justify-between items-center shadow-md">
                                <span className="text-[16px] font-bold tracking-tight">Voucher Details</span>
                                <span className="text-[13px] font-medium opacity-80 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                                    TBOH Confirmation: {booking.id}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-x-12 gap-y-6 px-2">
                                <ModalInfo label="Destination" value="-" uppercase={false} />
                                <ModalInfo label="Booked On" value="-" uppercase={false} />
                                <ModalInfo label="Room Details" value="Double Room" uppercase={false} />
                                <ModalInfo label="Guests" value="1 Adults · 0 Children" uppercase={false} />
                            </div>
                        </div>

                        {/* 4. Guest Itinerary - Light & Pro Table */}
                        <div className="space-y-6">
                            <h3 className="text-[19px] font-extrabold text-slate-900 tracking-tight pl-2 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-[#2d5296] rounded-full" />
                                Guest Itinerary / General Information
                            </h3>
                            <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                                <table className="w-full text-left text-[14px]">
                                    <thead className="bg-slate-50 text-slate-400 text-[11px] font-bold uppercase tracking-widest border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4">Rooms</th>
                                            <th className="px-6 py-4">Room type</th>
                                            <th className="px-6 py-4">Room Details</th>
                                            <th className="px-6 py-4 text-center">Adult(s)</th>
                                            <th className="px-6 py-4 text-center">Child</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
                                        <tr className="hover:bg-slate-50/30 transition-colors">
                                            <td className="px-6 py-5 font-bold text-slate-900 border-r border-slate-50">Room 1</td>
                                            <td className="px-6 py-5 border-r border-slate-50">Double Room</td>
                                            <td className="px-6 py-5 border-r border-slate-50">Inc. VAT is included in the rates</td>
                                            <td className="px-6 py-5 text-center border-r border-slate-50">1</td>
                                            <td className="px-6 py-5 text-center">0</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="flex justify-between items-center px-2">
                                <p className="text-[15px] font-bold text-slate-800">Guest Nationality: <span className="text-[#2d5296]">US</span></p>
                            </div>
                        </div>

                        {/* 5. Special Blocks - Soft Spacing */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <h3 className="text-[16px] font-bold text-slate-900 uppercase tracking-widest text-[12px] opacity-40">Special Request</h3>
                                <p className="text-[15px] text-slate-700 font-medium leading-relaxed bg-slate-50/50 p-5 rounded-xl border border-dashed border-slate-200">
                                    {booking.stayDetails.specialRequests}
                                </p>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-[16px] font-bold text-slate-900 uppercase tracking-widest text-[12px] opacity-40">Hotel Rules</h3>
                                <p className="text-[13px] text-slate-500 font-medium leading-relaxed">
                                    Guests must comply with the property's check-in/check-out times and cancellation policies. Pets and late-night parties are not permitted.
                                </p>
                            </div>
                        </div>

                        {/* 6. Cancellation Table - Enterprise Style */}
                        <div className="space-y-5">
                            <h3 className="text-[18px] font-extrabold text-slate-900 tracking-tight pl-2 flex items-center gap-2">
                                <div className="w-1 h-5 bg-red-500/30 rounded-full" />
                                Cancellation & Charges (Per Room)
                            </h3>
                            <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
                                <table className="w-full text-left text-[13px]">
                                    <thead className="bg-[#fdf2f2] text-red-900/40 text-[11px] font-bold uppercase tracking-widest border-b border-red-500/10">
                                        <tr>
                                            <th className="px-6 py-3.5">Cancelled on or After</th>
                                            <th className="px-6 py-3.5">Cancelled on or Before</th>
                                            <th className="px-6 py-3.5 text-right">Cancellation Charges</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
                                        {booking.cancellationPolicy.map((p, i) => (
                                            <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                                                <td className="px-6 py-4 border-r border-slate-50">{p.from.split(' ')[0]}</td>
                                                <td className="px-6 py-4 border-r border-slate-50">{p.to.split(' ')[0]}</td>
                                                <td className="px-6 py-4 text-right font-extrabold text-slate-900">
                                                    {p.penalty === 'See rate conditions' ? '$0.00' : p.penalty}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="bg-red-50/50 border border-red-100/50 p-3 rounded-lg flex items-center gap-3">
                                <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                                <p className="text-[10px] font-bold text-red-900/40 uppercase tracking-widest">
                                    Early check out will attract full cancellation charges unless otherwise specified.
                                </p>
                            </div>
                        </div>

                        {/* 7. Map & Contact - Dominant White / Airy */}
                        <div className="grid grid-cols-2 gap-10 pt-4">
                            <div className="space-y-3">
                                <h3 className="text-[16px] font-extrabold text-slate-900">Hotel Map</h3>
                                <div className="relative h-[200px] rounded-2xl overflow-hidden border border-slate-100 shadow-lg group">
                                    <Image 
                                        src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=600"
                                        alt="Map"
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-all" />
                                    <button className="absolute top-3 left-3 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-[11px] font-extrabold text-[#2d5296] shadow-xl border border-white hover:bg-white transition-all">
                                        View larger map
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-5 pt-1">
                                <h3 className="text-[16px] font-extrabold text-slate-900">Emergency support</h3>
                                <div className="space-y-4 text-[13px]">
                                    <div className="flex gap-3 items-start">
                                        <div className="p-2.5 bg-blue-50 text-[#2d5296] rounded-xl border border-blue-100"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg></div>
                                        <div>
                                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Contact No</p>
                                            <p className="text-slate-800 font-extrabold text-[14px]">+44 330 818 6434</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 items-start">
                                        <div className="p-2.5 bg-green-50 text-[#21a67a] rounded-xl border border-green-100"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                                        <div>
                                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Support Email</p>
                                            <p className="text-slate-800 font-extrabold text-[13px] underline decoration-slate-200 underline-offset-4">support@aragotravels.com</p>
                                        </div>
                                    </div>
                                    <p className="text-[12px] text-slate-400 font-medium leading-relaxed italic border-l-2 border-slate-100 pl-3">
                                        Mon–Fri 9:30am–5:30pm, Sat 10am–3pm.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fixed Footer Actions - Modern & High-End */}
                <div className="p-8 border-t border-slate-100 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.02)] flex flex-col md:flex-row justify-between items-center gap-8 px-12">
                    <div className="space-y-1">
                        <p className="text-[11px] font-extrabold text-slate-900 uppercase tracking-[0.2em] opacity-40">Agency Reference: MYREF-1234</p>
                        <p className="text-[12px] font-bold text-slate-400 tracking-tight">Generated on January 2, 2026 at 06:40 PM</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-14 py-4 bg-[#21a67a] text-white rounded-2xl font-extrabold text-[16px] hover:bg-[#198d66] transition-all shadow-xl shadow-green-900/20 active:scale-95">
                            Print
                        </button>
                        <button 
                            onClick={onClose}
                            className="px-14 py-4 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl font-extrabold text-[16px] hover:bg-slate-50 hover:border-slate-200 transition-all active:scale-95"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ModalInfo({ label, value, uppercase = true }) {
    return (
        <div className="space-y-1">
            <span className={`text-[11px] font-bold text-slate-400 tracking-widest block opacity-70 ${uppercase ? 'uppercase' : ''}`}>{label}</span>
            <span className="text-[15px] font-extrabold text-slate-900 leading-tight block tracking-tight">{value}</span>
        </div>
    );
}
