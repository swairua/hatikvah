import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, ExternalLink } from 'lucide-react';
import portfolioImage from '@/assets/portfolio-golden-hour.jpg';

interface Track {
  id: string;
  title: string;
  artist: string;
  streams: string;
  image: string;
  testimonial: string;
  spotifyUrl?: string;
}

export const Portfolio = () => {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);

  const tracks: Track[] = [
    {
      id: '1',
      title: 'Golden Hour',
      artist: 'Amara Sounds',
      streams: '12.5M',
      image: portfolioImage,
      testimonial: "hAtikvah transformed my sound completely. This is the hit I always dreamed of.",
      spotifyUrl: "#"
    },
    {
      id: '2', 
      title: 'Nairobi Nights',
      artist: 'Kevo Muney',
      streams: '8.2M',
      image: portfolioImage,
      testimonial: "The production quality is unmatched. Every element is perfection.",
      spotifyUrl: "#"
    },
    {
      id: '3',
      title: 'Rise Up',
      artist: 'Shujaa Collective',
      streams: '15.1M',
      image: portfolioImage,
      testimonial: "This is what happens when vision meets world-class engineering.",
      spotifyUrl: "#"
    },
    {
      id: '4',
      title: 'Mama Africa',
      artist: 'Nia Songbird',
      streams: '22.3M',
      image: portfolioImage,
      testimonial: "hAtikvah brought out the soul in my music like no one else could.",
      spotifyUrl: "#"
    },
    {
      id: '5',
      title: 'Dreams Don\'t Sleep',
      artist: 'Mtoto Wa Kizimbani',
      streams: '6.7M',
      image: portfolioImage,
      testimonial: "From demo to chart-topper. The magic happens here.",
      spotifyUrl: "#"
    }
  ];

  const togglePlay = (trackId: string) => {
    setCurrentlyPlaying(currentlyPlaying === trackId ? null : trackId);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-card/20 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-display mb-6">
              Certified <span className="gold-gradient">Hits Only</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every track tells a story. Every story becomes a hit. 
              Experience the sound that's defining East African music.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tracks.map((track) => (
              <div key={track.id} className="card-premium group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={track.image}
                    alt={`${track.title} by ${track.artist}`}
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="btn-hero rounded-full w-16 h-16 p-0"
                      onClick={() => togglePlay(track.id)}
                    >
                      {currentlyPlaying === track.id ? 
                        <Pause className="w-6 h-6" /> : 
                        <Play className="w-6 h-6 ml-1" />
                      }
                    </Button>
                  </div>

                  {/* Stream Count Badge */}
                  <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-sm font-semibold gold-accent">{track.streams} streams</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{track.title}</h3>
                    <p className="text-muted-foreground">{track.artist}</p>
                  </div>

                  <p className="text-sm text-muted-foreground italic border-l-2 border-primary/30 pl-3">
                    "{track.testimonial}"
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-primary hover:text-primary-hover"
                      onClick={() => togglePlay(track.id)}
                    >
                      {currentlyPlaying === track.id ? 'Pause' : 'Listen'} Preview
                    </Button>
                    
                    {track.spotifyUrl && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-foreground"
                        asChild
                      >
                        <a href={track.spotifyUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Spotify
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-muted-foreground mb-6">
              Join the artists making waves across Africa and beyond
            </p>
            <Button size="lg" className="btn-hero">
              Start Your Hit Journey
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};