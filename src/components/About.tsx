
import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-apex-light-gray" aria-labelledby="about-heading">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Logo Column */}
          <div className="relative opacity-0 animate-fade-in-up">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-xl bg-black flex items-center justify-center p-8">
              <img 
                src="https://i.imgur.com/05VaeB8.png" 
                alt="Apex Landscaping & Construction Logo" 
                className="w-full max-w-md mx-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-apex-tan rounded-lg -z-10" aria-hidden="true"></div>
          </div>
          
          {/* Content Column */}
          <div className="lg:pl-6 opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <p className="text-apex-green font-medium text-sm uppercase tracking-wider mb-2">About Us</p>
            <h2 id="about-heading" className="text-3xl md:text-4xl font-display font-medium text-apex-dark mb-6">Creating Exceptional Outdoor Spaces Since 2021</h2>
            
            <p className="text-apex-gray text-lg mb-6 leading-relaxed">
              At Apex Landscaping & Construction, we combine artistic vision with technical expertise to create outdoor spaces that inspire. Our dedicated team brings over a decade of experience and a passion for transforming properties across the region.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                "Certified Professionals",
                "Sustainable Practices",
                "Premium Materials",
                "Innovative Designs",
                "Clear Communication",
                "On-time Delivery"
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-apex-green mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-apex-gray">{item}</span>
                </div>
              ))}
            </div>
            
            <p className="text-apex-gray text-lg mb-8 leading-relaxed">
              Our mission is to exceed client expectations through meticulous attention to detail, transparent communication, and a commitment to quality that's evident in every project we undertake.
            </p>
            
            <Button 
              className="bg-apex-green hover:bg-apex-light-green text-white px-8 py-6 rounded-md btn-hover-effect"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              aria-label="Schedule a consultation - navigates to contact form"
            >
              Schedule a Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
