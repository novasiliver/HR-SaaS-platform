/**
 * DEMO COMPONENT - NOT FUNCTIONAL
 * This is a demo checkbox component for demonstration purposes only.
 */

import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className={className}>
      <label className="flex items-center space-x-2 cursor-pointer">
        <input
          type="checkbox"
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          {...props}
        />
        {label && (
          <span className={`text-sm ${error ? 'text-red-600' : 'text-gray-700'}`}>
            {label}
          </span>
        )}
      </label>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};
