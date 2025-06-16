
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container py-12 px-6 text-secondary-foreground">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h5 className="font-semibold text-lg mb-3 text-primary">Imperial Viraasat</h5>
            <p className="text-sm">Preserving and promoting India's rich cultural heritage through art, education, and community.</p>
          </div>
          <div>
            <h5 className="font-semibold text-lg mb-3">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary hover:underline">About Us</Link></li>
              <li><Link href="/artists" className="hover:text-primary hover:underline">Artist Booking</Link></li>
              <li><Link href="/store" className="hover:text-primary hover:underline">Purchase Items</Link></li>
              <li><Link href="/contact" className="hover:text-primary hover:underline">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-primary hover:underline">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-lg mb-3">Connect</h5>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} /> <span>+91 12345 67890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} /> <span>info@imperialviraasat.com</span>
              </li>
               <li className="flex items-center gap-2">
                <Link href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">WhatsApp Support</Link>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <Link href="#" aria-label="Facebook" className="text-secondary-foreground hover:text-primary"><Facebook size={20} /></Link>
              <Link href="#" aria-label="Instagram" className="text-secondary-foreground hover:text-primary"><Instagram size={20} /></Link>
              <Link href="#" aria-label="Twitter" className="text-secondary-foreground hover:text-primary"><Twitter size={20} /></Link>
              <Link href="#" aria-label="LinkedIn" className="text-secondary-foreground hover:text-primary"><Linkedin size={20} /></Link>
              <Link href="#" aria-label="YouTube" className="text-secondary-foreground hover:text-primary"><Youtube size={20} /></Link>
            </div>
          </div>
          <div>
            <h5 className="font-semibold text-lg mb-3">Newsletter</h5>
            <p className="text-sm mb-2">Subscribe to our newsletter for updates on events and new arrivals.</p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="px-3 py-2 rounded-l-md border border-input focus:ring-primary focus:border-primary text-sm w-full" />
              <button type="submit" className="bg-primary text-primary-foreground px-4 py-2 rounded-r-md hover:bg-primary/90 text-sm">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm">
          <p>&copy; {currentYear} Imperial Viraasat. All rights reserved.</p>
          <p className="mt-1">
            <Link href="/privacy-policy" className="hover:text-primary hover:underline">Privacy Policy</Link> | <Link href="/terms-of-service" className="hover:text-primary hover:underline">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
