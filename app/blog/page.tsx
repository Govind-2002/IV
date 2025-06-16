
import { Newspaper } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <section className="text-center mb-12">
        <Newspaper className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Blog</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Insights, stories, and updates from the world of Indian culture and heritage.
        </p>
      </section>

      <section className="text-center py-16 bg-secondary/30 rounded-lg">
        <h2 className="text-3xl font-semibold mb-6 text-primary">Coming Soon!</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          We are working on bringing you engaging articles and posts. Stay tuned for our blog launch!
        </p>
        {/* Placeholder for future blog post previews or a subscription form */}
      </section>
    </div>
  );
}
