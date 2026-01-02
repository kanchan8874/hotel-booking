import React, { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, className = "", ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-surface-700 mb-1">
          {label}
        </label>
      )}
      <input
        ref={ref}
        className={`
          block w-full rounded-lg border-surface-200 shadow-sm 
          focus:border-brand-500 focus:ring-brand-500 sm:text-sm py-2 px-3
          placeholder:text-surface-400
          disabled:bg-surface-50 disabled:text-surface-500
          ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      )}
    </div>
  );
});

Input.displayName = "Input";
