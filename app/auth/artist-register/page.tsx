'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Lock,
  Mail,
  User as UserIcon,
  Phone,
  Home,
  Briefcase,
  Globe,
  Map,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { artistCategories, indianStates } from '@/lib/mock-data';

export default function ArtistRegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSendOtp = async (phoneNumber: string) => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid phone number (minimum 10 digits).",
        variant: "destructive",
      });
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/v1/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
      });
      if (!res.ok) throw new Error("Failed to send OTP.");
      setIsOtpSent(true);
      toast({ title: "OTP Sent", description: "Please check your WhatsApp for the OTP." });
    } catch (error: any) {
      toast({ title: "OTP Error", description: error.message, variant: "destructive" });
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      toast({ title: "Validation Error", description: "Enter a valid 6-digit OTP.", variant: "destructive" });
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/v1/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, otp }),
      });
      if (!res.ok) throw new Error("Invalid OTP.");
      setIsOtpVerified(true);
      toast({ title: "OTP Verified", description: "Phone number successfully verified." });
    } catch (error: any) {
      toast({ title: "OTP Error", description: error.message, variant: "destructive" });
    }
  };

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;

    const budgetMinimumInput = form.elements.namedItem("budget-minimum") as HTMLInputElement | null;
    const budgetAverageInput = form.elements.namedItem("budget-average") as HTMLInputElement | null;

    if (!budgetMinimumInput || !budgetAverageInput) {
      toast({
        title: "Form Error",
        description: "Budget fields are missing or not loaded properly.",
        variant: "destructive",
      });
      return;
    }

    const formData = {
      username: (form.elements.namedItem("username") as HTMLInputElement).value,
      category,
      phone: phoneNumber,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      password: (form.elements.namedItem("password") as HTMLInputElement).value,
      city: (form.elements.namedItem("city") as HTMLInputElement).value,
      state,
      budget: {
        minimum: Number(budgetMinimumInput.value),
        average: Number(budgetAverageInput.value),
      },
      performAbroad: (form.elements.namedItem("performAbroad") as HTMLInputElement).checked,
      performPanIndia: (form.elements.namedItem("performPanIndia") as HTMLInputElement).checked,
      preferredLocations: (form.elements.namedItem("preferredLocations") as HTMLInputElement).value,
    };

    try {
      const res = await fetch("http://localhost:5000/api/v1/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Something went wrong during registration.");

      toast({ title: "Registration Successful!", description: "Welcome to Imperial Viraasat." });
      router.push("/auth/artist-login");
    } catch (error: any) {
      toast({ title: "Registration Failed", description: error.message, variant: "destructive" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-center py-12">
        <Card className="w-full max-w-2xl shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Artist Registration</CardTitle>
            <CardDescription>
              Showcase your talent on Imperial Viraasat. Fields marked with * are compulsory.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegistration} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Artist/Group Name *</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="username" name="username" required className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Art Category *</Label>
                  <Select required name="category" onValueChange={setCategory} value={category}>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select your art form" />
                    </SelectTrigger>
                    <SelectContent>
                      {artistCategories.filter(cat => cat !== "All").map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <div className="relative flex items-center gap-2">
                    <div className="relative flex-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="pl-10"
                        disabled={isOtpSent}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />
                    </div>
                    {!isOtpSent && (
                      <Button type="button" variant="outline" onClick={() => handleSendOtp(phoneNumber)}>
                        Send OTP
                      </Button>
                    )}
                  </div>
                  {isOtpSent && !isOtpVerified && (
                    <div className="space-y-2 mt-2">
                      <Label htmlFor="otp">Enter OTP *</Label>
                      <div className="relative flex items-center gap-2">
                        <Input id="otp" name="otp" type="text" placeholder="Enter 6-digit OTP" className="flex-1" onChange={(e) => setOtp(e.target.value)} />
                        <Button type="button" variant="outline" onClick={handleVerifyOtp}>
                          Verify OTP
                        </Button>
                      </div>
                    </div>
                  )}
                  {isOtpVerified && (
                    <p className="text-sm text-green-600">Phone number verified!</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4" />
                    <Input id="email" name="email" type="email" required className="pl-10" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Create Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
                  <Input id="password" name="password" type="password" required className="pl-10" />
                </div>
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Home className="text-primary" /> Home Location *
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input id="city" name="city" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Select required name="state" onValueChange={setState} value={state}>
                      <SelectTrigger id="state">
                        <SelectValue placeholder="Select your home state" />
                      </SelectTrigger>
                      <SelectContent>
                        {indianStates.map(state => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-2 border-t pt-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Briefcase className="text-primary" /> Budget / Remuneration *
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="budget-minimum">Minimum Budget *</Label>
                    <Input id="budget-minimum" name="budget-minimum" type="number" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget-average">Average Budget *</Label>
                    <Input id="budget-average" name="budget-average" type="number" required />
                  </div>
                </div>
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Map className="text-primary" /> Preferred Performing Locations
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="performAbroad" name="performAbroad" />
                    <Label htmlFor="performAbroad" className="font-normal flex items-center gap-1">
                      <Globe size={16} /> Willing to Perform Abroad
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="performPanIndia" name="performPanIndia" />
                    <Label htmlFor="performPanIndia" className="font-normal flex items-center gap-1">
                      <Map size={16} /> Willing to Perform PAN India
                    </Label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferredLocations">Specify Other Preferred Cities/Regions (Optional)</Label>
                  <Textarea id="preferredLocations" name="preferredLocations" rows={2} />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={!isOtpVerified}>
                Register as Artist
              </Button>
              <p className="text-sm text-center text-muted-foreground">
                Already have an account? <Link href="/auth/artist-login" className="text-primary hover:underline">Login</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
