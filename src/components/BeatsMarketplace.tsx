import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, ShoppingCart, Search, Filter } from 'lucide-react';
import midnightVibes from '@/assets/beat-midnight-vibes.jpg';
import lagosDreams from '@/assets/beat-lagos-dreams.jpg';
import neonNights from '@/assets/beat-neon-nights.jpg';

interface Beat {
  id: string;
  title: string;
  genre: string;
  bpm: number;
  mood: string;
  key: string;
  price: number;
  image: string;
  tags: string[];
  duration: string;
}

interface BeatsMarketplaceProps {
  onAddToCart: (beat: Beat) => void;
}

export const BeatsMarketplace = ({ onAddToCart }: BeatsMarketplaceProps) => {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('all');
  const [moodFilter, setMoodFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const beats: Beat[] = [
    {
      id: '1',
      title: 'Midnight Vibes',
      genre: 'Hip-Hop',
      bpm: 85,
      mood: 'Dark',
      key: 'Am',
      price: 2500,
      image: midnightVibes,
      tags: ['trap', 'dark', 'moody'],
      duration: '3:45'
    },
    {
      id: '2',
      title: 'Lagos Dreams',
      genre: 'Afrobeat',
      bpm: 120,
      mood: 'Uplifting',
      key: 'C',
      price: 3000,
      image: lagosDreams,
      tags: ['afrobeat', 'uplifting', 'cultural'],
      duration: '4:20'
    },
    {
      id: '3',
      title: 'Neon Nights',
      genre: 'Trap',
      bpm: 140,
      mood: 'Energetic',
      key: 'F#m',
      price: 2000,
      image: neonNights,
      tags: ['trap', 'electronic', 'energetic'],
      duration: '3:30'
    },
    {
      id: '4',
      title: 'Safari Sunset',
      genre: 'Afrobeat',
      bpm: 110,
      mood: 'Chill',
      key: 'G',
      price: 2800,
      image: lagosDreams,
      tags: ['afrobeat', 'chill', 'organic'],
      duration: '4:05'
    },
    {
      id: '5',
      title: 'Urban Legend',
      genre: 'Hip-Hop',
      bpm: 95,
      mood: 'Aggressive',
      key: 'Em',
      price: 3500,
      image: midnightVibes,
      tags: ['hip-hop', 'aggressive', 'street'],
      duration: '3:55'
    },
    {
      id: '6',
      title: 'Digital Dreams',
      genre: 'Electronic',
      bpm: 128,
      mood: 'Futuristic',
      key: 'Dm',
      price: 2200,
      image: neonNights,
      tags: ['electronic', 'futuristic', 'synthetic'],
      duration: '4:15'
    }
  ];

  const filteredBeats = useMemo(() => {
    let filtered = beats.filter(beat => {
      const matchesSearch = beat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           beat.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesGenre = genreFilter === 'all' || beat.genre === genreFilter;
      const matchesMood = moodFilter === 'all' || beat.mood === moodFilter;
      
      return matchesSearch && matchesGenre && matchesMood;
    });

    // Sort beats
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'bpm-low':
        filtered.sort((a, b) => a.bpm - b.bpm);
        break;
      case 'bpm-high':
        filtered.sort((a, b) => b.bpm - a.bpm);
        break;
      default:
        // newest (default order)
        break;
    }

    return filtered;
  }, [beats, searchTerm, genreFilter, moodFilter, sortBy]);

  const togglePlay = (beatId: string) => {
    setCurrentlyPlaying(currentlyPlaying === beatId ? null : beatId);
  };

  const genres = [...new Set(beats.map(beat => beat.genre))];
  const moods = [...new Set(beats.map(beat => beat.mood))];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/10">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-display mb-6">
              Premium <span className="gold-gradient">Beats</span> Catalog
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover professionally crafted beats that elevate your artistry. 
              Each track comes with full licensing and stems.
            </p>
          </div>

          {/* Filters & Search */}
          <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 mb-12 border border-border/30">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search beats..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 focus-gold"
                />
              </div>

              <Select value={genreFilter} onValueChange={setGenreFilter}>
                <SelectTrigger className="focus-gold">
                  <SelectValue placeholder="All Genres" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  {genres.map(genre => (
                    <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={moodFilter} onValueChange={setMoodFilter}>
                <SelectTrigger className="focus-gold">
                  <SelectValue placeholder="All Moods" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Moods</SelectItem>
                  {moods.map(mood => (
                    <SelectItem key={mood} value={mood}>{mood}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="focus-gold">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="bpm-low">BPM: Low to High</SelectItem>
                  <SelectItem value="bpm-high">BPM: High to Low</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center text-sm text-muted-foreground">
                <Filter className="w-4 h-4 mr-2" />
                {filteredBeats.length} beats found
              </div>
            </div>
          </div>

          {/* Beats Grid */}
          <div className="grid-beats">
            {filteredBeats.map((beat) => (
              <div key={beat.id} className="card-premium group">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={beat.image}
                    alt={beat.title}
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="btn-hero rounded-full w-16 h-16 p-0"
                      onClick={() => togglePlay(beat.id)}
                    >
                      {currentlyPlaying === beat.id ? 
                        <Pause className="w-6 h-6" /> : 
                        <Play className="w-6 h-6 ml-1" />
                      }
                    </Button>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full px-3 py-1">
                    <span className="text-sm font-bold">KES {beat.price.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{beat.title}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">{beat.genre}</Badge>
                      <Badge variant="outline">{beat.bpm} BPM</Badge>
                      <Badge variant="outline">{beat.key}</Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span>{beat.mood}</span>
                      <span>{beat.duration}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {beat.tags.map(tag => (
                        <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => togglePlay(beat.id)}
                    >
                      {currentlyPlaying === beat.id ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      Preview
                    </Button>
                    
                    <Button 
                      size="sm"
                      className="btn-hero flex-1"
                      onClick={() => onAddToCart(beat)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredBeats.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">No beats match your current filters.</p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm('');
                  setGenreFilter('all');
                  setMoodFilter('all');
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};