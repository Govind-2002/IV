'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { UserProfile } from "@/types";
import { User, Mail, Phone, Save } from "lucide-react";
import { useState, useEffect } from "react";

export default function UserProfilePage() {
  const { toast } = useToast();
  // ✅ State to hold user data
  const [userData, setUserData] = useState<UserProfile | null>(null);
  const [formData, setFormData] = useState<UserProfile>({
    id: '',
    username: '',
    name: {
      firstName: '',
      lastName: ''
    },
    email: '',
    phone: '',
    address: ''
  });

  // ✅ Fetch user details on mount
  useEffect(() => {
    const fetchUserData = async () => {
      const userId = localStorage.getItem("LoggedInUserId");
      console.log(userId);
      if (!userId) return;

      try {
        const res = await fetch(`http://localhost:5000/api/v1/users/${userId}`);
        const data = await res.json();
        if (res.ok) {
          setUserData(data.user);
          setFormData(data.user);
        } else {
          console.error("Error fetching user:", data.message);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUserData();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const userId = localStorage.getItem("LoggedInUserId");
    if (!userId) {
      toast({
        title: "Error",
        description: "User ID not found in local storage.",
        variant: "destructive",
      });
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/v1/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok) {
        setUserData(result.user);
        toast({
          title: "Profile Updated",
          description: "Your profile information has been saved.",
        });
      } else {
        toast({
          title: "Update Failed",
          description: result.error || "Something went wrong.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      toast({
        title: "Server Error",
        description: "Failed to update profile.",
        variant: "destructive",
      });
    }
  };


  if (!userData) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <User className="h-8 w-8" /> User Profile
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
        <User className="h-8 w-8" /> Welcome, {userData.name.firstName} {userData.name.lastName}
      </h1>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Personal Information</CardTitle>
          <CardDescription>Update your personal details here.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Enter your first name" value={formData.name?.firstName || ''} onChange={(e) =>
                  setFormData({
                    ...formData!,
                    name: {
                      ...formData!.name,
                      firstName: e.target.value,
                    },
                  })
                }
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Enter your last name" value={formData.name?.lastName || ''} onChange={(e) =>
                  setFormData({
                    ...formData!,
                    name: {
                      ...formData!.name,
                      lastName: e.target.value,
                    },
                  })
                }
                />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" className="pl-10" placeholder="Enter your email" value={formData?.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              </div>
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" className="pl-10" placeholder="Enter your phone number" value={formData?.phone || ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
              </div>
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="Enter your address" value={formData?.address || ''} onChange={(e) => setFormData({ ...formData, address: e.target.value })} />
            </div>
            <Button type="submit" className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" /> Save Changes
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
