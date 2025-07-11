'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Payment } from "@/types";

const mockEarnings = [
  {
    id: "earn1",
    eventDate: "2024-07-20",
    eventName: "Corporate Event Entertainment",
    amount: 15000,
    status: "Paid",
  },
  {
    id: "earn2",
    eventDate: "2024-06-10",
    eventName: "Community Cultural Program",
    amount: 8000,
    status: "Paid",
  },
  {
    id: "earn3",
    eventDate: "2024-05-05",
    eventName: "Private Recital",
    amount: 12000,
    status: "Paid",
  },
  {
    id: "earn4", // Simulating a pending payment for a recent confirmed event
    eventDate: "2024-08-01", 
    eventName: "Wedding Sangeet Performance (Upcoming payout)",
    amount: 20000,
    status: "Pending Payout",
  }
];

export default function ArtistEarningsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [pendingPayout, setPendingPayout] = useState<number>(0);

  useEffect(() => {
    const artistId = localStorage.getItem("loggedInArtistId");
    if (!artistId) return;

    const fetchPayments = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/payments/artist/${artistId}`);
        const data = await res.json();

        if (res.ok) {
          setPayments(data.payments);
          setPendingPayout(data.pendingPayout || 0);
        } else {
          console.error("Failed to fetch payments:", data.error);
        }
      } catch (err) {
        console.error("Error fetching payments:", err);
      }
    };

    fetchPayments();
  }, []);

  const totalEarned = payments.filter(p => p.status === 'success').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <DollarSign className="h-8 w-8" /> My Earnings
      </h1>
      <p className="text-muted-foreground">
        Track your payments and financial performance on Vedic Virasaat.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
                <DollarSign className="h-6 w-6 text-green-500"/>
                <CardTitle>Total Earned (Paid)</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">₹{totalEarned.toLocaleString('en-IN')}</p>
          </CardContent>
        </Card>
        <Card className="shadow-md">
          <CardHeader>
            <div className="flex items-center gap-2">
                <ClockIcon className="h-6 w-6 text-yellow-500"/>
                <CardTitle>Pending Payouts</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">₹{pendingPayout.toLocaleString('en-IN')}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Earnings History</CardTitle>
                <CardDescription>Details of your past and pending payments.</CardDescription>
            </div>
            <Button variant="outline"><Download className="mr-2 h-4 w-4"/> Download Report</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event Date</TableHead>
                <TableHead>Event Name</TableHead>
                <TableHead className="text-right">Amount (₹)</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((earning) => (
                <TableRow key={earning._id}>
                  <TableCell>{new Date(earning.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</TableCell>
                  <TableCell>{earning.eventName}</TableCell>
                  <TableCell className="text-right">{earning.amount.toLocaleString('en-IN')}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={earning.paymentType === "advance" ? "default" : "outline"}
                           className={earning.paymentType === "remaining" ? "bg-green-500/20 text-green-700 border-green-500/50" : "bg-yellow-500/20 text-yellow-700 border-yellow-500/50"}>
                      {earning.paymentType}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
               {payments.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No earnings data available yet.
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
       {/* Placeholder for charts or graphs */}
      <Card className="shadow-md">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5"/>Earnings Overview (Placeholder)</CardTitle>
            <CardDescription>Visual representation of your earnings over time.</CardDescription>
        </CardHeader>
        <CardContent className="h-64 flex items-center justify-center text-muted-foreground bg-muted/50 rounded-md">
            <p>Chart will be displayed here in a future update.</p>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper ClockIcon if not directly available or for specific styling
function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
