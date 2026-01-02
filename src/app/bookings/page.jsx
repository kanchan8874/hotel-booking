"use client";
import { BookingsList } from '@/features/bookings/BookingsList';
import { useHeader } from '@/context/HeaderContext';
import { useEffect } from 'react';

export default function BookingsListPage() {
  const { setIsVisible } = useHeader();

  useEffect(() => {
    // Hide main header as this page has its own hero-integrated logo
    setIsVisible(false);
    return () => setIsVisible(true);
  }, [setIsVisible]);

  return <BookingsList />;
}
