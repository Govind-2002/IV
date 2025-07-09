
'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CalendarOff, Save } from "lucide-react";
import { format, parseISO } from 'date-fns';
import { mockArtists } from '@/lib/mock-data'; // To get initial data if not in localStorage

export default function ArtistAvailabilityPage() {
  const { toast } = useToast();
  const [loggedInArtistId, setLoggedInArtistId] = useState<string | null>(null);
  const [selectedDates, setSelectedDates] = useState<Date[] | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const artistId = localStorage.getItem('loggedInArtistId');
    setLoggedInArtistId(artistId);

    if (artistId) {
      // const storedDatesString = localStorage.getItem(`artistUnavailability_${artistId}`);
      // if (storedDatesString) {
      //   const parsedDates = JSON.parse(storedDatesString) as string[];
      //   setSelectedDates(parsedDates.map(dateStr => parseISO(dateStr)));
      // } else {
        // 🔄 Fetch from API if no data in localStorage
        fetch(`http://localhost:5000/api/v1/artists/${artistId}`)
          .then(res => res.json())
          .then(data => {
            if (data.artist?.unavailableDates && Array.isArray(data.artist.unavailableDates)) {
              const parsed = data.artist.unavailableDates.map((d: string) => parseISO(d));
              setSelectedDates(parsed);
            } else {
              setSelectedDates([]);
            }
          })
          .catch(err => {
            console.error("Error fetching artist info:", err);
            setSelectedDates([]);
          });
      // }
    } else {
      setSelectedDates([]);
    }
  }, []);


  const handleSaveAvailability = async () => {
    if (!loggedInArtistId) {
      toast({
        title: "Error",
        description: "Could not identify logged-in artist.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedDates || selectedDates.length === 0) {
      toast({
        title: "No Dates Selected",
        description: "Please select at least one unavailable date.",
        variant: "destructive",
      });
      return;
    }

    const dateStrings = selectedDates.map(date => format(date, 'yyyy-MM-dd'));

    try {
      const response = await fetch(`http://localhost:5000/api/v1/artists/${loggedInArtistId}/unavailable/add`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ dates: dateStrings })
      });

      const data = await response.json();

      if (response.ok) {
        // Optional: Also update localStorage for quick UI reference
        // localStorage.setItem(`artistUnavailability_${loggedInArtistId}`, JSON.stringify(data.unavailableDates));

        toast({
          title: "Availability Updated",
          description: "Your unavailable dates have been saved to the server.",
        });

        window.dispatchEvent(new Event('artist-availability-changed'));
      } else {
        toast({
          title: "Update Failed",
          description: data.message || "Server failed to save your unavailable dates.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("❌ Error updating unavailable dates:", error);
      toast({
        title: "Network Error",
        description: "Could not reach the server. Please try again later.",
        variant: "destructive",
      });
    }
  };


  if (!isClient) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <CalendarOff className="h-8 w-8" /> My Availability
        </h1>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Loading Availability...</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="animate-pulse h-64 bg-muted rounded-md"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!loggedInArtistId) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <CalendarOff className="h-8 w-8" /> My Availability
        </h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">Please log in as an artist to manage availability.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <CalendarOff className="h-8 w-8" /> My Availability
      </h1>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Set Your Unavailable Dates</CardTitle>
          <CardDescription>
            Select dates on the calendar when you are not available for bookings.
            These dates will be shown on your public profile.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-6">
          <Calendar
            mode="multiple"
            selected={selectedDates}
            onSelect={setSelectedDates}
            className="rounded-md border"
            fromDate={new Date()} // Optionally prevent selecting past dates
          />
          {selectedDates && selectedDates.length > 0 && (
            <div className="w-full p-4 bg-muted/50 rounded-md">
              <h4 className="font-semibold mb-2">Selected Unavailable Dates:</h4>
              <ul className="list-disc list-inside text-sm space-y-1">
                {selectedDates.sort((a, b) => a.getTime() - b.getTime()).map(date => (
                  <li key={date.toISOString()}>{format(date, 'PPP')}</li>
                ))}
              </ul>
            </div>
          )}
          <Button onClick={handleSaveAvailability} className="w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" /> Save Availability
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
