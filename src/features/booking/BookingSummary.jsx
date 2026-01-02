"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

export function BookingSummary() {
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <div className="max-w-xl mx-auto text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-surface-900 mb-2">Booking Confirmed!</h1>
        <p className="text-surface-600 mb-8">Ref: #TRV-88293</p>
        <div className="flex justify-center gap-4">
           <Button variant="outline">Download Voucher</Button>
           <Button onClick={() => window.location.href = '/'}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Client Details */}
      <div className="lg:col-span-2 space-y-6">
         <Card title="Client Details">
            <h2 className="text-lg font-bold text-surface-900 mb-4 px-6 pt-6">Client Information</h2>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select 
                 label="Title"
                 options={[{value: 'mr', label: 'Mr'}, {value: 'ms', label: 'Ms'}]}
              />
              <Input label="First Name" placeholder="John" />
              <Input label="Last Name" placeholder="Doe" />
              <Input label="Email" type="email" placeholder="client@email.com" />
              <Input label="Phone Number" type="tel" placeholder="+1 234 567 890" />
            </div>
         </Card>

         <Card>
            <h2 className="text-lg font-bold text-surface-900 mb-4 px-6 pt-6">Special Requests</h2>
            <div className="p-6">
              <textarea 
                className="w-full rounded-lg border-surface-200 shadow-sm focus:border-brand-500 focus:ring-brand-500 p-3 text-sm min-h-[100px]"
                placeholder="Any special requests for the hotel..."
              />
            </div>
         </Card>
      </div>

      {/* Booking Overview Sidebar */}
      <div className="lg:col-span-1">
         <Card noPadding className="sticky top-24">
            <div className="relative h-48">
              <Image 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600" 
                alt="Hotel"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-surface-900">Grand Plaza Hotel</h3>
              <p className="text-sm text-surface-500 mb-4">New York, USA</p>
              
              <div className="space-y-3 pt-4 border-t border-surface-100">
                 <div className="flex justify-between text-sm">
                    <span className="text-surface-600">Check-in</span>
                    <span className="font-medium">Oct 12, 2024</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-surface-600">Check-out</span>
                    <span className="font-medium">Oct 15, 2024</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-surface-600">Guests</span>
                    <span className="font-medium">2 Adults</span>
                 </div>
              </div>

              <div className="mt-6 pt-4 border-t border-surface-100">
                 <div className="flex justify-between items-end mb-1">
                   <span className="text-surface-600 font-medium">Total Price</span>
                   <span className="text-2xl font-bold text-brand-700">$1,020</span>
                 </div>
                 <div className="text-xs text-right text-green-600 font-medium">Free Cancellation until Oct 10</div>
              </div>

              <div className="mt-6">
                 <Button fullWidth size="lg" onClick={() => setConfirmed(true)}>
                   Confirm Booking
                 </Button>
              </div>
            </div>
         </Card>
      </div>
    </div>
  );
}
