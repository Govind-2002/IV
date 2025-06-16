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
  Palette,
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

  const handleRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;

    const formData = {
      username: (form.elements.namedItem("username") as HTMLInputElement).value,
      category,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      password: (form.elements.namedItem("password") as HTMLInputElement).value,
      city: (form.elements.namedItem("city") as HTMLInputElement).value,
      state,
      budget: (form.elements.namedItem("budget") as HTMLInputElement).value,
      performAbroad: (form.elements.namedItem("performAbroad") as HTMLInputElement).checked,
      performPanIndia: (form.elements.namedItem("performPanIndia") as HTMLInputElement).checked,
      preferredLocations: (form.elements.namedItem("preferredLocations") as HTMLInputElement).value,
    };

    // Client-side validation
    if (!formData.email) {
      toast({
        title: "Validation Error",
        description: "Email is required.",
        variant: "destructive",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    if (!formData.category) {
      toast({
        title: "Validation Error",
        description: "Art Category is required.",
        variant: "destructive",
      });
      return;
    }
    if (!formData.state) {
      toast({
        title: "Validation Error",
        description: "State is required.",
        variant: "destructive",
      });
      return;
    }

    console.log('Form Data:', formData); // Debug log

    try {
      const res = await fetch("http://localhost:5000/api/v1/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong during registration.");
      }

      toast({
        title: "Registration Successful!",
        description: "Welcome to Imperial Viraasat.",
      });

      router.push("/auth/artist-login");
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                    <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="username" name="username" type="text" placeholder="Your Artist Name" required className="pl-10" />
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
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" required className="pl-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" name="email" type="email" placeholder="artist@example.com" required className="pl-10" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Create Password *</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="password" name="password" type="password" placeholder="Create a secure password" required className="pl-10" />
                </div>
              </div>

              <div className="space-y-4 border-t pt-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Home className="text-primary" /> Home Location *
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input id="city" name="city" type="text" placeholder="Your Home City" required />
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
                <Label htmlFor="budget">Expected Remuneration *</Label>
                <Input id="budget" name="budget" type="text" placeholder="e.g., ₹10,000 per event / Contact for quote" required />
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
                  <Textarea id="preferredLocations" name="preferredLocations" placeholder="e.g., Mumbai, Delhi, South India..." rows={2} />
                </div>
              </div>

              <Button type="submit" className="w-full">Register as Artist</Button>
              <p className="text-sm text-center text-muted-foreground">
                Already have an artist account? <Link href="/auth/artist-login" className="text-primary hover:underline">Login</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}