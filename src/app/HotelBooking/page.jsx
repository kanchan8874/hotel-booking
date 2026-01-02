"use client";
import React, { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { HotelBooking } from '@/features/hotels/HotelBooking';
import { hotels } from '@/data/mockData';
import { useHeader } from '@/context/HeaderContext';

function HotelBookingPageContent() {
  const { setIsVisible } = useHeader();
  const searchParams = useSearchParams();
  const hotelId = searchParams.get('id');
  
  useEffect(() => {
    setIsVisible(false);
    return () => setIsVisible(true);
  }, [setIsVisible]);

  // Find hotel by ID or fallback to the first one
  const hotel = hotels.find(h => h.id === hotelId) || hotels[0];

  return (
    <HotelBooking 
      hotel={hotel} 
      onBack={() => window.location.href = '/'} 
    />
  );
}

export default function HotelBookingPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HotelBookingPageContent />
    </Suspense>
  );
}
