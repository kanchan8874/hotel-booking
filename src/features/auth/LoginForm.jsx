"use client";
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

export function LoginForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login
    window.location.href = '/';
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-surface-900">Welcome Back</h1>
        <p className="text-surface-500 mt-2">Sign in to your agent portal</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input 
          label="Email Address" 
          type="email" 
          placeholder="agent@agency.com"
          required 
        />
        
        <div>
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            required 
          />
          <div className="flex justify-end mt-1">
            <Link 
              href="/forgot-password" 
              className="text-xs font-medium text-brand-600 hover:text-brand-700"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button fullWidth size="lg">Sign In</Button>
      </form>
    </Card>
  );
}
