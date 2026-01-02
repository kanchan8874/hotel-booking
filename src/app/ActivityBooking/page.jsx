"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ActivityBooking } from '@/features/activities/ActivityBooking';
import { activities } from '@/data/mockData';
import { useHeader } from '@/context/HeaderContext';
import { useEffect } from 'react';

function BookingPageContent() {
  const { setIsVisible } = useHeader();
  const searchParams = useSearchParams();
  const activityId = searchParams.get('id');
  
  useEffect(() => {
    setIsVisible(false);
    return () => setIsVisible(true);
  }, [setIsVisible]);

  // Find activity by ID or fallback to the first one (for demo)
  const activity = activities.find(a => a.id === activityId) || activities[0];

  return (
    <ActivityBooking 
      activity={activity} 
      onBack={() => window.location.href = '/'} 
    />
  );
}

export default function ActivityBookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <BookingPageContent />
    </Suspense>
  );
}
