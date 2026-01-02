import { BookingHistory } from '@/features/dashboard/BookingHistory';

export const metadata = {
  title: "My Bookings | Arago Travels",
};

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-surface-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-surface-900 mb-8">Booking History</h1>
        <BookingHistory />
      </div>
    </main>
  );
}
