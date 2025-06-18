
'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import type { Artist } from '@/types';
import { mockArtists, artistCategories } from '@/lib/mock-data';
import ArtistCard from './components/ArtistCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function ArtistBookingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isClient, setIsClient] = useState(false);
  const artistsGridRef = useRef<HTMLDivElement>(null);
  const [allArtists, setAllArtists] = useState<Artist[]>([]);
  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([]);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/v1/artists");
        const data = await res.json();
        // console.log(data);
        setAllArtists(data || []);
        setFilteredArtists(data.artists?.slice(0, 6) || []);
      } catch (err) {
        console.error("Failed to fetch artists:", err);
      }
    };

    setIsClient(true);
    fetchArtists();
  }, []);

  useEffect(() => {
    let artists = [...allArtists];
    if (selectedCategory !== 'All') {
      artists = artists.filter(artist => artist.category === selectedCategory);
    }
    setFilteredArtists(selectedCategory === 'All' ? artists.slice(0, 6) : artists);
  }, [selectedCategory, allArtists]);

  const currentArtists = useMemo(() => {
    return filteredArtists;
  }, [filteredArtists]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    artistsGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToGrid = () => {
    artistsGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const handleExploreAll = () => {
    setSelectedCategory('All');
    setFilteredArtists(mockArtists); // Show all artists
    scrollToGrid();
  };

  const handleViewAllCategories = () => {
    setSelectedCategory('All');
    setFilteredArtists(mockArtists); // Show all artists
    scrollToGrid();
  };

  if (!isClient) {
    // Basic skeleton or loading state for SSR/initial load
    return (
      <div className="animate-pulse">
        <div className="bg-secondary/30 py-20 md:py-32 text-center relative overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-12 bg-muted rounded w-3/4 mx-auto mb-4"></div>
            <div className="h-6 bg-muted rounded w-1/2 mx-auto mb-8"></div>
            <div className="h-12 bg-primary/50 rounded w-48 mx-auto"></div>
          </div>
        </div>
        <div className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-10"></div>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="h-10 bg-muted rounded w-24 sm:w-32"></div>
              ))}
            </div>
            <div className="h-6 bg-muted rounded w-1/4 mx-auto"></div>
          </div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="h-8 bg-muted rounded w-1/3 mx-auto mb-10"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-72 bg-muted rounded-lg"></div>)}
          </div>
        </div>
      </div>
    );
  }

  // Determine which artists to show as "Top Artists" - e.g., first 3-6 from the general pool or a specific curated list
  const topArtists = allArtists.slice(0, 3); // Example: show first 3 as "Top Artists"

  return (
    <>
      {/* Hero Section */}
      <section className="bg-secondary/30 py-20 md:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-50">
          <span className="text-7xl sm:text-8xl md:text-9xl lg:text-[180px] font-bold text-foreground/5 select-none" style={{ lineHeight: '1' }}>
            Book Your Artist
          </span>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Book Your Perfect Artist
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Find talented musicians, performers, and visual artists for any event. Let us help you make your occasion unforgettable.
          </p>
          <Button size="lg" onClick={handleExploreAll} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Explore All Artists
          </Button>
        </div>
      </section>

      {/* Find by Category Section */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-10 text-primary">
            Find by Category
          </h2>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
            {artistCategories.filter(cat => cat !== "All").map(category => ( // Exclude "All" from quick category buttons
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => handleCategorySelect(category)}
                className="rounded-lg px-6 py-3 text-base sm:text-lg min-w-[120px] sm:min-w-[150px] transition-all duration-200 ease-in-out transform hover:scale-105 shadow-sm hover:shadow-md"
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="text-center">
            <Button variant="link" onClick={handleViewAllCategories} className="text-primary hover:text-primary/80 text-base">
              View All Categories <ChevronRight className="ml-1 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Top Artists to Book Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <h2 className="text-3xl font-bold text-center mb-10">
          Top Artists to Book
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {topArtists.map(artist => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" onClick={handleExploreAll} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Discover More Artists
          </Button>
        </div>
      </div>

      {/* Artists Grid Section (for filtered results or all artists) */}
      <div ref={artistsGridRef} className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-semibold mb-8 text-center">
          {selectedCategory === 'All' ? 'All Artists' : `Artists in ${selectedCategory}`}
        </h2>
        {currentArtists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {currentArtists.map(artist => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No artists found matching your criteria.</p>
            <Button variant="link" onClick={() => setSelectedCategory('All')}>
              Show All Artists
            </Button>
          </div>
        )}
        {/* Pagination can be added here */}
      </div>
    </>
  );
}
