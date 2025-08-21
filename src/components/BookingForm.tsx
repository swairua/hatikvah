import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, User, Music, DollarSign, X, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingForm = ({ isOpen, onClose }: BookingFormProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    artistName: '',
    email: '',
    phone: '',
    projectType: '',
    projectVision: '',
    budgetRange: '',
    preferredDate: '',
    timeSlot: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const availableSlots = [
    { date: '2024-02-15', slots: ['10:00 AM', '2:00 PM'] },
    { date: '2024-02-16', slots: ['11:00 AM'] },
    { date: '2024-02-20', slots: ['9:00 AM', '3:00 PM'] },
    { date: '2024-02-22', slots: ['10:00 AM'] },
    { date: '2024-02-25', slots: ['2:00 PM', '4:00 PM'] }
  ];

  const budgetRanges = [
    'KES 50,000 - 100,000',
    'KES 100,000 - 250,000', 
    'KES 250,000 - 500,000',
    'KES 500,000+'
  ];

  const projectTypes = [
    'Hit Record Production',
    'Executive Mix & Master',
    'Beat Production Only',
    'Vocal Recording Session',
    'Full Album Project'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: "Booking Request Sent!",
      description: "We'll contact you within 24 hours to confirm your session.",
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-card rounded-2xl border border-border max-h-[90vh] overflow-y-auto scrollbar-custom">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-bold">Book Your Legacy</h2>
            <p className="text-muted-foreground mt-1">
              Accepting 3 new projects monthly. Serious inquiries only.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {isSubmitted ? (
          /* Success State */
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-success" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
              <p className="text-muted-foreground">
                Thank you for your interest in working with hAtikvah. We'll review your project 
                and get back to you within 24 hours with next steps.
              </p>
            </div>

            <div className="bg-muted/30 rounded-lg p-4 text-left">
              <h4 className="font-semibold mb-2">What happens next:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Project consultation call (30 mins)</li>
                <li>• Custom proposal and timeline</li>
                <li>• Contract and scheduling</li>
                <li>• Begin creating your masterpiece</li>
              </ul>
            </div>

            <Button className="btn-hero" onClick={onClose}>
              Close
            </Button>
          </div>
        ) : (
          /* Booking Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Availability Notice */}
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-primary mb-1">Limited Availability</h4>
                  <p className="text-sm text-muted-foreground">
                    Only 3 production slots available this month. Book early to secure your spot.
                  </p>
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="focus-gold"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="artistName">Artist/Stage Name *</Label>
                  <Input
                    id="artistName"
                    value={formData.artistName}
                    onChange={(e) => handleInputChange('artistName', e.target.value)}
                    className="focus-gold"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="focus-gold"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="focus-gold"
                    placeholder="+254..."
                    required
                  />
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Music className="w-5 h-5" />
                Project Details
              </h3>
              
              <div>
                <Label htmlFor="projectType">Service Type *</Label>
                <Select value={formData.projectType} onValueChange={(value) => handleInputChange('projectType', value)}>
                  <SelectTrigger className="focus-gold">
                    <SelectValue placeholder="Select service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="projectVision">Project Vision *</Label>
                <Textarea
                  id="projectVision"
                  value={formData.projectVision}
                  onChange={(e) => handleInputChange('projectVision', e.target.value)}
                  className="focus-gold min-h-24"
                  placeholder="Describe your artistic vision, style references, and goals for this project..."
                  required
                />
              </div>

              <div>
                <Label htmlFor="budgetRange">Budget Range *</Label>
                <Select value={formData.budgetRange} onValueChange={(value) => handleInputChange('budgetRange', value)}>
                  <SelectTrigger className="focus-gold">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetRanges.map(range => (
                      <SelectItem key={range} value={range}>{range}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Scheduling */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Preferred Schedule
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferredDate">Preferred Date</Label>
                  <Select value={formData.preferredDate} onValueChange={(value) => handleInputChange('preferredDate', value)}>
                    <SelectTrigger className="focus-gold">
                      <SelectValue placeholder="Select date" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSlots.map(({ date, slots }) => (
                        <SelectItem key={date} value={date}>
                          {new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                          <Badge variant="secondary" className="ml-2">
                            {slots.length} slots
                          </Badge>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="timeSlot">Time Slot</Label>
                  <Select 
                    value={formData.timeSlot} 
                    onValueChange={(value) => handleInputChange('timeSlot', value)}
                    disabled={!formData.preferredDate}
                  >
                    <SelectTrigger className="focus-gold">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.preferredDate && 
                        availableSlots
                          .find(slot => slot.date === formData.preferredDate)
                          ?.slots.map(time => (
                            <SelectItem key={time} value={time}>{time}</SelectItem>
                          ))
                      }
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-border">
              <Button 
                type="submit" 
                size="lg" 
                className="btn-hero w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending Request...' : 'Submit Booking Request'}
              </Button>
              
              <p className="text-xs text-center text-muted-foreground mt-3">
                By submitting, you agree to our consultation process. 
                Serious inquiries only - we'll contact you within 24 hours.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};