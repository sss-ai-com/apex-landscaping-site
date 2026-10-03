
import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Hammer, Ruler, Shovel, Scissors, Trees, Construction, Home, 
  Droplets, Warehouse, LucideProps, PencilRuler,
  Flower, Wind, Trash2, PanelTop, Wrench
} from 'lucide-react';

interface ServiceItemProps {
  title: string;
  description: string;
  icon: React.ElementType<LucideProps>;
}

const ServiceItem = ({ title, description, icon: Icon }: ServiceItemProps) => (
  <div className="flex flex-col items-start gap-2 p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
    <div className="p-3 bg-apex-light-tan rounded-full mb-2">
      <Icon className="w-6 h-6 text-apex-green" />
    </div>
    <h3 className="text-lg font-display font-medium text-apex-dark">{title}</h3>
    <p className="text-apex-gray text-sm">{description}</p>
  </div>
);

const featuredServices = [
  {
    title: "Weekly Maintenance",
    description: "Regular upkeep to keep your property looking pristine year-round.",
    image: "https://imgur.com/CYIBn1D.jpg"
  },
  {
    title: "Landscape Design",
    description: "Custom designs that balance aesthetics, functionality, and sustainability.",
    image: "https://imgur.com/fZNTNmu.jpg"
  },
  {
    title: "Hardscape Construction",
    description: "Premium patios, walls, and walkways built to last generations.",
    image: "https://imgur.com/aq7gMhj.jpg"
  },
  {
    title: "Outdoor Living",
    description: "Transform your backyard into a functional extension of your home.",
    image: "https://imgur.com/n6a3MIT.jpg"
  }
];

const allServices = [
  { title: "Weekly Maintenance", description: "Regular maintenance to keep your property looking its best", icon: Wrench },
  { title: "Landscape Design", description: "Custom designs that balance aesthetics and functionality", icon: PencilRuler },
  { title: "Mulch & Rock Installations", description: "Quality mulch and rock for beautiful, low-maintenance beds", icon: Shovel },
  { title: "Deep Bed Edging & Trimming", description: "Precise edging for clean, defined landscape features", icon: Scissors },
  { title: "Bed Installs / Tear Out", description: "Expert installation or removal of landscape beds", icon: Flower },
  { title: "Tree & Stump Removal", description: "Safe removal of trees and stumps of any size", icon: Trees },
  { title: "Yard Installs", description: "Complete yard installations and renovations", icon: Home },
  { title: "Retaining & Seating Walls", description: "Sturdy, attractive walls that add function and beauty", icon: Construction },
  { title: "Paver Patios", description: "Beautiful, durable paver installations for outdoor living", icon: Construction },
  { title: "Concrete Projects", description: "Driveways, patios, pads and more", icon: Ruler },
  { title: "Drainage Solutions", description: "Effective drainage systems to protect your property", icon: Droplets },
  { title: "Decks & Pergolas", description: "Custom outdoor structures for shade and relaxation", icon: PanelTop },
  { title: "Land Clearing", description: "Efficient clearing for new construction or landscaping", icon: Warehouse },
  { title: "Power Washing", description: "Professional cleaning for hardscapes and exteriors", icon: Wind },
  { title: "Demolition & Debris Removal", description: "Thorough removal of unwanted structures and materials", icon: Trash2 }
];

const Services = () => {
  const handleSeeMore = () => {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-apex-light-tan">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 opacity-0 animate-fade-in-up">
          <p className="text-apex-green font-medium text-sm uppercase tracking-wider mb-2">Our Expertise</p>
          <h2 className="text-3xl md:text-4xl font-display font-medium text-apex-dark mb-6">Comprehensive Landscaping & Construction Services</h2>
          <p className="text-apex-gray text-lg">From regular maintenance to complete outdoor transformations, our expert team delivers exceptional results that exceed expectations.</p>
        </div>
        
        {/* Featured Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {featuredServices.map((service, index) => (
            <div 
              key={service.title} 
              className="service-card opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-80 object-cover rounded-lg"
                loading="lazy"
              />
              <div className="service-card-content">
                <h3 className="text-xl font-display font-medium mb-2">{service.title}</h3>
                <p className="text-white/80 text-sm">{service.description}</p>
                <Button 
                  onClick={handleSeeMore}
                  variant="outline" 
                  className="mt-4 bg-transparent border border-white/40 text-white hover:bg-white/10 transition-colors"
                >
                  See More
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Our Expert Services Section */}
        <div className="mb-16 opacity-0 animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl font-display font-medium text-apex-dark text-center mb-12">Our Expert Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allServices.map((service, index) => (
              <ServiceItem 
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <h3 className="text-2xl font-display font-medium text-apex-dark mb-6 text-center">Ready to Transform Your Outdoor Space?</h3>
          
          <div className="mt-8 text-center">
            <Button 
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-apex-green hover:bg-apex-light-green text-white px-8 py-6 rounded-md btn-hover-effect"
            >
              Request a Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
