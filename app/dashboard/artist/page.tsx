
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { User, CalendarDays, DollarSign, Edit3 } from "lucide-react";

export default function ArtistDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome, Artist!</h1>
      <p className="text-muted-foreground">Manage your Imperial Viraasat presence, bookings, and earnings.</p>
      
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-3">
              <User className="h-8 w-8 text-primary" />
              <CardTitle className="text-xl">My Profile</CardTitle>
            </div>
            <CardDescription>Showcase your talent and experience.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm">Keep your profile updated to attract more bookings.</p>
            <Button asChild>
              <Link href="/dashboard/artist/profile">
                <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-3">
             <CalendarDays className="h-8 w-8 text-primary" />
              <CardTitle className="text-xl">My Schedule</CardTitle>
            </div>
            <CardDescription>View your upcoming and past events.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm">Manage your availability and confirmed bookings.</p>
            <Button asChild>
              <Link href="/dashboard/artist/schedule">
                View Schedule
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-primary" />
             <CardTitle className="text-xl">My Earnings</CardTitle>
            </div>
            <CardDescription>Track your payments and financial insights.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm">Monitor your earnings from completed performances.</p>
            <Button asChild>
              <Link href="/dashboard/artist/earnings">
                View Earnings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
       <Card className="shadow-md mt-8">
        <CardHeader>
            <CardTitle>Artist Resources</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
            <Button variant="outline" asChild><Link href="/faq">Platform FAQs</Link></Button>
            <Button variant="outline" asChild><Link href="/contact?subject=Artist+Support">Contact Support</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}
