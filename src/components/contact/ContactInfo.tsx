
import React from 'react';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

export const ContactInfo = () => {
  return (
    <div className="opacity-0 animate-fade-in-up">
      <p className="text-apex-green font-medium text-sm uppercase tracking-wider mb-2">Contact Us</p>
      <h2 id="contact-heading" className="text-3xl md:text-4xl font-display font-medium text-apex-dark mb-6">Let's Discuss Your Project</h2>
      
      <p className="text-apex-gray text-lg mb-8 leading-relaxed">
        Ready to transform your outdoor space? Get in touch with our team for a consultation and free estimate. We serve residential and commercial clients throughout Northeast Ohio.
      </p>
      
      <div className="space-y-6 mb-8">
        <div className="flex items-start">
          <Phone className="w-5 h-5 text-apex-green mt-1 mr-4" aria-hidden="true" />
          <div>
            <p className="font-medium text-apex-dark">Phone</p>
            <a 
              href="tel:440-821-5584" 
              className="text-apex-gray hover:text-apex-green transition-colors"
              aria-label="Call us at 440-821-5584"
            >
              440-821-5584
            </a>
          </div>
        </div>
        
        <div className="flex items-start">
          <Mail className="w-5 h-5 text-apex-green mt-1 mr-4" aria-hidden="true" />
          <div>
            <p className="font-medium text-apex-dark">Email</p>
            <a 
              href="mailto:apexlandscapingconstruction@gmail.com" 
              className="text-apex-gray hover:text-apex-green transition-colors break-all"
              aria-label="Email us at apexlandscapingconstruction@gmail.com"
            >
              apexlandscapingconstruction@gmail.com
            </a>
          </div>
        </div>
        
        <div className="flex items-start">
          <MapPin className="w-5 h-5 text-apex-green mt-1 mr-4" aria-hidden="true" />
          <div>
            <p className="font-medium text-apex-dark">Service Area</p>
            <p className="text-apex-gray">
              Serving all of Northeast Ohio, including Cleveland and surrounding suburbs
            </p>
          </div>
        </div>
      </div>
      
      <ContactFeatures />
    </div>
  );
};

// Additional component for the features section
const ContactFeatures = () => {
  const features = [
    "Free consultations and transparent quotes",
    "Fully licensed and insured professionals",
    "Premium materials and craftsmanship",
    "Timely project completion",
    "Comprehensive service offerings"
  ];

  return (
    <div className="bg-apex-light-tan p-6 rounded-lg border border-apex-tan">
      <h3 className="text-xl font-display font-medium text-apex-dark mb-4">Why Choose Apex</h3>
      
      <div className="space-y-3">
        {features.map((item, index) => (
          <div key={index} className="flex items-start">
            <CheckCircle className="w-5 h-5 text-apex-green mt-0.5 mr-3 flex-shrink-0" aria-hidden="true" />
            <span className="text-apex-gray">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
