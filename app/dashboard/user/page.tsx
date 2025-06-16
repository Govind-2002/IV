
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { User, Briefcase, Edit3 } from "lucide-react";

export default function UserDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome to your Dashboard</h1>
      <p className="text-muted-foreground">Here you can manage your profile and view your bookings with Imperial Viraasat.</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-3">
              <User className="h-8 w-8 text-primary" />
              <CardTitle className="text-2xl">My Profile</CardTitle>
            </div>
            <CardDescription>View and update your personal information.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm">Keep your details up-to-date for a seamless experience.</p>
            <Button asChild>
              <Link href="/dashboard/user/profile">
                <Edit3 className="mr-2 h-4 w-4" /> Go to Profile
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Briefcase className="h-8 w-8 text-primary" />
              <CardTitle className="text-2xl">My Bookings</CardTitle>
            </div>
            <CardDescription>Track your artist bookings and service requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm">Check the status of your current and past bookings.</p>
            <Button asChild>
              <Link href="/dashboard/user/bookings">
                View Bookings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md mt-8">
        <CardHeader>
            <CardTitle>Quick Links</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
            <Button variant="outline" asChild><Link href="/store">Shop Cultural Items</Link></Button>
            <Button variant="outline" asChild><Link href="/artists">Book an Artist</Link></Button>
            <Button variant="outline" asChild><Link href="/faq">Read FAQs</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}
