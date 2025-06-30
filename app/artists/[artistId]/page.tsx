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
import type { Artist } from "@/types";

export default function ArtistProfilePage() {
  const params = useParams();
  const router = useRouter();
  const artistId = params.artistId as string;

  // const artist = mockArtists.find(a => a.id === artistId);
  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFollowing, setIsFollowing] = useState(false);
  const [artistUnavailableDates, setArtistUnavailableDates] = useState<Date[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const fetchArtistData = async () => {
      // const artistId = localStorage.getItem("loggedInArtistId");
      if (!artistId) {
        setError("Artist ID not found in local storage.");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`http://localhost:5000/api/v1/artists/${artistId}`);
        const data = await res.json();

        if (res.ok && data.artist) {
          setArtist(data.artist);
        } else {
          setError(data.message || "Failed to fetch artist.");
        }
      } catch (err) {
        console.error("Error fetching artist:", err);
        setError("Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchArtistData();
  }, []);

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

  useEffect(() => {
    const checkFollowStatus = async () => {
      const loggedInArtistId = localStorage.getItem("LoggedInUserId") || localStorage.getItem("loggedInArtistId");

      if (!loggedInArtistId || !artistId) return;

      try {
        const res = await fetch(`http://localhost:5000/api/v1/follow/is-following`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            followerId: loggedInArtistId,
            followingId: artistId,
          }),
        });

        const data = await res.json();

        if (res.ok && data.isFollowing !== undefined) {
          setIsFollowing(data.isFollowing);
        } else {
          console.warn("Could not determine follow status");
        }
      } catch (err) {
        console.error("Error checking follow status:", err);
      }
    };

    checkFollowStatus();
  }, [artistId]);

  const toggleFollow = async () => {
    const followerId = localStorage.getItem("LoggedInUserId") || localStorage.getItem("loggedInArtistId"); // logged-in artist
    const followingId = artistId; // artist whose profile is being viewed
    console.log(followerId);
    if (!followerId || !followingId) {
      console.warn("Missing followerId or followingId.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/v1/follow", {
        method: isFollowing ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ followerId, followingId }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsFollowing(!isFollowing);
      } else {
        console.error("Follow/Unfollow failed:", data.message);
      }
    } catch (err) {
      console.error("Follow/Unfollow error:", err);
    }
  };

  const handleNavigateToBookingForm = () => {
    if (artist) {
      router.push(`/request-booking/${artistId}`);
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
              src={artist.imageUrl || 'https://placehold.co/600x400.png'}
              alt={artist.username}
              layout="fill"
              objectFit="cover"
              priority
              data-ai-hint={artist.dataAiHint || 'artist portrait'}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent flex items-end p-4">
              <h2 className="text-2xl font-bold text-white opacity-80">{artist.username}</h2>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <h1 className="text-3xl lg:text-4xl font-bold text-primary">{artist.username}</h1>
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
            {artist.city && (
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-accent" />
                <span>{artist.city}, {artist.state}</span>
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
                  <span>{artist.budget.average || 'No info'}</span>
                </div>
              )}
            </div>
          </div>

          <p className="text-foreground/80 leading-relaxed text-base">
            {artist.description || 'No description added yet'}
          </p>

          <Button size="lg" onClick={handleNavigateToBookingForm} className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
            <Edit3 size={18} className="mr-2" />
            Book {artist.username} Now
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
                {artist?.galleryImages && artist.galleryImages.length > 0 ? (
                  artist.galleryImages.map((url, i) => (
                    <div
                      key={`gallery-${i}`}
                      className="aspect-video bg-muted rounded-lg overflow-hidden shadow-md hover:opacity-80 transition-opacity"
                    >
                      <Image
                        src={url}
                        alt={`Gallery Image ${i + 1}`}
                        width={400}
                        height={300}
                        className="object-cover w-full h-full"
                        data-ai-hint="artist portfolio image"
                      />
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground col-span-full text-center">No images in gallery yet.</p>
                )}
              </div>

            </TabsContent>
            <TabsContent value="videos" className="mt-6">
              <h2 className="text-2xl font-semibold mb-4">Video Gallery</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {artist.videoGallery && artist.videoGallery.length > 0 ? (
                  artist.videoGallery.map((url, i) => (
                    <div
                      key={`video-${i}`}
                      className="aspect-video bg-muted rounded-lg overflow-hidden shadow-md hover:opacity-80 transition-opacity"
                    >
                      <video
                        src={url}
                        controls
                        className="w-full h-full object-cover"
                        data-ai-hint="artist portfolio video"
                      />
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground col-span-full text-center">
                    No videos in gallery yet.
                  </p>
                )}
              </div>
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
              <Sparkles size={24} className="mr-2" />
              About {artist.username}
            </h2>
            <p className="text-foreground/80 leading-relaxed">{artist.detailedProfile || 'Detailed info not available'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

