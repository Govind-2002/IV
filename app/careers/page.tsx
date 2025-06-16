
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, CheckCircle, Users } from 'lucide-react';

interface JobOpening {
  id: string;
  title: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship';
  description: string;
}

const mockJobOpenings: JobOpening[] = [
  {
    id: 'job1',
    title: 'Cultural Program Coordinator',
    location: 'Pune, Maharashtra',
    type: 'Full-time',
    description: 'Responsible for planning and executing cultural events, coordinating with artists, and managing event logistics. Strong organizational and communication skills required.'
  },
  {
    id: 'job2',
    title: 'Digital Marketing Specialist (Arts & Culture)',
    location: 'Remote',
    type: 'Full-time',
    description: 'Develop and implement digital marketing strategies to promote Imperial Viraasat, our artists, and products. Experience in SEO, SMM, and content creation preferred.'
  },
  {
    id: 'job3',
    title: 'E-commerce Operations Intern',
    location: 'Pune, Maharashtra',
    type: 'Internship',
    description: 'Assist with managing our e-commerce platform, including product listings, order processing, and customer service. A great learning opportunity for aspiring e-commerce professionals.'
  },
];

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <Briefcase className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-primary">Join Our Team</h1>
        <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
          At Imperial Viraasat, we are passionate about preserving and promoting Indian heritage. If you share our vision and want to make a difference, explore our current openings.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-8 text-center">Why Work With Us?</h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-card rounded-lg shadow-md">
            <Users className="h-10 w-10 text-accent mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Impactful Work</h3>
            <p className="text-sm text-muted-foreground">Contribute to a meaningful mission of cultural preservation and promotion.</p>
          </div>
          <div className="p-6 bg-card rounded-lg shadow-md">
            <CheckCircle className="h-10 w-10 text-accent mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Growth Opportunities</h3>
            <p className="text-sm text-muted-foreground">Learn and grow in a dynamic environment with diverse challenges.</p>
          </div>
          <div className="p-6 bg-card rounded-lg shadow-md">
            <Briefcase className="h-10 w-10 text-accent mx-auto mb-3" />
            <h3 className="text-xl font-semibold mb-2">Passionate Team</h3>
            <p className="text-sm text-muted-foreground">Collaborate with a dedicated team that shares your passion for Indian culture.</p>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-3xl font-semibold mb-8 text-center">Current Openings</h2>
        {mockJobOpenings.length > 0 ? (
          <div className="space-y-6">
            {mockJobOpenings.map(job => (
              <Card key={job.id} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl">{job.title}</CardTitle>
                  <CardDescription>
                    {job.location} • {job.type}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{job.description}</p>
                </CardContent>
                <CardFooter>
                  <Button asChild>
                    <Link href={`mailto:careers@imperialviraasat.com?subject=Application for ${job.title}`}>Apply Now</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-xl text-muted-foreground">No current openings. Please check back later or send us your resume.</p>
            <Button asChild variant="link" className="mt-4">
              <Link href="mailto:careers@imperialviraasat.com?subject=General Application">Submit Your Resume</Link>
            </Button>
          </div>
        )}
      </section>

      <section className="mt-16 text-center py-10 bg-secondary/30 rounded-lg">
        <h3 className="text-2xl font-semibold mb-4">Don't see a role for you?</h3>
        <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
          We are always looking for talented individuals. If you believe you can contribute to Imperial Viraasat, send your resume and a cover letter to <Link href="mailto:careers@imperialviraasat.com" className="text-primary underline">careers@imperialviraasat.com</Link>.
        </p>
      </section>
    </div>
  );
}
