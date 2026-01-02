"use client";
import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ProfileView() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card title="Personal Information">
         <div className="flex items-center gap-6 p-6 border-b border-surface-100">
            <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center text-2xl font-bold text-brand-700">
              JD
            </div>
            <div>
              <h2 className="text-xl font-bold text-surface-900">Jane Doe</h2>
              <p className="text-surface-500">Premium Agent • Elite Travel Agency</p>
            </div>
         </div>
         
         <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Input label="First Name" defaultValue="Jane" disabled />
               <Input label="Last Name" defaultValue="Doe" disabled />
            </div>
            <Input label="Email Address" defaultValue="jane.doe@agency.com" disabled />
            <div className="pt-2">
               <Button variant="outline">Change Email</Button>
            </div>
         </div>
      </Card>

      <Card>
         <div className="p-6">
           <h3 className="text-lg font-bold text-surface-900 mb-4">Security</h3>
           <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-surface-900">Password</p>
                <p className="text-sm text-surface-500">Last changed 3 months ago</p>
              </div>
              <Button variant="outline">Update Password</Button>
           </div>
         </div>
      </Card>
    </div>
  );
}
