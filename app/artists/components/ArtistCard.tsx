
'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Artist } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, Heart } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const checkFollowStatus = async () => {
      const followerId = localStorage.getItem("LoggedInUserId") || localStorage.getItem("loggedInArtistId");
      const followingId = artist.id;

      if (!followerId || !followingId) return;

      try {
        const res = await fetch("http://localhost:5000/api/v1/follow/is-following", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ followerId, followingId }),
        });

        const data = await res.json();

        if (res.ok && data.isFollowing) {
          setIsFollowing(true);
        }
      } catch (err) {
        console.error("❌ Failed to check follow status:", err);
      }
    };

    checkFollowStatus();
  }, [artist.id]);

  const toggleFollow = async () => {
    const followerId = localStorage.getItem("LoggedInUserId") || localStorage.getItem("loggedInArtistId");
    const followingId = artist.id;

    if (!followerId || !followingId) {
      console.warn("Missing followerId or followingId.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/v1/follow", {
        method: isFollowing ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ followerId, followingId }),
      });

      const data = await res.json();

      if (res.ok) {
        setIsFollowing(!isFollowing);
      } else {
        console.error("❌ Follow/Unfollow failed:", data.message);
      }
    } catch (err) {
      console.error("❌ Follow/Unfollow error:", err);
    }
  };

  return (
    <Card className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card">
      <CardHeader className="p-0 relative h-48 md:h-56">
        <Image
          src={artist.imageUrl || 'https://placehold.co/600x400.png'}
          alt={artist.username}
          layout="fill"
          objectFit="cover"
          className="opacity-80 group-hover:opacity-100 transition-opacity"
          data-ai-hint={artist.dataAiHint || 'artist performing'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 flex flex-col justify-end">
          <h2 className="text-2xl font-bold text-white line-clamp-2 leading-tight shadow-sm">
            {artist.username}
          </h2>
        </div>
        <Badge variant="secondary" className="absolute top-3 right-3 bg-black/50 text-white backdrop-blur-sm">
          {artist.category}
        </Badge>
      </CardHeader>

      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg mb-2">The {artist.username}</CardTitle>

        {artist.city && (
          <div className="flex items-center text-xs text-muted-foreground mb-1">
            <MapPin size={14} className="mr-1.5 flex-shrink-0" />
            <span>{artist?.city}, {artist?.state}</span>
          </div>
        )}

        <div className="flex items-center justify-between mb-2">
          {artist.rating && (
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={cn(
                    "stroke-1",
                    i < Math.floor(artist.rating || 0) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                  )}
                />
              ))}
              <span className="ml-1.5 text-xs text-muted-foreground">({artist.rating.toFixed(1)})</span>
            </div>
          )}
          {artist.priceRange && (
            <span className="text-sm font-semibold text-primary">${artist.budget?.average}</span>
          )}
        </div>

        <CardDescription className="text-xs line-clamp-3 leading-relaxed">
          {artist.description || 'Some description to be written'}
        </CardDescription>
      </CardContent>

      <CardFooter className="p-4 border-t flex items-center gap-2">
        <Button asChild size="sm" className="flex-1">
          <Link href={`/artists/${artist.id}`}>Book Now</Link>
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={toggleFollow}
          className={cn(
            "flex-1 flex items-center gap-1.5 transition-colors",
            isFollowing ? "bg-primary/10 border-primary text-primary hover:bg-primary/20" : ""
          )}
        >
          <Heart size={14} className={cn(isFollowing && "fill-primary")} />
          <span>{isFollowing ? 'Following' : 'Follow'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
