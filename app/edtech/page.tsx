
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function EdtechPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <BookOpen className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-primary">Imperial Viraasat Edtech Forum</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          Deepen your understanding of Indian classical arts, texts, and wisdom through interactive live sessions with qualified teachers and trainers.
        </p>
      </div>

      <section className="mb-12">
        <Card className="shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[300px] md:min-h-full">
              <Image 
                src="https://placehold.co/800x600.png" 
                alt="Online learning session for Indian arts" 
                layout="fill" 
                objectFit="cover"
                data-ai-hint="online class indian culture"
              />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-semibold mb-6">Coming Soon: A New Way to Learn</h2>
              <p className="text-muted-foreground mb-4">
                We are diligently working to bring you an immersive Edtech platform. Our forum will offer:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-6">
                <li>Live interactive classes on classical dance forms.</li>
                <li>In-depth studies of Indian classical texts and scriptures.</li>
                <li>Workshops on traditional Indian music and instruments.</li>
                <li>Sessions on Vedic philosophy and wellness practices.</li>
                <li>Opportunities to connect with expert gurus and scholars.</li>
              </ul>
              <p className="text-foreground font-medium">
                Stay tuned for updates! Sign up for our newsletter to be the first to know when we launch.
              </p>
              <Button size="lg" className="mt-8 w-full sm:w-auto" disabled>
                Notify Me (Coming Soon)
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section className="grid md:grid-cols-3 gap-8 text-center">
        <Card className="p-6 shadow-md">
          <CardHeader className="p-0 mb-3">
            <Users className="h-12 w-12 text-accent mx-auto" />
            <CardTitle className="mt-2 text-xl">Expert Instructors</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="text-sm text-muted-foreground">Learn from experienced and passionate teachers dedicated to authentic knowledge sharing.</p>
          </CardContent>
        </Card>
        <Card className="p-6 shadow-md">
          <CardHeader className="p-0 mb-3">
            <Video className="h-12 w-12 text-accent mx-auto" />
            <CardTitle className="mt-2 text-xl">Interactive Sessions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="text-sm text-muted-foreground">Engage in real-time discussions, Q&A, and practical demonstrations for effective learning.</p>
          </CardContent>
        </Card>
        <Card className="p-6 shadow-md">
          <CardHeader className="p-0 mb-3">
            <BookOpen className="h-12 w-12 text-accent mx-auto" />
            <CardTitle className="mt-2 text-xl">Rich Curriculum</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <p className="text-sm text-muted-foreground">Explore a diverse range of courses covering various aspects of Indian arts and wisdom traditions.</p>
          </CardContent>
        </Card>
      </section>

      <section className="mt-16 text-center py-10 bg-secondary/30 rounded-lg">
        <h3 className="text-2xl font-semibold mb-4">Interested in Teaching?</h3>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          If you are a qualified instructor passionate about sharing your knowledge of Indian culture and arts, we'd love to hear from you.
        </p>
        <Button asChild variant="outline">
          <Link href="/contact?subject=Imperial Viraasat Edtech Instructor Inquiry">Connect With Us</Link>
        </Button>
      </section>
    </div>
  );
}
