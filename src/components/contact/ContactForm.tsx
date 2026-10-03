
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { FormField } from './form/FormField';
import { ServiceSelect } from './form/ServiceSelect';
import { SubmitButton } from './form/SubmitButton';
import { PrivacyNotice } from './form/PrivacyNotice';
import { validateEmail } from './form/validationUtils';

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type FormErrors = {
  [key in keyof FormData]?: string;
};

export const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    // Validate name (required)
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    // Validate email (required and format)
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Validate message (required)
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide some details about your project';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      // Scroll to the first error
      const firstErrorField = document.querySelector('[aria-invalid="true"]');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      toast({
        title: "Form validation failed",
        description: "Please check the form for errors and try again.",
        variant: "destructive",
        duration: 5000,
      });
      
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Send form data to the webhook
      const response = await fetch('https://n8n.srv894169.hstgr.cloud/webhook/apex-construction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
          timestamp: new Date().toISOString(),
          source: window.location.href
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit form');
      }
      
      toast({
        title: "Message sent!",
        description: "We'll be in touch with you shortly.",
        duration: 5000,
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
      setErrors({});
    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
      <h3 id="contact-form-heading" className="text-2xl font-display font-medium text-apex-dark mb-6">Request a Free Quote</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6" aria-labelledby="contact-form-heading" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Smith"
            label="Full Name"
            required
            error={errors.name}
          />
          
          <FormField
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            label="Email Address"
            type="email"
            required
            error={errors.email}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(440) 821-5584"
            label="Phone Number"
            type="tel"
            error={errors.phone}
          />
          
          <ServiceSelect
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            label="Service Interested In"
            error={errors.service}
          />
        </div>
        
        <FormField
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project or service needs..."
          label="Project Details"
          required
          isTextarea
          error={errors.message}
        />
        
        <SubmitButton isSubmitting={isSubmitting} />
        
        <PrivacyNotice />
      </form>
    </div>
  );
};
