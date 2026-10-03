
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { handleKeyboardEvent } from '@/lib/utils';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-apex-dark text-white" role="contentinfo" aria-label="Site footer">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo and About */}
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold">
              <span className="text-white">APEX</span>
              <span className="text-apex-green ml-1">Landscaping</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Premium landscaping and construction services for residential and commercial properties throughout Northeast Ohio.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 pt-4" aria-label="Social media links">
              <a 
                href="#" 
                className="bg-white/10 hover:bg-apex-green transition-colors duration-300 rounded-full p-2.5"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-apex-green transition-colors duration-300 rounded-full p-2.5"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-apex-green transition-colors duration-300 rounded-full p-2.5"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 hover:bg-apex-green transition-colors duration-300 rounded-full p-2.5"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 id="quick-links-heading" className="text-lg font-display font-medium mb-6">Quick Links</h4>
            <ul className="space-y-3" aria-labelledby="quick-links-heading">
              {[
                { name: 'Home', id: '' },
                { name: 'Services', id: 'services' },
                { name: 'Projects', id: 'gallery' },
                { name: 'About Us', id: 'about' },
                { name: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => scrollToSection(link.id)} 
                    onKeyDown={(e) => handleKeyboardEvent(() => scrollToSection(link.id), e)}
                    className="text-gray-400 hover:text-apex-green hover:translate-x-1 transition-all duration-300"
                    aria-label={`Navigate to ${link.name}`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h4 id="services-heading" className="text-lg font-display font-medium mb-6">Our Services</h4>
            <ul className="space-y-3" aria-labelledby="services-heading">
              {[
                'Landscape Design',
                'Weekly Maintenance',
                'Hardscaping',
                'Outdoor Living',
                'Construction Projects',
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollToSection('services')}
                    onKeyDown={(e) => handleKeyboardEvent(() => scrollToSection('services'), e)}
                    className="text-gray-400 hover:text-apex-green hover:translate-x-1 transition-all duration-300"
                    aria-label={`Learn about ${service}`}
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 id="contact-info-heading" className="text-lg font-display font-medium mb-6">Contact Us</h4>
            <ul className="space-y-4" aria-labelledby="contact-info-heading">
              <li className="flex items-center space-x-3 text-gray-400">
                <span className="font-medium text-white">Phone:</span>
                <a 
                  href="tel:440-821-5584" 
                  className="hover:text-apex-green transition-colors"
                  aria-label="Call us at 440-821-5584"
                >
                  440-821-5584
                </a>
              </li>
              <li className="flex flex-col space-y-1 text-gray-400">
                <span className="font-medium text-white">Email:</span>
                <a 
                  href="mailto:apexlandscapingconstruction@gmail.com" 
                  className="hover:text-apex-green transition-colors break-all"
                  aria-label="Email us at apexlandscapingconstruction@gmail.com"
                >
                  apexlandscapingconstruction@gmail.com
                </a>
              </li>
              <li className="flex flex-col space-y-1 text-gray-400">
                <span className="font-medium text-white">Hours:</span>
                <p>Monday-Friday: 8am-6pm</p>
                <p>Saturday: 9am-4pm</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="bg-black/30 py-6">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} Apex Landscaping & Construction. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a 
              href="#" 
              className="text-gray-400 text-sm hover:text-apex-green transition-colors"
              aria-label="Privacy Policy"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="text-gray-400 text-sm hover:text-apex-green transition-colors"
              aria-label="Terms of Service"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
