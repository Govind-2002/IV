
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Feather, Award, Users, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="text-center mb-16">
        <Feather className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">About Imperial Viraasat</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Imperial Viraasat is dedicated to celebrating, preserving, and promoting the rich tapestry of Indian cultural heritage. We connect art enthusiasts with talented artists, offer authentic cultural products, and provide a platform for learning and spiritual growth.
        </p>
      </section>

      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-video md:aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://placehold.co/800x600.png"
              alt="Team Imperial Viraasat working on cultural projects"
              layout="fill"
              objectFit="cover"
              data-ai-hint="team meeting culture"
            />
          </div>
          <div>
            <h2 className="text-3xl font-semibold mb-4 text-primary">Our Mission</h2>
            <p className="text-muted-foreground mb-3 leading-relaxed">
              Our mission is to be a global beacon for Indian culture, fostering appreciation and understanding through accessible and engaging experiences. We strive to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4 leading-relaxed">
              <li>Empower traditional artists by providing them with a wider platform and sustainable livelihood opportunities.</li>
              <li>Make authentic Indian cultural products accessible to a global audience.</li>
              <li>Offer high-quality educational content on Indian arts, philosophy, and traditions.</li>
              <li>Build a vibrant community of individuals passionate about Indian heritage.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We believe that culture is a living entity, and by nurturing its roots, we enrich the present and inspire the future.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-3xl font-semibold text-center mb-10 text-primary">Our Values</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <Award className="h-12 w-12 text-accent mx-auto mb-3" />
              <CardTitle className="text-xl">Authenticity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">We are committed to presenting genuine and traditional forms of Indian art and wisdom.</p>
            </CardContent>
          </Card>
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 text-accent mx-auto mb-3" />
              <CardTitle className="text-xl">Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">We foster a supportive and inclusive community for artists, learners, and enthusiasts.</p>
            </CardContent>
          </Card>
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <Heart className="h-12 w-12 text-accent mx-auto mb-3" />
              <CardTitle className="text-xl">Respect</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">We honor the traditions, artists, and cultural expressions we showcase.</p>
            </CardContent>
          </Card>
          <Card className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <Feather className="h-12 w-12 text-accent mx-auto mb-3" />
              <CardTitle className="text-xl">Integrity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">We operate with transparency and ethical practices in all our endeavors.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="text-center py-12 bg-secondary/30 rounded-lg">
        <h2 className="text-3xl font-semibold mb-4 text-primary">Meet the Team (Placeholder)</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Imperial Viraasat is driven by a small, dedicated team of cultural enthusiasts, tech innovators, and art lovers. We are united by our shared passion for India's profound heritage.
        </p>
        <div className="flex justify-center space-x-4">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-2 overflow-hidden">
              <Image src="https://placehold.co/100x100.png" alt="Team Member 1" width={100} height={100} data-ai-hint="person portrait"/>
            </div>
            <p className="font-semibold">Founder Name</p>
            <p className="text-xs text-muted-foreground">Chief Visionary</p>
          </div>
           <div className="text-center">
            <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-2 overflow-hidden">
              <Image src="https://placehold.co/100x100.png" alt="Team Member 2" width={100} height={100} data-ai-hint="person portrait"/>
            </div>
            <p className="font-semibold">Art Curator</p>
            <p className="text-xs text-muted-foreground">Cultural Expert</p>
          </div>
        </div>
      </section>
    </div>
  );
}
