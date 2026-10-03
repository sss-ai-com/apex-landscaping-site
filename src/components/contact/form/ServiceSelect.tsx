
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ServiceSelectProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  label: string;
  error?: string;
}

export const ServiceSelect = ({
  id,
  name,
  value,
  onChange,
  label,
  error
}: ServiceSelectProps) => {
  const hasError = !!error;
  
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-apex-dark">
        {label}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full rounded-md border py-2 pl-3 pr-10 text-apex-gray shadow-sm focus:outline-none focus:ring-1 text-base ${
          hasError 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
            : 'border-gray-200 focus:border-apex-green focus:ring-apex-green'
        }`}
        aria-label="Select a service you're interested in"
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
      >
        <option value="">Select a service</option>
        <option value="Weekly Maintenance">Weekly Maintenance</option>
        <option value="Landscape Design">Landscape Design</option>
        <option value="Hardscaping">Hardscaping</option>
        <option value="Construction">Construction</option>
        <option value="Tree Services">Tree Services</option>
        <option value="Other">Other</option>
      </select>
      
      {hasError && (
        <Alert 
          variant="destructive" 
          className="py-2 px-3 mt-1 text-sm bg-red-50 border-red-200 text-red-600"
          id={`${id}-error`}
        >
          <AlertDescription className="text-xs">{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
};
