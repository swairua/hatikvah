import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause } from 'lucide-react';
import heroBackground from '@/assets/hero-studio-background.jpg';

interface HeroProps {
  onBookingClick: () => void;
}

export const Hero = ({ onBookingClick }: HeroProps) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const toggleVideo = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image/Video Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBackground}
          alt="Professional recording studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {/* Studio Badge */}
          <div className="inline-flex items-center gap-2 bg-card/40 backdrop-blur-sm border border-border/50 rounded-full px-6 py-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-muted-foreground">
              Live from Nairobi Studios
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-hero">
            The Sound Behind{' '}
            <span className="gold-gradient">Kenya's #1 Hit</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Exclusive Production & Engineering for Artists Ready to Dominate
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="btn-hero px-8 py-4 text-lg font-semibold"
              onClick={onBookingClick}
            >
              Book Your Session
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="btn-ghost-gold px-8 py-4 text-lg"
              onClick={toggleVideo}
            >
              {isVideoPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
              Studio Tour
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gold-gradient">50M+</div>
              <p className="text-sm text-muted-foreground mt-1">Streams Produced</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gold-gradient">#1</div>
              <p className="text-sm text-muted-foreground mt-1">Hit Single</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold gold-gradient">100+</div>
              <p className="text-sm text-muted-foreground mt-1">Artists Served</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};