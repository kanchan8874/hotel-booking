"use client";
import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

const bookings = [
  { id: 'TRV-88293', client: 'John Doe', service: 'Grand Plaza Hotel', dates: 'Oct 12 - 15', status: 'confirmed', type: 'hotel', price: 1020 },
  { id: 'TRV-88102', client: 'Sarah Smith', service: 'NYC Helicopter Tour', dates: 'Sep 28', status: 'completed', type: 'activity', price: 210 },
  { id: 'TRV-87991', client: 'Mike Ross', service: 'Brooklyn Bridge Hotel', dates: 'Sep 10 - 12', status: 'cancelled', type: 'hotel', price: 560 },
];

export function BookingHistory() {
  const [activeTab, setActiveTab] = useState('hotel');
  const [filter, setFilter] = useState('');

  const filteredBookings = bookings.filter(b => 
    b.type === activeTab && 
    (b.client.toLowerCase().includes(filter.toLowerCase()) || b.id.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex gap-2">
            <Button 
              variant={activeTab === 'hotel' ? 'primary' : 'ghost'} 
              onClick={() => setActiveTab('hotel')}
            >
              Hotels
            </Button>
            <Button 
              variant={activeTab === 'activity' ? 'primary' : 'ghost'} 
              onClick={() => setActiveTab('activity')}
            >
              Activities
            </Button>
        </div>
        <div className="w-full sm:w-64">
           <Input 
             placeholder="Search by Client or Ref..." 
             value={filter}
             onChange={(e) => setFilter(e.target.value)}
           />
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id} noPadding className="flex flex-col md:flex-row items-center p-4 gap-4">
             <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                   <h3 className="text-lg font-bold text-surface-900 truncate">{booking.service}</h3>
                   <Badge variant={
                     booking.status === 'confirmed' ? 'success' : 
                     booking.status === 'completed' ? 'neutral' : 'error'
                   }>
                     {booking.status.toUpperCase()}
                   </Badge>
                </div>
                <div className="text-sm text-surface-500 flex gap-4">
                   <span>Ref: <span className="font-mono text-surface-700">{booking.id}</span></span>
                   <span>Client: {booking.client}</span>
                   <span>Dates: {booking.dates}</span>
                </div>
             </div>
             
             <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                <div className="text-right mr-4 hidden md:block">
                   <div className="text-sm text-surface-500">Total</div>
                   <div className="font-bold text-surface-900">${booking.price}</div>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                   <Button variant="outline" size="sm" className="flex-1 md:flex-none">Voucher</Button>
                   <Button variant="outline" size="sm" className="flex-1 md:flex-none">Invoice</Button>
                </div>
             </div>
          </Card>
        ))}

        {filteredBookings.length === 0 && (
          <div className="text-center py-12 text-surface-500">
            No bookings found.
          </div>
        )}
      </div>
    </div>
  );
}
