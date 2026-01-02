import { BookingSummary } from '@/features/booking/BookingSummary';

export const metadata = {
  title: "Confirm Booking | Arago Travels",
};

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-surface-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-surface-900 mb-8">Review & Book</h1>
        <BookingSummary />
      </div>
    </main>
  );
}
