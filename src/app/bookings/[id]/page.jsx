"use client";
import { useEffect } from 'react';
import { BookingDetail } from '@/features/bookings/BookingDetail';
import { useHeader } from '@/context/HeaderContext';
import { useParams } from 'next/navigation';

export default function BookingDetailPage() {
  const { id } = useParams();
  const { setIsVisible } = useHeader();

  useEffect(() => {
    setIsVisible(false);
    return () => setIsVisible(true);
  }, [setIsVisible]);

  return <BookingDetail id={id} />;
}
