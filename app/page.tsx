
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BookOpen, Briefcase, Landmark, Mail, ShoppingCart, Users, Star, Phone, Facebook, Instagram, Twitter, Youtube, CalendarDays, User as UserIcon } from 'lucide-react';
import Image from 'next/image'; // Added for actual images if needed later

const mockArticles = [
  {
    id: '1',
    imagePlaceholderText: 'Live Music Article',
    title: 'The Unseen Importance of Live Music in Events',
    date: 'October 26, 2023',
    author: 'Jane Doe',
    excerpt: "Discover how live music can transform an ordinary event into an unforgettable experience. We delve into the psychology and...",
    link: '/articles/live-music-importance',
    dataAiHint: 'live music event'
  },
  {
    id: '2',
    imagePlaceholderText: 'Artist Brand Article',
    title: 'Tips for Choosing the Right Artist for Your Brand',
    date: 'October 20, 2023',
    author: 'John Smith',
    excerpt: "Collaborating with an artist can elevate your brand. Here are key factors to consider when making your selection.",
    link: '/articles/choosing-right-artist',
    dataAiHint: 'artist branding'
  },
  {
    id: '3',
    imagePlaceholderText: 'Cultural Decor Article',
    title: 'The Impact of Cultural Products on Modern Decor',
    date: 'October 15, 2023',
    author: 'Alex Johnson',
    excerpt: "Explore how incorporating cultural products can add depth, personality, and a unique aesthetic to any space.",
    link: '/articles/cultural-products-decor',
    dataAiHint: 'cultural decor home'
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[calc(100vh-4rem)] min-h-[400px] md:min-h-[500px] flex items-center justify-center text-center overflow-hidden shadow-lg">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          // poster="https://placehold.co/1600x900.png?text=Video+Poster"
          // src="YOUR_VIDEO_SOURCE.mp4" // Replace with YOUR_VIDEO_SOURCE.mp4
        >
          {/* <source src="YOUR_VIDEO_SOURCE.mp4" type="video/mp4" /> */}
          {/* Add a fallback image or text if video is crucial and might not load */}
        </video>
        <div className="absolute inset-0 bg-black/50 z-0"></div> {/* Dark overlay for text readability */}
        <div className="relative z-10 p-6 bg-black/30 backdrop-blur-sm rounded-lg max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white" style={{ fontFamily: 'var(--font-geist-sans)' }}>
            Welcome to Imperial Viraasat
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Our mission is to celebrate, preserve, and promote the rich tapestry of Indian cultural heritage. Discover talented artists, unique cultural products, and a space for learning and connection.
          </p>
          <div className="space-x-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/artists">Explore Artists</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-white border-white hover:bg-white/10">
              <Link href="/store">Shop Cultural Items</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main content container for other sections */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">

        {/* Our Mission Section & Feature Cards */}
        <section>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-primary">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-10">
              We are dedicated to fostering connections between artists and audiences, providing a seamless platform for discovering talent, accessing cultural products, and building creative careers.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card">
              <CardHeader>
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-primary mr-3 shrink-0" />
                  <CardTitle className="text-xl">Artist Booking</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Find and book talented artists for your events, performances, and projects with ease.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="text-primary p-0 font-semibold">
                  <Link href="/artists">Book Now <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card">
              <CardHeader>
                <div className="flex items-center">
                  <ShoppingCart className="h-8 w-8 text-primary mr-3 shrink-0" />
                  <CardTitle className="text-xl">Cultural Items</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Explore and purchase unique cultural products, from artisan crafts to musical instruments.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="text-primary p-0 font-semibold">
                  <Link href="/store">Shop Items <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card">
              <CardHeader>
                <div className="flex items-center">
                  <Briefcase className="h-8 w-8 text-primary mr-3 shrink-0" />
                  <CardTitle className="text-xl">Careers</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Join our passionate team and help shape the future of artist connections. Explore open positions.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="text-primary p-0 font-semibold">
                  <Link href="/careers">View Openings <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>

            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card">
              <CardHeader>
                <div className="flex items-center">
                  <Mail className="h-8 w-8 text-primary mr-3 shrink-0" />
                  <CardTitle className="text-xl">Contact Us</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>
                  Have questions or need assistance? Our support team is ready to help you.
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="link" className="text-primary p-0 font-semibold">
                  <Link href="/contact">Get in Touch <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Latest Articles Section */}
        <section className="py-12">
          <h2 className="text-3xl font-bold text-center mb-10 text-primary">Latest Articles</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {mockArticles.map((article) => (
              <Card key={article.id} className="shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col bg-card">
                <CardHeader className="p-0">
                  {/* Image Placeholder Area */}
                  <div className="bg-muted h-48 flex items-center justify-center rounded-t-lg">
                    <Image 
                        src={`https://placehold.co/400x200.png?text=${encodeURIComponent(article.imagePlaceholderText)}`} 
                        alt={article.title} 
                        width={400} 
                        height={200} 
                        className="object-cover w-full h-full rounded-t-lg"
                        data-ai-hint={article.dataAiHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <h3 className="text-xl font-semibold mb-2 leading-tight">{article.title}</h3>
                  <div className="flex items-center text-xs text-muted-foreground mb-3 space-x-4">
                    <div className="flex items-center">
                      <CalendarDays size={14} className="mr-1.5" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center">
                      <UserIcon size={14} className="mr-1.5" />
                      <span>{article.author}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild variant="link" className="text-primary p-0 font-semibold">
                    <Link href={article.link}>Read More <ArrowRight className="ml-1 h-4 w-4" /></Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link href="/articles">View All Articles</Link>
            </Button>
          </div>
        </section>


        {/* Testimonials Section */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-10">Words from Our Community</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={`review1-star-${i}`} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <blockquote className="italic text-card-foreground/80">
                  "Imperial Viraasat provided an amazing platform to find a classical dancer for our event. The process was seamless and the artist was phenomenal!"
                </blockquote>
                <p className="text-right mt-4 font-semibold text-primary">- Anjali P.</p>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="pt-6">
                <div className="flex items-center mb-2">
                  {[...Array(4)].map((_, i) => (
                     <Star key={`review2-star-${i}`} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                  <Star className="h-5 w-5 text-gray-300" /> {/* Example of 4.5 or 4 star */}
                </div>
                <blockquote className="italic text-card-foreground/80">
                  "I purchased a beautiful hand-painted scroll from the store. The quality is exceptional and it brings so much peace to my home."
                </blockquote>
                <p className="text-right mt-4 font-semibold text-primary">- Rohan S.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call for Assistance Section */}
        <section className="py-12 text-center bg-secondary/30 rounded-lg -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Need Assistance?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-muted-foreground">
            Our team is here to help. Reach out for support with bookings, purchases, or any queries you might have.
          </p>
          <div className="space-x-0 sm:space-x-4 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="tel:+911234567890"> {/* Direct call link */}
                <Phone className="mr-2 h-5 w-5" /> Call Us
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href="/contact?subject=Assistance%20Request">
                <Mail className="mr-2 h-5 w-5" /> Email Support
              </Link>
            </Button>
          </div>
        </section>

        {/* Call to Action for Careers & Contact (existing, slightly reworded) */}
        <section className="py-12 text-center bg-secondary/30 rounded-lg -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Join Our Journey</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-muted-foreground">
            We are passionate about Indian culture and always looking for like-minded individuals. Explore career opportunities or get in touch with us.
          </p>
          <div className="space-x-4">
            <Button asChild size="lg">
              <Link href="/careers">
                <Briefcase className="mr-2 h-5 w-5" /> Careers
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">
                <Users className="mr-2 h-5 w-5" /> Contact Us
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
