'use client';

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { mockArtists } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, MapPin, Palette, Star, DollarSign, Edit3, Heart, Image as ImageIcon, Video as VideoIcon, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Calendar } from "@/components/ui/calendar";
import { parseISO } from 'date-fns';

export default function ArtistProfilePage() {
  const params = useParams();
  const router = useRouter();
  const artistId = params.artistId as string;
  
  const artist = mockArtists.find(a => a.id === artistId);
  const [isFollowing, setIsFollowing] = useState(false);
  const [artistUnavailableDates, setArtistUnavailableDates] = useState<Date[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (artist) {
      const storedDatesString = localStorage.getItem(`artistUnavailability_${artist.id}`);
      let datesToSet: Date[] = [];
      if (storedDatesString) {
        const parsedDates = JSON.parse(storedDatesString) as string[];
        datesToSet = parsedDates.map(dateStr => parseISO(dateStr));
      } else if (artist.unavailableDates) {
        datesToSet = artist.unavailableDates.map(dateStr => parseISO(dateStr));
      }
      setArtistUnavailableDates(datesToSet);
    }

    const handleAvailabilityChange = () => {
        if (artist) {
            const updatedStoredDatesString = localStorage.getItem(`artistUnavailability_${artist.id}`);
            let updatedDatesToSet: Date[] = [];
            if (updatedStoredDatesString) {
                const parsedDates = JSON.parse(updatedStoredDatesString) as string[];
                updatedDatesToSet = parsedDates.map(dateStr => parseISO(dateStr));
            } else if (artist.unavailableDates) { // Fallback to mock data if localStorage is cleared/empty
                updatedDatesToSet = artist.unavailableDates.map(dateStr => parseISO(dateStr));
            }
             setArtistUnavailableDates(updatedDatesToSet);
        }
    };
    window.addEventListener('artist-availability-changed', handleAvailabilityChange);
    window.addEventListener('storage', (event) => {
        if (event.key === `artistUnavailability_${artist?.id}`) {
            handleAvailabilityChange();
        }
    });

    return () => {
        window.removeEventListener('artist-availability-changed', handleAvailabilityChange);
         window.removeEventListener('storage', (event) => {
            if (event.key === `artistUnavailability_${artist?.id}`) {
                handleAvailabilityChange();
            }
        });
    };

  }, [artistId, artist]);


  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleNavigateToBookingForm = () => {
    if (artist) {
      router.push(`/request-booking/${artist.id}`);
    }
  };

  if (!isClient) {
     return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <div className="animate-pulse grid md:grid-cols-3 gap-8 lg:gap-12 items-start">
            <div className="md:col-span-1">
                <div className="aspect-[3/4] w-full rounded-lg bg-muted"></div>
            </div>
            <div className="md:col-span-2 space-y-6">
                <div className="h-10 bg-muted rounded w-3/4"></div>
                <div className="h-6 bg-muted rounded w-1/2"></div>
                <div className="h-6 bg-muted rounded w-full"></div>
                <div className="h-6 bg-muted rounded w-2/3 mt-2"></div>
                <div className="h-12 bg-muted rounded w-48"></div>
            </div>
         </div>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-10">
            <h1 className="text-2xl font-semibold">Artist not found</h1>
            <p className="text-muted-foreground mt-2">The artist you are looking for does not exist or may have been removed.</p>
            <Button asChild variant="link" className="mt-4">
                <Link href="/artists">Back to Artists</Link>
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-1">
          <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden shadow-lg bg-muted">
            <Image
              src={artist.imageUrl}
              alt={artist.name}
              layout="fill"
              objectFit="cover"
              priority
              data-ai-hint={artist.dataAiHint || 'artist portrait'}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent flex items-end p-4">
                <h2 className="text-2xl font-bold text-white opacity-80">{artist.name}</h2>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <h1 className="text-3xl lg:text-4xl font-bold text-primary">{artist.name}</h1>
            <Button
              variant={isFollowing ? "default" : "outline"}
              onClick={toggleFollow}
              className={cn(
                "flex items-center gap-1.5 transition-colors shrink-0",
                isFollowing ? "bg-primary hover:bg-primary/90 text-primary-foreground" : "border-primary text-primary hover:bg-primary/10"
              )}
            >
              <Heart size={16} className={cn(isFollowing && "fill-current")} />
              <span>{isFollowing ? 'Following' : 'Follow'}</span>
            </Button>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Palette size={16} className="text-accent" /> 
              <span>{artist.category}</span>
            </div>
            {artist.location && (
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-accent" /> 
                <span>{artist.location}</span>
              </div>
            )}
            <div className="flex items-center gap-4">
                {artist.rating && (
                    <div className="flex items-center gap-1">
                        <Star size={16} className="text-yellow-400 fill-yellow-400" /> 
                        <span>{artist.rating.toFixed(1)} Rating</span>
                    </div>
                )}
                {artist.priceRange && (
                    <div className="flex items-center gap-1">
                        <DollarSign size={16} className="text-accent" />
                        <span>{artist.priceRange}</span>
                    </div>
                )}
            </div>
          </div>

          <p className="text-foreground/80 leading-relaxed text-base">
            {artist.description}
          </p>

          <Button size="lg" onClick={handleNavigateToBookingForm} className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
            <Edit3 size={18} className="mr-2" />
            Book {artist.name} Now
          </Button>

          <Tabs defaultValue="gallery" className="mt-8">
            <TabsList className="grid w-full grid-cols-3 sm:w-auto sm:inline-flex">
              <TabsTrigger value="gallery" className="flex items-center gap-2">
                <ImageIcon size={16} /> Gallery
              </TabsTrigger>
              <TabsTrigger value="videos" className="flex items-center gap-2">
                <VideoIcon size={16} /> Videos
              </TabsTrigger>
              <TabsTrigger value="availability" className="flex items-center gap-2">
                <CalendarIcon size={16} /> Availability
              </TabsTrigger>
            </TabsList>
            <TabsContent value="gallery" className="mt-6">
              <h2 className="text-2xl font-semibold mb-4">Image Gallery</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={`gallery-${i}`} className="aspect-video bg-muted rounded-lg overflow-hidden shadow-md hover:opacity-80 transition-opacity">
                     <Image 
                        src={`https://placehold.co/400x300.png`} 
                        alt={`Gallery Image ${i}`} 
                        width={400} 
                        height={300} 
                        className="object-cover w-full h-full"
                        data-ai-hint="artist portfolio image"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="videos" className="mt-6">
              <Card className="shadow-sm">
                <CardContent className="pt-6 text-center">
                  <VideoIcon size={48} className="mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No videos available yet.</p>
                  <p className="text-xs text-muted-foreground mt-1">Video showcase feature coming soon.</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="availability" className="mt-6">
                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-xl">Artist Availability</CardTitle>
                        <CardDescription>Dates marked are unavailable for booking.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <Calendar
                        mode="multiple"
                        selected={artistUnavailableDates}
                        disabled={artistUnavailableDates} 
                        numberOfMonths={2}
                        className="rounded-md border p-0" 
                        classNames={{
                            day_disabled: "text-destructive line-through opacity-70", 
                            caption_label: "text-base", 
                        }}
                        />
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
          
           <div className="mt-10 pt-6 border-t">
                <h2 className="text-2xl font-semibold mb-3 text-primary flex items-center">
                  <Sparkles size={24} className="mr-2"/>
                  About {artist.name}
                </h2>
                <p className="text-foreground/80 leading-relaxed">{artist.detailedProfile}</p>
            </div>
        </div>
      </div>
    </div>
  );
}

    