
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { User, Mail, Phone, Palette, MapPin, Save, Image as ImageIcon, Upload, UploadCloud, Trash2, Home, Briefcase, Globe, Map as MapIcon } from "lucide-react";
import { artistCategories, indianStates, mockArtists } from '@/lib/mock-data';
import NextImage from 'next/image';
import { useEffect, useState } from "react";
import type { Artist } from "@/types";

export default function ArtistProfilePage() {
  const { toast } = useToast();
  // For now, we'll load the first mock artist's data as an example
  // In a real app, this would come from a logged-in artist's context or API call
  const [artistData, setArtistData] = useState<Artist | undefined>(undefined);
  const [formData, setFormData] = useState<Artist>({
    id: '',
    username: '',
    category: 'Music',
    description: '',
    imageUrl: '',
    location: '',
    detailedProfile: '',
    rating: 0,
    priceRange: '$',
    dataAiHint: '',
    unavailableDates: [],
    phone: '',
    email: '',
    budget: '',
    city: '',
    state: '',
    performAbroad: false,
    performPanIndia: false,
    preferredLocations: ''
  });


  useEffect(() => {
    const fetchArtistData = async () => {
      const loggedInArtistId = localStorage.getItem("loggedInArtistId");
      if (!loggedInArtistId) return;

      try {
        const response = await fetch(`http://localhost:5000/api/v1/artists/${loggedInArtistId}`);
        const data = await response.json();

        if (response.ok) {
          setArtistData(data.artist);
          setFormData(data.artist);
        } else {
          console.error("Failed to fetch artist:", data.message);
        }
      } catch (error) {
        console.error("Error fetching artist:", error);
      }
    };

    fetchArtistData();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const artistId = localStorage.getItem("loggedInArtistId");
    if (!artistId) {
      toast({
        title: "Update Failed",
        description: "Artist ID not found in local storage.",
        variant: "destructive",
      });
      return;
    }

    const {
      description,
      imageUrl,
      location,
      detailedProfile,
      rating,
      priceRange,
      dataAiHint,
      unavailableDates,
      ...allowedFields
    } = formData;

    try {
      const res = await fetch(`http://localhost:5000/api/v1/artists/${artistId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(allowedFields),
      });

      const result = await res.json();

      if (res.ok) {
        toast({
          title: "Profile Updated",
          description: "Your artist profile has been successfully updated.",
        });
      } else {
        toast({
          title: "Update Failed",
          description: result.message || "Something went wrong.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Profile update error:", error);
      toast({
        title: "Update Failed",
        description: "Server error. Please try again later.",
        variant: "destructive",
      });
    }
  };


  if (!artistData) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <User className="h-8 w-8" /> Artist Profile
        </h1>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">Loading Profile...</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Please wait while your profile data is being loaded.</p>
          </CardContent>
        </Card>
      </div>
    );
  }


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        <User className="h-8 w-8" /> Artist Profile
      </h1>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Manage Your Profile</CardTitle>
          <CardDescription>Keep your information accurate to attract clients.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8"> {/* Increased spacing */}
            {/* Basic Info */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="artistName">Artist/Group Name</Label>
                  <Input id="artistName" defaultValue={formData?.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="category">Art Category</Label>
                  <Select
                    value={formData?.category || ""}
                    onValueChange={(value: Artist["category"]) => {
                      if (formData) {
                        setFormData({ ...formData, category: value });
                      }
                    }}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {artistCategories.filter(cat => cat !== "All").map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Profile Media & Descriptions */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2">Profile Media & Descriptions</h3>
              <div>
                <Label htmlFor="profileImage">Profile Image URL</Label>
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-muted-foreground" />
                  <Input id="profileImage" placeholder="https://example.com/image.png" defaultValue={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} />
                  <Button type="button" variant="outline" size="icon"><Upload className="h-4 w-4" /></Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Or upload a new image (feature coming soon).</p>
              </div>
              <div className="mt-4">
                <Label htmlFor="shortDescription">Short Description (for cards)</Label>
                <Textarea id="shortDescription" rows={2} placeholder="A brief intro to your art..." defaultValue={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="mt-4">
                <Label htmlFor="detailedProfile">Detailed Profile / Biography</Label>
                <Textarea id="detailedProfile" rows={5} placeholder="Tell your story, experience, and specialization..." defaultValue={formData.detailedProfile} onChange={(e) => setFormData({ ...formData, detailedProfile: e.target.value })} />
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phoneNumber">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="phoneNumber" type="tel" placeholder="+91 XXXXX XXXXX" defaultValue={formData.phone} className="pl-10" onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Contact Email (Optional)</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="artist@example.com" defaultValue={formData.email} className="pl-10" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                  </div>
                </div>
              </div>
            </section>

            {/* Location and Budget */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2">Location & Budget</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="homeCity">Home City</Label>
                  <Input id="homeCity" placeholder="Your Home City" defaultValue={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="homeState">Home State</Label>
                  <Select value={formData?.state || ""} onValueChange={(value: Artist["state"]) => {
                    if (formData) {
                      setFormData({ ...formData, state: value });
                    }
                  }}
                  >
                    <SelectTrigger id="homeState">
                      <SelectValue placeholder="Select your home state" />
                    </SelectTrigger>
                    <SelectContent>
                      {indianStates.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="budget">Budget / Expected Remuneration</Label>
                  <Input id="budget" placeholder="e.g., ₹10,000 per event" defaultValue={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} />
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor="generalLocation">General Service Location (shown on card)</Label>
                <Input id="generalLocation" placeholder="e.g., Pune, Maharashtra or PAN India" defaultValue={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
              </div>
            </section>

            {/* Preferred Performing Locations */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2 flex items-center gap-2"><MapIcon className="text-primary" /> Preferred Performing Locations</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="editPerformAbroad" defaultChecked={formData.performAbroad} onCheckedChange={(val) =>
                    setFormData({ ...formData, performAbroad: val as boolean })
                  } />
                  <Label htmlFor="editPerformAbroad" className="font-normal flex items-center gap-1"><Globe size={16} /> Willing to Perform Abroad</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="editPerformPanIndia" defaultChecked={formData.performPanIndia} onCheckedChange={(val) =>
                    setFormData({ ...formData, performPanIndia: val as boolean })
                  } />
                  <Label htmlFor="editPerformPanIndia" className="font-normal flex items-center gap-1"><MapIcon size={16} /> Willing to Perform PAN India</Label>
                </div>
                <div>
                  <Label htmlFor="editSpecificLocations">Specify Other Preferred Cities/Regions</Label>
                  <Textarea id="editSpecificLocations" placeholder="e.g., Mumbai, Delhi, South India..." rows={2} defaultValue={formData.preferredLocations} onChange={(e) => setFormData({ ...formData, preferredLocations: e.target.value })} />
                </div>
              </div>
            </section>

            {/* Photo Gallery Section */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2 flex items-center gap-2"><ImageIcon className="text-primary" /> Photo Gallery / Portfolio</h3>
              <CardDescription className="mb-4 text-sm">Showcase your work by adding images to your gallery. (Max 10 images)</CardDescription>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-4">
                {/* Placeholder for existing images - map through them here */}
                {[1, 2, 3].map(i => (
                  <div key={i} className="aspect-square border border-muted rounded-md flex items-center justify-center relative group bg-muted/20 overflow-hidden">
                    <NextImage src={`https://placehold.co/200x200.png`} alt={`Gallery image ${i}`} width={200} height={200} className="object-cover w-full h-full" data-ai-hint="portfolio image" />
                    <Button variant="destructive" size="icon" className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 z-10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                {/* Upload new image placeholder */}
                <label htmlFor="galleryUpload" className="aspect-square border-2 border-dashed border-muted rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                  <UploadCloud className="h-10 w-10 text-muted-foreground mb-2" />
                  <span className="text-xs text-center text-muted-foreground px-1">Add Image</span>
                  <Input type="file" id="galleryUpload" multiple accept="image/*" className="sr-only" />
                </label>
              </div>
              <p className="text-xs text-muted-foreground">Feature to upload and manage gallery images coming soon.</p>
            </section>


            <Button type="submit" className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" /> Save Profile Changes
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
