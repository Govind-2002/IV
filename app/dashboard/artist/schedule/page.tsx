'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock, MapPin, Users, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Booking } from "@/types";
import { useToast } from "@/hooks/use-toast";

// const mockArtistSchedule = [
//   {
//     id: "event1",
//     eventName: "Wedding Sangeet Performance",
//     clientName: "Aanya Sharma",
//     date: "2024-08-15",
//     time: "6:00 PM - 8:00 PM",
//     location: "Grand Ballroom, Pune",
//     status: "Confirmed",
//     notes: "Classical and folk fusion requested."
//   },
//   {
//     id: "event2",
//     eventName: "Cultural Festival Opening",
//     clientName: "City Arts Council",
//     date: "2024-09-01",
//     time: "10:00 AM",
//     location: "Central Park Stage, Mumbai",
//     status: "Confirmed",
//     notes: "30-minute opening act."
//   },
//   {
//     id: "event3",
//     eventName: "Corporate Event Entertainment",
//     clientName: "Innovate Solutions Ltd.",
//     date: "2024-07-25",
//     time: "7:00 PM",
//     location: "Tech Park Auditorium, Bangalore",
//     status: "Completed",
//     notes: "Excellent feedback received."
//   },
//   {
//     id: "event4",
//     eventName: "Private Birthday Celebration",
//     clientName: "Rohan Desai",
//     date: "2024-08-20",
//     time: "5:00 PM",
//     location: "Desai Residence, Jaipur",
//     status: "Pending Confirmation",
//     notes: "Client to confirm by EOD."
//   },
// ];

export default function ArtistSchedulePage() {
  const { toast } = useToast();
  const [schedule, setSchedule] = useState<Booking[]>([]);

  useEffect(() => {
    const fetchSchedule = async () => {
      const artistId = localStorage.getItem("loggedInArtistId");
      if (!artistId) return;

      try {
        const res = await fetch(`http://localhost:5000/api/v1/bookings/artist/${artistId}`);
        const data = await res.json();

        if (res.ok) {
          setSchedule(data); // assuming backend returns { bookings: [...] }
        } else {
          console.error("Failed to fetch schedule:", data.message);
        }
      } catch (err) {
        console.error("Error fetching schedule:", err);
      }
    };

    fetchSchedule();
  }, []);

  const handleConfirm = async (bookingId: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/v1/bookings/${bookingId}/confirm`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        }
      });

      const data = await res.json();
      if (res.ok) {
        toast({
          title: "Booking Confirmed",
          description: "The booking has been marked as confirmed.",
        });

        // Update UI (e.g., refetch bookings or update state manually)
        setSchedule(prev =>
          prev.map(b => (b._id === bookingId ? { ...b, status: 'confirmed' } : b))
        );
      } else {
        toast({
          title: "Error",
          description: data.message || "Could not confirm booking.",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Server error. Please try again later.",
        variant: "destructive",
      });
    }
  };

  const handleDecline = async (bookingId: string) => {
    try {
      const res = await fetch(`http://localhost:5000/api/v1/bookings/${bookingId}/decline`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        }
      });

      const data = await res.json();
      if (res.ok) {
        toast({
          title: "Booking Cancelled",
          description: "The booking has been declined.",
        });

        setSchedule(prev =>
          prev.map(b => (b._id === bookingId ? { ...b, status: 'cancelled' } : b))
        );
      } else {
        toast({
          title: "Error",
          description: data.message || "Could not cancel booking.",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Server error. Please try again later.",
        variant: "destructive",
      });
    }
  };


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <CalendarDays className="h-8 w-8" /> My Schedule
      </h1>
      <p className="text-muted-foreground">
        View your upcoming, pending, and completed bookings.
      </p>

      {schedule.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">Your schedule is currently empty.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {schedule.map((event) => (
            <Card key={event._id} className="shadow-md">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{event.eventName}</CardTitle>
                    <CardDescription>Client: {event.contactName}</CardDescription>
                  </div>
                  <Badge variant={
                    event.status === "confirmed" ? "default" :
                      // event.status === "Completed" ? "secondary" :
                      "outline"
                  }>
                    {event.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center">
                  <CalendarDays size={16} className="mr-2 text-muted-foreground" />
                  <span>Date: {new Date(event.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-2 text-muted-foreground" />
                  <span>Time: {event.eventTime}</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2 text-muted-foreground" />
                  <span>Location: {event.venue}</span>
                </div>
                {event.requirements && (
                  <p className="text-xs italic text-muted-foreground pt-1">Notes: {event.requirements}</p>
                )}
                {event.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleConfirm(event._id)}
                    >
                      <CheckCircle className="mr-1 h-4 w-4" /> Confirm
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDecline(event._id)}
                    >
                      <XCircle className="mr-1 h-4 w-4" /> Decline
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
