import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Crown, Zap } from 'lucide-react';

interface LicenseOption {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
}

interface LicensingOptionsProps {
  onSelectLicense: (license: LicenseOption) => void;
}

export const LicensingOptions = ({ onSelectLicense }: LicensingOptionsProps) => {
  const licenses: LicenseOption[] = [
    {
      id: 'standard',
      name: 'Standard License',
      price: 2500,
      description: 'Perfect for independent artists and small releases',
      icon: <Zap className="w-6 h-6" />,
      features: [
        'MP3 & WAV Files',
        'Up to 5,000 streams',
        'Non-exclusive rights',
        'Radio play allowed',
        'Performance rights included',
        'Basic mixing stems'
      ]
    },
    {
      id: 'premium',
      name: 'Premium License',
      price: 5000,
      description: 'Ideal for serious artists planning major releases',
      icon: <Star className="w-6 h-6" />,
      popular: true,
      features: [
        'Everything in Standard',
        'Up to 100,000 streams',
        'Trackouts included',
        'Commercial use rights',
        'YouTube monetization',
        'Distribution rights',
        'Priority support'
      ]
    },
    {
      id: 'exclusive',
      name: 'Exclusive License',
      price: 15000,
      description: 'Complete ownership and unlimited commercial rights',
      icon: <Crown className="w-6 h-6" />,
      features: [
        'Everything in Premium',
        'Unlimited streams & sales',
        'Exclusive ownership',
        'Master recording rights',
        'Publishing rights included',
        'Custom mix & master',
        'Direct producer contact',
        'Lifetime support'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-card/10 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-display mb-6">
              Licensing <span className="gold-gradient">Options</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect license for your project. All licenses include 
              immediate download and lifetime access to your purchased beats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {licenses.map((license) => (
              <div 
                key={license.id} 
                className={`relative card-premium ${license.popular ? 'ring-2 ring-primary/50' : ''}`}
              >
                {license.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">
                      {license.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {license.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4">
                    {license.description}
                  </p>
                  
                  <div className="text-4xl font-bold gold-gradient mb-2">
                    KES {license.price.toLocaleString()}
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    One-time payment
                  </p>
                </div>

                <ul className="space-y-3 mb-8">
                  {license.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={license.popular ? 'btn-hero w-full' : 'w-full'}
                  variant={license.popular ? 'default' : 'outline'}
                  onClick={() => onSelectLicense(license)}
                >
                  Choose {license.name}
                </Button>
              </div>
            ))}
          </div>

          {/* Upgrade Policy */}
          <div className="mt-16 bg-card/30 backdrop-blur-sm rounded-xl p-8 border border-border/30 text-center">
            <h3 className="text-xl font-semibold mb-4">Upgrade Policy</h3>
            <p className="text-muted-foreground mb-4">
              Need more rights later? You can upgrade your license at any time. 
              Pay only the difference between your current license and the new one.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <span className="text-sm text-muted-foreground">
                Standard → Premium: KES 2,500 | Premium → Exclusive: KES 10,000
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};