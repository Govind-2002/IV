
'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { mockArtists } from '@/lib/mock-data';
import type { Artist } from '@/types';
import { format, parseISO } from 'date-fns';
import { CalendarDays, User, Mail, Phone, StickyNote, Briefcase, Clock, MapPinIcon, CreditCard, Landmark as BankIcon } from 'lucide-react';
import Link from 'next/link';

export default function BookingFormPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const artistId = params.artistId as string;

  const [artist, setArtist] = useState<Artist | undefined>(undefined);
  const [artistUnavailableDates, setArtistUnavailableDates] = useState<Date[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  // Form state
  const [eventName, setEventName] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [venue, setVenue] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [paymentMethod, setPaymentMethod] = useState("card");


  useEffect(() => {
    const fetchArtist = async () => {
      setIsClient(true);

      if (!artistId) return;

      try {
        const res = await fetch(`http://localhost:5000/api/v1/artists/${artistId}`);
        const data = await res.json();

        if (res.ok && data.artist) {
          setArtist(data.artist);

          // Determine unavailable dates
          const storedDatesString = localStorage.getItem(`artistUnavailability_${data.artist._id}`);
          let datesToSet: Date[] = [];

          if (storedDatesString) {
            const parsedDates = JSON.parse(storedDatesString) as string[];
            datesToSet = parsedDates.map(dateStr => parseISO(dateStr));
          } else if (data.artist.unavailableDates) {
            datesToSet = data.artist.unavailableDates.map((dateStr: string) => parseISO(dateStr));
          }

          setArtistUnavailableDates(datesToSet);
        } else {
          console.error("Artist not found");
        }
      } catch (error) {
        console.error("❌ Error fetching artist:", error);
      }
    };

    fetchArtist();
  }, [artistId]);

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate) {
      toast({
        title: "Please select an event date.",
        variant: "destructive",
      });
      return;
    }

    const userId = localStorage.getItem('LoggedInUserId');

    try {
      const res = await fetch("http://localhost:5000/api/v1/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId,
          artistId,
          eventName,
          eventDate: selectedDate.toISOString(), // Send as ISO string
          eventTime,
          venue,
          contactName,
          contactPhone,
          contactEmail,
          requirements,
          paymentMethod
        })
      });

      const data = await res.json();

      if (res.ok) {
        toast({
          title: "Booking Confirmed!",
          description: `Your request to book ${artist?.username} for ${eventName} on ${format(selectedDate, 'PPP')} has been submitted.`,
          duration: 6000
        });

        // Reset form
        setEventName('');
        setSelectedDate(undefined);
        setEventTime('');
        setVenue('');
        setContactName('');
        setContactPhone('');
        setContactEmail('');
        setRequirements('');
        setPaymentMethod('card');

        // Optionally redirect
        // router.push('/dashboard/user/bookings');
      } else {
        toast({
          title: "Booking Failed",
          description: data.message || "Something went wrong while submitting your booking.",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error("❌ Booking error:", error);
      toast({
        title: "Error",
        description: "Server error occurred while submitting your booking.",
        variant: "destructive"
      });
    }
  };

  if (!isClient) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto animate-pulse">
          <CardHeader>
            <div className="h-8 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2 mt-2"></div>
          </CardHeader>
          <CardContent className="space-y-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 bg-muted rounded w-1/4"></div>
                <div className="h-10 bg-muted rounded"></div>
              </div>
            ))}
            <div className="h-12 bg-primary/50 rounded w-full mt-4"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-semibold">Artist not found</h1>
        <p className="text-muted-foreground mt-2">The artist you are trying to book does not exist.</p>
        <Button asChild variant="link" className="mt-4">
          <Link href="/artists">Back to Artists</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="max-w-3xl mx-auto shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary">Book {artist.username}</CardTitle>
          <CardDescription>Fill in the details below to request a booking for your event.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitBooking} className="space-y-8">
            {/* Event Details Section */}
            <section className="space-y-4">
              <h3 className="text-xl font-semibold border-b pb-2 flex items-center gap-2"><Briefcase className="text-accent" /> Event Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="eventName">Event Name *</Label>
                  <Input id="eventName" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="e.g., Wedding Reception, Corporate Gala" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="eventTime">Event Time *</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="eventTime" type="text" value={eventTime} onChange={(e) => setEventTime(e.target.value)} placeholder="e.g., 7:00 PM - 9:00 PM" required className="pl-10" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="venue">Venue / Location *</Label>
                <div className="relative">
                  <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="venue" value={venue} onChange={(e) => setVenue(e.target.value)} placeholder="e.g., Taj Palace Hotel, Mumbai" required className="pl-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="eventDate">Event Date *</Label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={artistUnavailableDates}
                  initialFocus
                  fromDate={new Date()}
                  className="rounded-md border flex justify-center"
                  classNames={{
                    day_disabled: "text-destructive line-through opacity-70",
                  }}
                />
                {selectedDate && <p className="text-sm text-muted-foreground">Selected date: {format(selectedDate, 'PPP')}</p>}
              </div>
            </section>

            {/* Your Contact Information Section */}
            <section className="space-y-4">
              <h3 className="text-xl font-semibold border-b pb-2 flex items-center gap-2"><User className="text-accent" />Your Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="contactName">Full Name *</Label>
                  <Input id="contactName" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Your Full Name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Contact Phone *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="contactPhone" type="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" required className="pl-10" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="contactEmail" type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="you@example.com" required className="pl-10" />
                </div>
              </div>
            </section>

            {/* Requirements Section */}
            <section className="space-y-2">
              <h3 className="text-xl font-semibold border-b pb-2 flex items-center gap-2"><StickyNote className="text-accent" />Event Requirements</h3>
              <Label htmlFor="requirements">Brief Description of Requirements (Optional)</Label>
              <Textarea id="requirements" value={requirements} onChange={(e) => setRequirements(e.target.value)} placeholder="e.g., Specific songs, duration of performance, technical needs..." rows={4} />
            </section>

            {/* Payment Method Section */}
            <section className="space-y-4">
              <h3 className="text-xl font-semibold border-b pb-2 flex items-center gap-2"><CreditCard className="text-accent" />Payment Method</h3>
              <RadioGroup defaultValue="card" value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                <Label htmlFor="payment-card" className="flex items-center p-4 border rounded-md cursor-pointer hover:border-primary has-[input:checked]:border-primary has-[input:checked]:bg-primary/10">
                  <RadioGroupItem value="card" id="payment-card" className="mr-3" />
                  <CreditCard className="mr-2 h-5 w-5 text-primary" /> Credit/Debit Card
                </Label>
                {paymentMethod === "card" && (
                  <div className="ml-8 p-4 border-l border-primary/30 space-y-3">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" placeholder="•••• •••• •••• ••••" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input id="expiryDate" placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label htmlFor="cvc">CVC</Label>
                        <Input id="cvc" placeholder="•••" />
                      </div>
                    </div>
                  </div>
                )}
                <Label htmlFor="payment-upi" className="flex items-center p-4 border rounded-md cursor-pointer hover:border-primary has-[input:checked]:border-primary has-[input:checked]:bg-primary/10">
                  <RadioGroupItem value="upi" id="payment-upi" className="mr-3" />
                  {/* Placeholder UPI icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-primary"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" /></svg>
                  UPI (Paytm, Google Pay, etc.)
                </Label>
                {paymentMethod === "upi" && (
                  <div className="ml-8 p-4 border-l border-primary/30 space-y-3">
                    <Label htmlFor="upiId">Enter UPI ID</Label>
                    <Input id="upiId" placeholder="yourname@okhdfcbank" />
                    <p className="text-xs text-muted-foreground">You will receive a payment request on your UPI app.</p>
                  </div>
                )}
                <Label htmlFor="payment-netbanking" className="flex items-center p-4 border rounded-md cursor-pointer hover:border-primary has-[input:checked]:border-primary has-[input:checked]:bg-primary/10">
                  <RadioGroupItem value="netbanking" id="payment-netbanking" className="mr-3" />
                  <BankIcon className="mr-2 h-5 w-5 text-primary" /> Net Banking
                </Label>
                {paymentMethod === "netbanking" && (
                  <div className="ml-8 p-4 border-l border-primary/30 space-y-3">
                    <Label htmlFor="bankSelect">Select Bank</Label>
                    <Input id="bankSelect" placeholder="Search for your bank" />
                    <p className="text-xs text-muted-foreground">You will be redirected to your bank's secure login page.</p>
                  </div>
                )}
              </RadioGroup>
            </section>

            <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Confirm & Book Artist
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              By submitting this request, you agree to our booking terms. An Imperial Viraasat representative will contact you to confirm details. Payment processing is mocked for this demo.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

