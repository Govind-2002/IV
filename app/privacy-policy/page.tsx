
import { ShieldCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <ShieldCheck className="h-16 w-16 text-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-primary">Privacy Policy</h1>
        <p className="text-lg text-muted-foreground mt-2">Last Updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>

      <div className="max-w-3xl mx-auto prose prose-lg prose-headings:text-primary prose-a:text-primary hover:prose-a:text-primary/80">
        <p>
          Imperial Viraasat ("us", "we", or "our") operates the imperialviraasat.com website (the "Service").
          This page informs you of our policies regarding the collection, use, and disclosure of personal
          data when you use our Service and the choices you have associated with that data.
        </p>

        <h2>1. Information Collection and Use</h2>
        <p>
          We collect several different types of information for various purposes to provide and improve
          our Service to you. This may include, but is not limited to:
        </p>
        <ul>
          <li><strong>Personal Data:</strong> Email address, first name and last name, phone number, address, cookies and usage data.</li>
          <li><strong>Usage Data:</strong> Information on how the Service is accessed and used (e.g., IP address, browser type, pages visited).</li>
        </ul>

        <h2>2. Use of Data</h2>
        <p>Imperial Viraasat uses the collected data for various purposes:</p>
        <ul>
          <li>To provide and maintain our Service</li>
          <li>To notify you about changes to our Service</li>
          <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
          <li>To provide customer support</li>
          <li>To gather analysis or valuable information so that we can improve our Service</li>
          <li>To monitor the usage of our Service</li>
          <li>To detect, prevent and address technical issues</li>
          <li>To provide you with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless you have opted not to receive such information.</li>
        </ul>

        <h2>3. Data Security</h2>
        <p>
          The security of your data is important to us but remember that no method of transmission over
          the Internet or method of electronic storage is 100% secure. While we strive to use
          commercially acceptable means to protect your Personal Data, we cannot guarantee its
          absolute security.
        </p>

        <h2>4. Service Providers</h2>
        <p>
          We may employ third-party companies and individuals to facilitate our Service ("Service Providers"),
          to provide the Service on our behalf, to perform Service-related services or to assist us in
          analyzing how our Service is used. These third parties have access to your Personal Data only
          to perform these tasks on our behalf and are obligated not to disclose or use it for any
          other purpose.
        </p>
        
        <h2>5. Links to Other Sites</h2>
        <p>
            Our Service may contain links to other sites that are not operated by us. If you click a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies or practices of any third party sites or services.
        </p>

        <h2>6. Children's Privacy</h2>
        <p>
            Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your Child has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers.
        </p>

        <h2>7. Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify you of any changes by
          posting the new Privacy Policy on this page. We will let you know via email and/or a prominent
          notice on our Service, prior to the change becoming effective and update the "effective date"
          at the top of this Privacy Policy. You are advised to review this Privacy Policy periodically
          for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
        </p>

        <h2>8. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us:</p>
        <ul>
          <li>By email: privacy@imperialviraasat.com</li>
          <li>By visiting this page on our website: <a href="/contact">imperialviraasat.com/contact</a></li>
        </ul>
      </div>
    </div>
  );
}
