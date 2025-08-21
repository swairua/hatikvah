import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Music, Headphones, Clock, Users, Award, Sparkles } from 'lucide-react';

interface ServiceProps {
  onBookingClick: () => void;
}

export const PremiumServices = ({ onBookingClick }: ServiceProps) => {
  const services = [
    {
      id: 'production',
      title: 'Hit Record Production',
      subtitle: 'From concept to chart-topper',
      description: 'Complete song production with unlimited revisions until you achieve the sound that defines your artistry.',
      features: [
        'Custom beat creation',
        'Full song arrangement',
        'Vocal production & tuning',
        'Live instrumentation',
        'Unlimited revisions',
        '3-month timeline'
      ],
      highlights: [
        'Chart-proven process',
        'A-list artist trusted',
        'Guaranteed satisfaction'
      ],
      icon: <Music className="w-8 h-8" />,
      timeline: '3-6 months',
      availability: 'Limited spots available'
    },
    {
      id: 'mixing',
      title: 'Executive Mix & Master',
      subtitle: 'Radio-ready perfection',
      description: 'Professional mixing and mastering that transforms your recordings into polished, industry-standard releases.',
      features: [
        'Precision mixing',
        'Professional mastering',
        'Multiple format delivery',
        'Streaming optimization',
        'Radio-ready loudness',
        '48-hour turnaround'
      ],
      highlights: [
        'GRAMMY-level engineering',
        '50M+ streams mixed',
        'Industry-standard quality'
      ],
      icon: <Headphones className="w-8 h-8" />,
      timeline: '48-72 hours',
      availability: 'Available now'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-display mb-6">
              Premium <span className="gold-gradient">Studio Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Two exclusive offerings that have shaped the sound of East African music. 
              Your vision, elevated to its highest potential.
            </p>
          </div>

          <div className="grid-services">
            {services.map((service) => (
              <div key={service.id} className="card-premium group relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                      <div className="text-primary">
                        {service.icon}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-foreground">
                          {service.title}
                        </h3>
                        <Badge variant="secondary" className="gold-accent">
                          <Award className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                      <p className="text-lg text-primary font-medium mb-3">
                        {service.subtitle}
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Service Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {service.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center gap-2 bg-card/50 rounded-lg p-3">
                        <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Features List */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold mb-4">What's Included:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="flex items-center justify-between mb-6 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Timeline: {service.timeline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{service.availability}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="space-y-4">
                    <Button 
                      size="lg" 
                      className="btn-hero w-full"
                      onClick={onBookingClick}
                    >
                      Book Consultation
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      Consultation required • Serious inquiries only • Custom pricing
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center bg-gradient-to-r from-card/30 to-card/10 backdrop-blur-sm rounded-2xl p-12 border border-border/30">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Create Your <span className="gold-gradient">Masterpiece</span>?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join the exclusive circle of artists working with Kenya's most sought-after producer. 
              Limited availability ensures every project receives unprecedented attention.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="btn-hero px-8" onClick={onBookingClick}>
                Schedule Your Session
              </Button>
              <div className="text-sm text-muted-foreground">
                <span className="font-semibold text-primary">3 slots</span> available this month
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};