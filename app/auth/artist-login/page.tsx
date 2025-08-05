'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ArtistLoginPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const handleSendOtp = async () => {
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

      if (!res.ok) throw new Error("Failed to send OTP");

      setIsOtpSent(true);
      toast({ title: "OTP Sent", description: "Please check your WhatsApp for the OTP." });
    } catch (err: any) {
      toast({
        title: "OTP Error",
        description: err.message || "Something went wrong while sending OTP.",
        variant: "destructive",
      });
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      toast({
        title: "Validation Error",
        description: "Enter a valid 6-digit OTP.",
        variant: "destructive",
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/v1/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, otp }),
      });

      if (!res.ok) throw new Error("Invalid OTP");

      setIsOtpVerified(true);
      toast({ title: "OTP Verified", description: "Phone number successfully verified." });
    } catch (err: any) {
      toast({
        title: "OTP Verification Failed",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isOtpVerified) {
      toast({
        title: "OTP Required",
        description: "Please verify your phone number using OTP before logging in.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userName", data.name || "Artist");
        localStorage.setItem("userType", "artist");
        localStorage.setItem("loggedInArtistId", data.user.id);
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        window.dispatchEvent(new Event("local-storage-changed"));

        toast({
          title: "Login Successful!",
          description: `Welcome back, ${data.name || "Artist"}!`,
        });

        router.push("/dashboard/artist");
      } else {
        toast({
          title: "Login Failed",
          description: data.message || "Invalid email or password.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-center py-12">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Artist Login</CardTitle>
            <CardDescription>Manage your Imperial Viraasat artist profile.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="artist@example.com"
                    required
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Phone Number + OTP */}
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      disabled={isOtpSent}
                      className="pl-10"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                  {!isOtpSent && (
                    <Button type="button" variant="outline" onClick={handleSendOtp}>
                      Send OTP
                    </Button>
                  )}
                </div>

                {isOtpSent && !isOtpVerified && (
                  <div className="space-y-2 mt-2">
                    <Label htmlFor="otp">Enter OTP *</Label>
                    <div className="flex gap-2">
                      <Input
                        id="otp"
                        name="otp"
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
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

              <Button type="submit" className="w-full" disabled={!isOtpVerified}>
                Login
              </Button>

              <p className="text-sm text-center text-muted-foreground">
                Not yet an artist?{" "}
                <Link href="/auth/artist-register" className="text-primary hover:underline">
                  Register here
                </Link>
              </p>
              <p className="text-sm text-center text-muted-foreground">
                Are you a User?{" "}
                <Link href="/auth/user-login" className="text-primary hover:underline">
                  Login here
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
