import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, Quote } from 'lucide-react';
import testimonialImage from '@/assets/artist-testimonial.jpg';

interface Testimonial {
  id: string;
  name: string;
  title: string;
  content: string;
  videoThumbnail: string;
  achievement: string;
  spotifyStreams?: string;
}

export const ClientTestimonials = () => {
  const [currentVideo, setCurrentVideo] = useState<string | null>(null);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sauti Sol',
      title: 'Grammy-Nominated Artists',
      content: "Working with hAtikvah transformed our sound completely. The attention to detail and creative vision is unmatched. This is where magic happens.",
      videoThumbnail: testimonialImage,
      achievement: '#1 on East African Charts',
      spotifyStreams: '25M+'
    },
    {
      id: '2', 
      name: 'Nyashinski',
      title: 'Multi-Platinum Artist',
      content: "I've worked with producers worldwide, but hAtikvah brings something special to every session. The quality speaks for itself.",
      videoThumbnail: testimonialImage,
      achievement: 'Multiple Platinum Singles',
      spotifyStreams: '40M+'
    },
    {
      id: '3',
      name: 'Nadia Mukami',
      title: 'Afropop Sensation',
      content: "From our first collaboration, I knew this was different. hAtikvah doesn't just produce beats, they craft experiences that move millions.",
      videoThumbnail: testimonialImage,  
      achievement: 'Top Streaming Artist',
      spotifyStreams: '30M+'
    }
  ];

  const toggleVideo = (videoId: string) => {
    setCurrentVideo(currentVideo === videoId ? null : videoId);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-display mb-6">
              Client <span className="gold-gradient">Voices</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See why Kenya's top artists trust only hAtikvah for their most important projects.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="card-premium group relative"
                style={{ 
                  animationDelay: `${index * 0.2}s`,
                  animation: 'fade-in 0.8s ease-out forwards'
                }}
              >
                {/* Video Section */}
                <div className="relative overflow-hidden rounded-lg mb-6">
                  <img 
                    src={testimonial.videoThumbnail}
                    alt={`${testimonial.name} testimonial`}
                    className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="btn-hero rounded-full w-16 h-16 p-0 opacity-90 hover:opacity-100"
                      onClick={() => toggleVideo(testimonial.id)}
                    >
                      {currentVideo === testimonial.id ? 
                        <Pause className="w-6 h-6" /> : 
                        <Play className="w-6 h-6 ml-1" />
                      }
                    </Button>
                  </div>

                  {/* Achievement Badge */}
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground rounded-full px-3 py-1">
                    <span className="text-xs font-semibold">{testimonial.achievement}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Quote className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-muted-foreground italic leading-relaxed">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                      
                      {testimonial.spotifyStreams && (
                        <div className="text-right">
                          <div className="text-lg font-bold gold-accent">{testimonial.spotifyStreams}</div>
                          <p className="text-xs text-muted-foreground">Spotify Streams</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Supporting Text */}
          <div className="text-center mt-16 p-8 bg-card/30 backdrop-blur-sm rounded-xl border border-border/30">
            <p className="text-lg text-muted-foreground mb-6">
              "See why Kenya's top artists trust only hAtikvah for their career-defining moments."
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold gold-gradient">100+</div>
                <p className="text-sm text-muted-foreground">Artists Served</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gold-gradient">15+</div>
                <p className="text-sm text-muted-foreground">Chart Toppers</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold gold-gradient">98%</div>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};