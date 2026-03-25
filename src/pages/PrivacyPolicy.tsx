import LegalLayout from '@/components/LegalLayout';

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="March 20, 2026">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
        <p>At HostGenie, we respect your privacy and are committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit the website hostgenie.in and our practices for collecting, using, maintaining, protecting, and disclosing that information.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
        <p>We collect several types of information from and about users of our Website, including:</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li><strong>Personal Information:</strong> Name, postal address, e-mail address, and telephone number.</li>
          <li><strong>Account Information:</strong> Information you provide when you register for an account.</li>
          <li><strong>Billing Information:</strong> Credit card or other billing details for payment processing.</li>
          <li><strong>Technical Data:</strong> IP address, browser type, operating system, and domain names.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
        <p>We use information that we collect about you or that you provide to us, including any personal information:</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>To provide, maintain, and improve our services.</li>
          <li>To process transactions and send related information, including confirmations and invoices.</li>
          <li>To respond to your comments, questions, and requests and provide customer service.</li>
          <li>To send you technical notices, updates, security alerts, and support and administrative messages.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">4. Data Security</h2>
        <p>We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. All information you provide to us is stored on our secure servers behind firewalls.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Contact Information</h2>
        <p>To ask questions or comment about this privacy policy and our privacy practices, contact us at: <span className="text-neon-purple font-semibold">support@hostgenie.in</span></p>
      </section>
    </LegalLayout>
  );
}
