'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, CalendarDays, Palette, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Booking } from "@/types";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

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
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const userId = localStorage.getItem("LoggedInUserId");
      if (!userId) return;

      try {
        const res = await fetch(`http://localhost:5000/api/v1/bookings/user/${userId}`);
        const data = await res.json();

        if (res.ok) {
          setBookings(data.bookings);
        } else {
          console.error("Failed to fetch bookings:", data.error);
        }
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    fetchBookings();
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const initiatePayment = async (amount: number, bookingId: string, artistId: string, paymentType: 'advance' | 'remaining') => {
    try {
      const res = await fetch('http://localhost:5000/api/v1/payments/create-order', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, artistId}) // amount in paise
      });

      const order = await res.json();
      if (!res.ok) throw new Error("Order creation failed");

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: order.amount,
        currency: order.currency,
        name: "Imperial Viraasat",
        description: `${paymentType === "advance" ? "Advance Payment" : "Final Payment"}`,
        order_id: order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch("http://localhost:5000/api/v1/payments/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              bookingId,
              paymentType
            }),
          });

          const result = await verifyRes.json();
          if (verifyRes.ok) {
            setBookings(prev =>
              prev.map(b =>
                b._id === bookingId
                  ? {
                    ...b,
                    paymentStatus:
                      paymentType === 'advance'
                        ? 'advance_paid'
                        : 'fully_paid',
                  }
                  : b
              )
            );
            alert("✅ Payment successful!");
          } else {
            alert("❌ Payment verification failed.");
          }
        },
        prefill: {
          name: "Booking Client",
          email: "user@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#8e44ad",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment initiation error:", err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <Briefcase className="h-8 w-8" /> My Bookings
      </h1>
      <p className="text-muted-foreground">
        View and manage your artist bookings and service requests.
      </p>

      {bookings.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">You have no bookings yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking._id} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{booking.eventName}</CardTitle>
                    <CardDescription>with {booking.artistId.username}</CardDescription>
                  </div>
                  <Badge variant={
                    booking.status === "confirmed" ? "default" :
                      booking.status === "completed" ? "secondary" :
                        "outline"
                  }>
                    {booking.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center">
                  <Palette size={16} className="mr-2 text-muted-foreground" />
                  <span>Artist Category: {booking.artistId.category}</span>
                </div>
                <div className="flex items-center">
                  <CalendarDays size={16} className="mr-2 text-muted-foreground" />
                  <span>
                    Event Date: {new Date(booking.eventDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-2 text-muted-foreground" />
                  <span>Event Time: {booking.eventTime}</span>
                </div>

                {/* Payment Action Button */}
                {booking.paymentStatus === "fully_paid" ? (
                  <Badge variant="secondary" className="mt-4">Payment Done</Badge>
                ) : booking.paymentStatus === "advance_paid" && booking.status === "completed" && new Date(booking.eventDate) < new Date() ? (
                  <Button
                    onClick={() => initiatePayment(100000, booking._id, booking.artistId._id, 'remaining')}
                    className="mt-4"
                  >
                    Pay ₹1000 Final
                  </Button>
                ) : booking.paymentStatus === "unpaid" && booking.status === "confirmed" ? (
                  <Button
                    onClick={() => initiatePayment(50000, booking._id, booking.artistId._id, 'advance')}
                    className="mt-4"
                  >
                    Pay ₹500 Advance
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
