
import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface SubmitButtonProps {
  isSubmitting: boolean;
}

export const SubmitButton = ({ isSubmitting }: SubmitButtonProps) => {
  return (
    <Button 
      type="submit" 
      className="w-full bg-apex-green hover:bg-apex-light-green text-white px-8 py-6 rounded-md btn-hover-effect relative overflow-hidden"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
      aria-live="polite"
    >
      {isSubmitting ? (
        <div className="flex items-center justify-center">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
          <span className="animate-pulse">Sending...</span>
        </div>
      ) : "Submit Request"}
      
      {isSubmitting && (
        <div className="absolute bottom-0 left-0 h-1 bg-white/30 animate-pulse">
          <div 
            className="h-full bg-white/80"
            style={{
              width: '100%',
              animation: 'loading 2s ease-in-out infinite',
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes loading {
          0% { width: 0%; }
          50% { width: 100%; }
          100% { width: 0%; }
        }
      `}</style>
    </Button>
  );
};
