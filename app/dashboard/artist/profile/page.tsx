
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { User, Mail, Phone, Palette, MapPin, Save, Image as ImageIcon, Upload, UploadCloud, Trash2, Home, Briefcase, Globe, Map as MapIcon, Loader2 } from "lucide-react";
import { artistCategories, indianStates, mockArtists } from '@/lib/mock-data';
import NextImage from 'next/image';
import { useEffect, useState } from "react";
import type { Artist } from "@/types"; 1
import { indianStatesWithCities } from '@/lib/mock-data';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Eye, EyeOff } from "lucide-react";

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
    budget: {
      average: '',
      minimum: '',
    },
    razorpayId: '',
    razorpaySecret: '',
    city: '',
    state: '',
    performAbroad: false,
    performPanIndia: false,
    preferredLocations: {} // ✅ Now an empty object instead of a string
  });
  const [pendingGalleryUploads, setPendingGalleryUploads] = useState<File[]>([]);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [videoGallery, setVideoGallery] = useState<string[]>([]);
  const [pendingVideoUploads, setPendingVideoUploads] = useState<File[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);

  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedStateCities, setSelectedStateCities] = useState<string[]>([]);
  const [preferredLocationsMap, setPreferredLocationsMap] = useState<Record<string, string[]>>({});

  const [uploadingVideos, setUploadingVideos] = useState<boolean>(false);
  const [deletingVideoUrl, setDeletingVideoUrl] = useState<string | null>(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [deletingImageUrl, setDeletingImageUrl] = useState<string | null>(null);

  const [showSecret, setShowSecret] = useState(false);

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
          setGalleryImages(data.artist.galleryImages || []);
          setVideoGallery(data.artist.videoGallery || []);
          setPreferredLocationsMap(data.artist.preferredLocations);
        } else {
          console.error("Failed to fetch artist:", data.message);
        }
      } catch (error) {
        console.error("Error fetching artist:", error);
      }
    };

    fetchArtistData();
  }, []);

  const handleAddCityToState = (city: string) => {
    if (!selectedState) return;
    setPreferredLocationsMap(prev => {
      const updated = { ...prev };
      if (!updated[selectedState]) updated[selectedState] = [];
      if (!updated[selectedState].includes(city)) {
        updated[selectedState].push(city);
      }
      return updated;
    });
  };

  const handleRemoveCity = (state: string, city: string) => {
    setPreferredLocationsMap(prev => {
      const updated = { ...prev };
      updated[state] = updated[state].filter(c => c !== city);
      if (updated[state].length === 0) delete updated[state];
      return updated;
    });
  };

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      preferredLocations: preferredLocationsMap,
    }));
  }, [preferredLocationsMap]);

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

    try {
      let uploadedImageUrls: string[] = [];
      let uploadedVideoUrls: string[] = [];

      // ✅ Upload gallery images
      if (pendingGalleryUploads.length > 0) {
        setUploadingImages(true);
        for (const file of pendingGalleryUploads) {
          const formData = new FormData();
          formData.append('image', file);
          formData.append("artistId", artistId);

          const uploadRes = await fetch(`http://localhost:5000/api/v1/artists/${artistId}/upload-image`, {
            method: "POST",
            body: formData,
          });

          const uploadData = await uploadRes.json();
          if (uploadRes.ok) {
            uploadedImageUrls.push(uploadData.imageUrl);
          } else {
            console.error("Image upload failed:", uploadData.error);
          }
        }
      }

      // ✅ Upload videos
      if (pendingVideoUploads.length > 0) {
        setUploadingVideos(true);
        for (const file of pendingVideoUploads) {
          const formData = new FormData();
          formData.append('video', file);
          formData.append("artistId", artistId);

          const uploadRes = await fetch(`http://localhost:5000/api/v1/artists/${artistId}/upload-video`, {
            method: "POST",
            body: formData,
          });

          const uploadData = await uploadRes.json();
          if (uploadRes.ok) {
            uploadedVideoUrls.push(uploadData.videoUrl);
          } else {
            console.error("Video upload failed:", uploadData.error);
          }
        }
      }

      // ✅ Final form update
      const updatedFormData = {
        ...formData,
        galleryImages: [...(formData.galleryImages || []), ...uploadedImageUrls],
        videoGallery: [...(formData.videoGallery || []), ...uploadedVideoUrls],
      };

      const res = await fetch(`http://localhost:5000/api/v1/artists/${artistId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedFormData),
      });

      const result = await res.json();

      if (res.ok) {
        toast({
          title: "Profile Updated",
          description: "Your artist profile has been successfully updated.",
        });
        setPendingGalleryUploads([]);
        setPendingVideoUploads([]);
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
    } finally {
      setUploadingVideos(false);
      setUploadingImages(false);
    }
  };

  const handleImageSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      setPendingGalleryUploads(prev => [...prev, ...fileArray]);
      // Optionally preview selected images:
      const previewUrls = fileArray.map(file => URL.createObjectURL(file));
      setGalleryImages(prev => [...prev, ...previewUrls]);
    }
  };

  const handleDeleteImage = async (urlToDelete: string) => {
    const artistId = localStorage.getItem("loggedInArtistId");
    if (!artistId) return;

    setDeletingImageUrl(urlToDelete);

    try {
      const res = await fetch(`http://localhost:5000/api/v1/artists/${artistId}/remove-image`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ imageUrl: urlToDelete }),
      });

      if (res.ok) {
        setGalleryImages(prev => prev.filter(url => url !== urlToDelete));
        toast({ title: "Image removed", description: "Successfully removed from your gallery." });
      } else {
        toast({ title: "Delete failed", description: "Could not remove image", variant: "destructive" });
      }
    } catch (err) {
      toast({ title: "Server Error", description: "Failed to delete image", variant: "destructive" });
    } finally {
      setDeletingImageUrl(null);
    }
  };

  const handleVideoSelection = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      setPendingVideoUploads(prev => [...prev, ...fileArray]);
      const previewUrls = fileArray.map(file => URL.createObjectURL(file));
      setVideoGallery(prev => [...prev, ...previewUrls]);
    }
  };

  const handleDeleteVideo = async (urlToDelete: string) => {
    const artistId = localStorage.getItem("loggedInArtistId");
    if (!artistId) return;

    setDeletingVideoUrl(urlToDelete);

    try {
      const res = await fetch(`http://localhost:5000/api/v1/artists/${artistId}/remove-video`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ videoUrl: urlToDelete }),
      });

      const data = await res.json();

      if (res.ok) {
        // Remove the URL from the local state
        setVideoGallery(prev => prev.filter(url => url !== urlToDelete));
        toast({
          title: "Video removed",
          description: "The video was successfully deleted.",
        });
      } else {
        toast({
          title: "Delete failed",
          description: data.error || "Could not delete video.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Video delete error:", err);
      toast({
        title: "Server Error",
        description: "Failed to delete video",
        variant: "destructive",
      });
    } finally {
      setDeletingVideoUrl(null);
    }
  };

  const handleProfileImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const form = new FormData();
      form.append('image', file);
      const artistId = localStorage.getItem('loggedInArtistId');
      if (artistId) form.append('artistId', artistId); // optional

      const res = await fetch('http://localhost:5000/api/v1/artists/upload-image', {
        method: 'POST',
        body: form,
      });

      const data = await res.json();

      if (res.ok) {
        setFormData(prev => ({
          ...prev,
          imageUrl: data.imageUrl
        }));
        toast({
          title: "Profile picture updated",
          description: "Your profile picture has been changed",
        });
      } else {
        toast({
          title: "Upload Failed",
          description: data.error || "Error uploading image",
          variant: "destructive",
        });
      }
    }
    catch (err) {
      console.error("Upload error:", err);
      toast({
        title: "Upload Failed",
        description: "Server error",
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
        <User className="h-8 w-8" /> Welcome, {artistData.username}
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
                <Label htmlFor="profileImage">Profile Image</Label>
                <div className="flex items-center gap-4 p-2 rounded-md shadow-sm">
                  {/* Profile Image */}
                  {formData.imageUrl ? (
                    <div className="relative group">
                      <img
                        src={formData.imageUrl}
                        alt="Profile"
                        className="h-32 w-32 rounded-full object-cover border"
                      />
                      {/* Edit overlay on hover */}
                      <label
                        htmlFor="profileImageUpload"
                        className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        Edit
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <ImageIcon className="h-5 w-5 text-muted-foreground" />
                      <label
                        htmlFor="profileImageUpload"
                        className="px-4 py-2 bg-muted text-sm rounded-md border border-input shadow-sm hover:bg-muted/70 cursor-pointer transition-colors"
                      >
                        Upload Profile Image
                      </label>
                    </div>
                  )}

                  {/* Hidden File Input */}
                  <Input
                    type="file"
                    accept="image/*"
                    id="profileImageUpload"
                    onChange={handleProfileImageUpload}
                    className="hidden"
                  />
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

            {/* Payment Information */}
            <div>
              <Label htmlFor="razorpayId">Razorpay ID</Label>
              <Input
                id="razorpayId"
                value={formData.razorpayId}
                onChange={(e) => setFormData({ ...formData, razorpayId: e.target.value })}
                placeholder="rzp_live_********"
              />
            </div>

            <div className="relative">
              <Label htmlFor="razorpaySecret">Razorpay Secret</Label>
              <Input
                id="razorpaySecret"
                type={showSecret ? "text" : "password"}
                value={formData.razorpaySecret}
                onChange={(e) =>
                  setFormData({ ...formData, razorpaySecret: e.target.value })
                }
                placeholder="*************"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowSecret((prev) => !prev)}
                className="absolute right-2 top-9 text-muted-foreground"
                title={showSecret ? "Hide" : "Show"}
              >
                {showSecret ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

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
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="avgBudget">Average Budget</Label>
                    <Input
                      id="avgBudget"
                      placeholder="e.g., ₹15,000"
                      value={formData.budget.average || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          budget: { ...formData.budget, average: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="minBudget">Minimum Budget</Label>
                    <Input
                      id="minBudget"
                      placeholder="e.g., ₹8,000"
                      value={formData.budget.minimum || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          budget: { ...formData.budget, minimum: e.target.value },
                        })
                      }
                    />
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor="generalLocation">General Service Location (shown on card)</Label>
                <Input id="generalLocation" placeholder="e.g., Pune, Maharashtra or PAN India" defaultValue={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
              </div>
            </section>

            {/* Preferred Performing Locations */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2 flex items-center gap-2">
                <MapIcon className="text-primary" /> Preferred Performing Locations
              </h3>
              <div className="space-y-4">

                {/* Dropdown for states */}
                <div>
                  <Label className="font-semibold">Select State</Label>
                  <Select onValueChange={(state) => {
                    setSelectedState(state);
                    setSelectedStateCities(indianStatesWithCities[state] || []);
                  }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a state" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(indianStatesWithCities).map((state) => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dropdown for cities (dependent on state) */}
                {selectedState && (
                  <div>
                    <Label>Select Cities in {selectedState}</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedStateCities.map(city => (
                        <Button
                          key={city}
                          variant="outline"
                          size="sm"
                          disabled={preferredLocationsMap[selectedState]?.includes(city)}
                          onClick={() => handleAddCityToState(city)}
                        >
                          {city} +
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Display selected locations */}
                <div>
                  <Label className="block mb-4 font-semibold">Selected Cities</Label>
                  {Object.entries(preferredLocationsMap).map(([state, cities]) => (
                    <div key={state} className="mb-3">
                      <h4 className="font-medium text-sm mb-1">{state}</h4>
                      <div className="flex flex-wrap gap-2">
                        {cities.map(city => (
                          <div key={city} className="flex items-center gap-1 bg-muted px-2 py-1 rounded-md text-sm">
                            <span>{city}</span>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-4 w-4"
                              onClick={() => handleRemoveCity(state, city)}
                            >
                              <Trash2 className="h-3 w-3 text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>


            {/* Photo Gallery Section */}
            <section>
              <h3 className="text-lg font-semibold mb-3 border-b pb-2 flex items-center gap-2"><ImageIcon className="text-primary" /> Photo Gallery / Portfolio</h3>
              <CardDescription className="mb-4 text-sm">Showcase your work by adding images to your gallery. (Max 10 images)</CardDescription>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-4">
                {/* Existing image previews */}
                {galleryImages.map((url, i) => (
                  <div
                    key={i}
                    className="aspect-square border border-muted rounded-md flex items-center justify-center relative group bg-muted/20 overflow-hidden"
                  >
                    <NextImage
                      src={url}
                      alt={`Gallery image ${i}`}
                      width={200}
                      height={200}
                      className="object-cover w-full h-full"
                      data-ai-hint="portfolio image"
                    />

                    {/* Spinner during deletion */}
                    {deletingImageUrl === url && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                        <Loader2 className="animate-spin text-white w-6 h-6" />
                      </div>
                    )}

                    {/* Delete button */}
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 z-10"
                      onClick={() => handleDeleteImage(url)}
                      disabled={deletingImageUrl === url}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                {/* Upload new image placeholder */}
                <label
                  htmlFor="galleryUpload"
                  className="aspect-square border-2 border-dashed border-muted rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors relative"
                >
                  {uploadingImages && (
                    <div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center">
                      <Loader2 className="animate-spin text-white h-6 w-6" />
                    </div>
                  )}
                  <UploadCloud className="h-10 w-10 text-muted-foreground mb-2" />
                  <span className="text-xs text-center text-muted-foreground px-1">Add Image</span>
                  <Input
                    type="file"
                    id="galleryUpload"
                    multiple
                    accept="image/*"
                    className="sr-only"
                    onChange={handleImageSelection}
                  />
                </label>
              </div>

              <CardDescription className="mb-4 text-sm">
                Upload event videos to highlight your past performances. (Max 5 videos)
              </CardDescription>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-4">
                {/* Existing video previews */}
                {videoGallery.map((url, i) => (
                  <div
                    key={i}
                    className="aspect-square border border-muted rounded-md flex items-center justify-center relative group bg-muted/20 overflow-hidden"
                  >
                    <video
                      src={url}
                      controls
                      className="object-cover w-full h-full"
                      data-ai-hint="portfolio video"
                    />

                    {/* Spinner overlay while deleting */}
                    {deletingVideoUrl === url && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                        <Loader2 className="animate-spin text-white w-6 h-6" />
                      </div>
                    )}

                    {/* Delete button */}
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 z-10"
                      onClick={() => handleDeleteVideo(url)}
                      disabled={deletingVideoUrl === url}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}

                {/* Upload new video placeholder */}
                <label
                  htmlFor="videoUpload"
                  className="aspect-square border-2 border-dashed border-muted rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors relative"
                >
                  {uploadingVideos && (
                    <div className="absolute inset-0 bg-black/40 z-10 flex items-center justify-center">
                      <Loader2 className="animate-spin text-white h-6 w-6" />
                    </div>
                  )}
                  <UploadCloud className="h-10 w-10 text-muted-foreground mb-2" />
                  <span className="text-xs text-center text-muted-foreground px-1">Add Video</span>
                  <Input
                    type="file"
                    id="videoUpload"
                    multiple
                    accept="video/*"
                    className="sr-only"
                    onChange={handleVideoSelection}
                  />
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
