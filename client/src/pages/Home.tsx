import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Instagram, Mail, Phone, Heart } from "lucide-react";
import { useServices } from "@/hooks/use-services";
import { ServiceCard } from "@/components/ServiceCard";
import { BookingSummary } from "@/components/BookingSummary";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Button } from "@/components/ui/button";
import type { ServiceResponse } from "@shared/routes";
import { Separator } from "@/components/ui/separator";

// Simple groupBy helper
const groupBy = (array: ServiceResponse[], key: keyof ServiceResponse) => {
  return array.reduce((result, currentValue) => {
    // Force the key to be treated as a string for indexing
    const groupKey = String(currentValue[key]);
    (result[groupKey] = result[groupKey] || []).push(currentValue);
    return result;
  }, {} as Record<string, ServiceResponse[]>);
};

export default function Home() {
  const { data: services, isLoading, error } = useServices();
  const [selectedServices, setSelectedServices] = useState<ServiceResponse[]>([]);

  const toggleService = (service: ServiceResponse) => {
    setSelectedServices(prev => {
      const exists = prev.find(s => s.id === service.id);
      if (exists) {
        return prev.filter(s => s.id !== service.id);
      }
      return [...prev, service];
    });
  };

  const categories = services ? groupBy(services, 'category') : {};

  // Sort categories if needed, or define specific order
  const sortedCategories = Object.keys(categories).sort();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-destructive">
        Error loading services. Please try again later.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Unsplash abstract light purple/white texture */}
          <img 
            src="https://images.unsplash.com/photo-1618588507085-c79565432917?auto=format&fit=crop&q=80&w=2000"
            alt="Background Texture"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl px-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-6xl md:text-8xl font-medium tracking-tight text-foreground/90">
              MMIV
            </h1>
            <p className="font-body text-xl md:text-2xl text-primary font-medium tracking-[0.2em] mt-2 uppercase">
              Premium Beauty Services
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-xl mx-auto"
          >
            <p className="text-muted-foreground text-lg font-light leading-relaxed">
              Enhancing, refining, and celebrating individuality through beauty.
              Rooted in a genuine love for the art.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Services (8 cols) */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* About Section */}
            <section className="space-y-6">
              <div className="flex items-center gap-4">
                <Heart className="w-5 h-5 text-primary" />
                <h2 className="text-3xl font-display font-semibold">About Us</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                MMIV Premium Beauty Services is a beauty brand rooted in a genuine love for the art that beauty is. 
                We aim to give you neat, clean, and custom services tailored to your preference. Our focus is on 
                quality and building a relationship and environment that allows you to freely and truly pay for 
                what you want. At MMIV, our goal is to help our clients discover who they are through what we 
                create—enhancing, refining, and celebrating individuality through beauty.
              </p>
            </section>

            {/* Service Menu */}
            <div id="services">
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-primary/20 flex-1" />
                <h2 className="text-3xl font-display font-semibold text-center px-4">Our Menu</h2>
                <div className="h-px bg-primary/20 flex-1" />
              </div>
              
              <div className="space-y-12">
                {sortedCategories.map((category) => (
                  <div key={category} className="space-y-6">
                    <h3 className="text-xl font-medium text-primary tracking-wider uppercase pl-2 border-l-4 border-primary/30">
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {categories[category].map((service) => (
                        <ServiceCard
                          key={service.id}
                          service={service}
                          isSelected={selectedServices.some(s => s.id === service.id)}
                          onToggle={toggleService}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Section */}
            <section className="space-y-8 pt-12">
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-3xl font-display font-semibold">Our Work</h2>
                <div className="h-px bg-primary/20 flex-1" />
              </div>
              <GalleryGrid />
            </section>
            
          </div>

          {/* Right Column: Sticky Booking (4 cols) */}
          <div className="lg:col-span-4">
            <BookingSummary selectedServices={selectedServices} />
            
            {/* Contact Info Widget */}
            <div className="mt-8 bg-secondary/30 rounded-3xl p-6 space-y-4">
              <h4 className="font-display text-xl font-medium">Contact Us</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-full shadow-sm text-primary">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>065 993 6074</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-full shadow-sm text-primary">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="break-all">masegob4business@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-full shadow-sm text-primary">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <a 
                    href="https://instagram.com/nailsbym_25" 
                    target="_blank" 
                    rel="noreferrer"
                    className="hover:text-primary transition-colors hover:underline"
                  >
                    @nailsbym_25
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-3xl">MMIV</h2>
            <p className="text-white/60 text-sm max-w-lg mx-auto">
              Makeup services for every occasion returning soon.
            </p>
          </div>
          
          <Separator className="bg-white/10 max-w-xs mx-auto" />
          
          <div className="text-xs text-white/40 space-y-2">
            <h5 className="font-semibold text-white/60 mb-2">Booking Policy</h5>
            <p>All appointments must be booked in advance.</p>
            <p>A non-refundable deposit of 50% is required to secure your slot within 24 hours.</p>
            <p>Remaining balance payable before or immediately after service.</p>
          </div>
          
          <div className="pt-8 text-xs text-white/20">
            © {new Date().getFullYear()} MMIV Premium Beauty Services. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
