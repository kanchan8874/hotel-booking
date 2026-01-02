"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card className="w-full max-w-md mx-auto shadow-xl text-center p-8">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-surface-900 mb-2">Check your inbox</h2>
        <p className="text-surface-600 mb-6">
          We have sent a password reset link to your email address.
        </p>
        <Link href="/login">
          <Button variant="outline" fullWidth>Back to Login</Button>
        </Link>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-surface-900">Reset Password</h1>
        <p className="text-surface-500 mt-2">Enter your email to receive instructions</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input 
          label="Email Address" 
          type="email" 
          placeholder="agent@agency.com"
          required 
        />
        
        <Button fullWidth size="lg">Send Reset Link</Button>

        <div className="text-center">
          <Link 
            href="/login" 
            className="text-sm font-medium text-surface-600 hover:text-surface-900"
          >
            Back to Login
          </Link>
        </div>
      </form>
    </Card>
  );
}
