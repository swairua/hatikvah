import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { AchievementsBar } from '@/components/AchievementsBar';
import { StorySection } from '@/components/StorySection';
import { Portfolio } from '@/components/Portfolio';
import { PremiumServices } from '@/components/PremiumServices';
import { ClientTestimonials } from '@/components/ClientTestimonials';
import { BookingForm } from '@/components/BookingForm';

const Index = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);



  const scrollToBooking = () => {
    setIsBookingOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navigationItems = [
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Book Session', action: scrollToBooking }
  ];

  

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-b border-border/30 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="font-bold text-primary-foreground text-lg">hA</span>
              </div>
              <div>
                <h1 className="font-bold text-lg">Beats by hAtikvah</h1>
                <p className="text-xs text-muted-foreground">Premium Studio & Marketplace</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navigationItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action || (() => item.href && scrollToSection(item.href.replace('#', '')))}
                  className="text-muted-foreground hover:text-primary transition-colors story-link"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu */}
            <div className="flex items-center gap-4">

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-border/30 py-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.label}
                  onClick={item.action || (() => item.href && scrollToSection(item.href.replace('#', '')))}
                  className="block w-full text-left px-4 py-2 text-muted-foreground hover:text-primary hover:bg-muted/30 rounded transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <Hero onBookingClick={scrollToBooking} />
        
        {/* Achievements Bar */}
        <AchievementsBar />
        
        {/* Story Section */}
        <StorySection />
        
        {/* Portfolio Section */}
        <section id="portfolio">
          <Portfolio />
        </section>
        
        
        {/* Premium Services */}
        <section id="services">
          <PremiumServices onBookingClick={scrollToBooking} />
        </section>
        
        {/* Client Testimonials */}
        <section id="testimonials">
          <ClientTestimonials />
        </section>

        {/* Footer */}
        <footer className="bg-card/30 backdrop-blur-sm border-t border-border/30 py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <span className="font-bold text-primary-foreground text-xl">hA</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Beats by hAtikvah</h3>
                    <p className="text-sm text-muted-foreground">Kenya's Premier Music Production Studio</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 max-w-md">
                  Creating the sound behind East Africa's biggest hits. From bedroom producers 
                  to chart-topping artists, we elevate every project to its highest potential.
                </p>
                <div className="text-sm text-muted-foreground">
                  <p>📍 Nairobi, Kenya</p>
                  <p>📧 hello@beatsbyhatikvah.com</p>
                  <p>📱 +254 700 000 000</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><button onClick={() => scrollToSection('portfolio')} className="text-muted-foreground hover:text-primary transition-colors">Portfolio</button></li>
                  
                  <li><button onClick={() => scrollToSection('services')} className="text-muted-foreground hover:text-primary transition-colors">Services</button></li>
                  <li><button onClick={scrollToBooking} className="text-muted-foreground hover:text-primary transition-colors">Book Session</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Licensing Terms</a></li>
                  <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Refund Policy</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border/30 mt-8 pt-8 text-center">
              <p className="text-sm text-muted-foreground">
                © 2024 Beats by hAtikvah. All rights reserved. | 
                <span className="gold-accent ml-1">Crafting the sounds that move Africa</span>
              </p>
            </div>
          </div>
        </footer>
      </main>


      {/* Booking Modal */}
      <BookingForm
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
};

export default Index;