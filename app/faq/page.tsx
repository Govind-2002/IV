
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react";

const faqItems = [
  {
    question: "What is Imperial Viraasat?",
    answer: "Imperial Viraasat is a platform dedicated to promoting and preserving Indian cultural heritage. We offer services like artist booking for traditional Indian arts, an e-commerce store for cultural products, and an upcoming Edtech forum for learning about Indian traditions.",
  },
  {
    question: "How can I book an artist?",
    answer: "You can browse artists by category on our 'Artist Booking' page. Each artist profile has details and a booking option. Simply select an artist, review their profile, and click the 'Book Now' button to initiate the process. Our team will then get in touch with you.",
  },
  {
    question: "What types of products are available in the e-commerce store?",
    answer: "Our store features a variety of authentic Indian cultural items, including handicrafts, traditional apparel, books on Indian philosophy and arts, spiritual items, and decor. We aim to support local artisans and provide high-quality products.",
  },
  {
    question: "How does location-based filtering for artists work?",
    answer: "On the 'Artist Booking' page, you can use the filters in the left sidebar to specify your preferred state and the maximum distance for artists. This helps you find artists available in or near your location. This feature primarily relies on the location information provided by the artists.",
  },
  {
    question: "What payment methods are accepted?",
    answer: "We plan to support a variety of payment methods including major credit/debit cards, UPI (Paytm, Google Pay, etc.), and Net Banking for our e-commerce store and artist booking services. Specific options will be visible during checkout.",
  },
  {
    question: "Will I receive a notification after booking an artist or placing an order?",
    answer: "Yes, upon successful booking of an artist or placement of an order, both you and the concerned artist (for bookings) will receive confirmations via email and SMS (if provided).",
  },
  {
    question: "Is there a login system for artists and users?",
    answer: "Yes, we provide separate login functionalities for artists to manage their profiles and for users to track their bookings, orders, and access personalized content. You can find 'User Login' and 'Artist Login' options in the header.",
  },
  {
    question: "What is the Edtech Forum?",
    answer: "The Edtech Forum is an upcoming section of Imperial Viraasat where users can engage in live online sessions with qualified teachers and trainers. Topics will include classical dance, Indian classical texts, music, and more. Stay tuned for its launch!",
  },
];

export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <HelpCircle className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-primary">Frequently Asked Questions</h1>
        <p className="text-lg text-muted-foreground mt-2">Find answers to common questions about Imperial Viraasat.</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem value={`item-${index + 1}`} key={index} className="border-b">
              <AccordionTrigger className="text-left text-lg hover:no-underline py-4 font-medium">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-4 text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-2xl font-semibold mb-3">Still have questions?</h2>
        <p className="text-muted-foreground mb-6">If you can't find the answer you're looking for, please don't hesitate to <a href="/contact" className="text-primary underline">contact us</a>.</p>
      </div>
    </div>
  );
}
