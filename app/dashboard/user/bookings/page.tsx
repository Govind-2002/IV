import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, CalendarDays, Palette, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const mockBookings = [
  {
    id: "booking1",
    artistName: "Rhythmic Souls Ensemble",
    artistCategory: "Music",
    eventDate: "2024-08-15",
    eventTime: "6:00 PM",
    status: "Confirmed",
    service: "Classical Music Performance",
  },
  {
    id: "booking2",
    artistName: "Nrityaangana Dance Academy",
    artistCategory: "Dance",
    eventDate: "2024-09-05",
    eventTime: "7:30 PM",
    status: "Pending Confirmation",
    service: "Bharatanatyam Recital",
  },
  {
    id: "booking3",
    artistName: "Manch Theatre Group",
    artistCategory: "Drama",
    eventDate: "2024-07-20",
    eventTime: "3:00 PM",
    status: "Completed",
    service: "Epic Play Staging",
  },
];

export default function UserBookingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Briefcase className="h-8 w-8" /> My Bookings
      </h1>
      <p className="text-muted-foreground">
        View and manage your artist bookings and service requests.
      </p>

      {mockBookings.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">You have no bookings yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {mockBookings.map((booking) => (
            <Card key={booking.id} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{booking.service}</CardTitle>
                    <CardDescription>with {booking.artistName}</CardDescription>
                  </div>
                  <Badge variant={
                    booking.status === "Confirmed" ? "default" :
                    booking.status === "Completed" ? "secondary" :
                    "outline"
                  }>
                    {booking.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center">
                  <Palette size={16} className="mr-2 text-muted-foreground" />
                  <span>Artist Category: {booking.artistCategory}</span>
                </div>
                <div className="flex items-center">
                  <CalendarDays size={16} className="mr-2 text-muted-foreground" />
                  <span>Event Date: {new Date(booking.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-2 text-muted-foreground" />
                  <span>Event Time: {booking.eventTime}</span>
                </div>
              </CardContent>
              {/* Add actions like 'Cancel Booking' or 'View Details' if needed */}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
