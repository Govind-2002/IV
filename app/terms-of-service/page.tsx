
import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-primary">Terms of Service</h1>
        <p className="text-lg text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className="max-w-3xl mx-auto prose prose-lg prose-headings:text-primary prose-a:text-primary hover:prose-a:text-primary/80">
        <p>
          Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the
          imperialviraasat.com website (the "Service") operated by Imperial Viraasat ("us", "we", or "our").
        </p>
        <p>
          Your access to and use of the Service is conditioned on your acceptance of and compliance with
          these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
        </p>
        <p>
          By accessing or using the Service you agree to be bound by these Terms. If you disagree
          with any part of the terms then you may not access the Service.
        </p>

        <h2>1. Accounts</h2>
        <p>
          When you create an account with us, you must provide us information that is accurate, complete,
          and current at all times. Failure to do so constitutes a breach of the Terms, which may result
          in immediate termination of your account on our Service.
        </p>
        <p>
          You are responsible for safeguarding the password that you use to access the Service and for any
          activities or actions under your password, whether your password is with our Service or a
          third-party service.
        </p>
        <p>
          You agree not to disclose your password to any third party. You must notify us immediately upon
          becoming aware of any breach of security or unauthorized use of your account.
        </p>

        <h2>2. Intellectual Property</h2>
        <p>
          The Service and its original content (excluding Content provided by users), features and
          functionality are and will remain the exclusive property of Imperial Viraasat and its licensors.
          The Service is protected by copyright, trademark, and other laws of both India and foreign
          countries. Our trademarks and trade dress may not be used in connection with any product or
          service without the prior written consent of Imperial Viraasat.
        </p>

        <h2>3. Artist Bookings and E-commerce Transactions</h2>
        <p>
          Our platform facilitates booking of artists and purchase of cultural products. All transactions made through the Service are subject to our specific booking and sales policies, which will be made available at the time of transaction. We reserve the right to refuse or cancel any booking or order at our sole discretion.
        </p>
        <p>
            Users and artists are expected to interact respectfully and fulfill their commitments. Imperial Viraasat acts as a facilitator and is not responsible for the direct conduct or performance of artists or the quality of products beyond what is explicitly stated.
        </p>
        
        <h2>4. User Conduct</h2>
        <p>
            You agree not to use the Service for any unlawful purpose or in any way that interrupts, damages, or impairs the service. You agree to be respectful to all users and artists on the platform. Any form of harassment, abusive language, or fraudulent activity will result in immediate termination of your access to the Service.
        </p>

        <h2>5. Termination</h2>
        <p>
          We may terminate or suspend access to our Service immediately, without prior notice or liability,
          for any reason whatsoever, including without limitation if you breach the Terms.
        </p>
        <p>
          All provisions of the Terms which by their nature should survive termination shall survive
          termination, including, without limitation, ownership provisions, warranty disclaimers,
          indemnity and limitations of liability.
        </p>
        
        <h2>6. Disclaimer</h2>
        <p>
            Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement or course of performance.
        </p>
        <p>
            Imperial Viraasat its subsidiaries, affiliates, and its licensors do not warrant that a) the Service will function uninterrupted, secure or available at any particular time or location; b) any errors or defects will be corrected; c) the Service is free of viruses or other harmful components; or d) the results of using the Service will meet your requirements.
        </p>

        <h2>7. Governing Law</h2>
        <p>
          These Terms shall be governed and construed in accordance with the laws of India,
          without regard to its conflict of law provisions. Our failure to enforce any right or
          provision of these Terms will not be considered a waiver of those rights. If any
          provision of these Terms is held to be invalid or unenforceable by a court, the
          remaining provisions of these Terms will remain in effect. These Terms constitute the
          entire agreement between us regarding our Service, and supersede and replace any prior
          agreements we might have between us regarding the Service.
        </p>

        <h2>8. Changes</h2>
        <p>
          We reserve the right, at our sole discretion, to modify or replace these Terms at any time.
          If a revision is material we will try to provide at least 30 days notice prior to any new
          terms taking effect. What constitutes a material change will be determined at our sole
          discretion.
        </p>
        <p>
          By continuing to access or use our Service after those revisions become effective, you agree
          to be bound by the revised terms. If you do not agree to the new terms, please stop using
          the Service.
        </p>

        <h2>9. Contact Us</h2>
        <p>If you have any questions about these Terms, please contact us:</p>
        <ul>
          <li>By email: legal@imperialviraasat.com</li>
          <li>By visiting this page on our website: <a href="/contact">imperialviraasat.com/contact</a></li>
        </ul>
      </div>
    </div>
  );
}
