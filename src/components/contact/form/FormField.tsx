
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface FormFieldProps {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder: string;
  label: string;
  type?: string;
  required?: boolean;
  isTextarea?: boolean;
  error?: string;
}

export const FormField = ({
  id,
  name,
  value,
  onChange,
  placeholder,
  label,
  type = 'text',
  required = false,
  isTextarea = false,
  error
}: FormFieldProps) => {
  const hasError = !!error;
  
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-apex-dark">
        {label} {required && (
          <>
            <span className="text-red-500" aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      
      {isTextarea ? (
        <Textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`min-h-[120px] border-gray-200 focus:border-apex-green focus:ring-apex-green ${hasError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
        />
      ) : (
        <Input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`border-gray-200 focus:border-apex-green focus:ring-apex-green ${hasError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
        />
      )}
      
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
