import React from 'react';
import LegalLayout from '@/components/LegalLayout';

export default function TermsAndConditions() {
  return (
    <LegalLayout title="Terms & Conditions" lastUpdated="March 20, 2026">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
        <p>By accessing and using HostGenie, you agree to comply with and be bound by these Terms and Conditions. If you do not agree to these terms, please refrain from using our services.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">2. Description of Services</h2>
        <p>HostGenie provides web hosting, cloud solutions, and related services. We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">3. User Responsibility</h2>
        <p>As a user, you agree to:
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Provide accurate and complete registration information.</li>
            <li>Maintain the confidentiality of your account credentials.</li>
            <li>Use our services only for lawful purposes.</li>
            <li>Be responsible for any content hosted on your account.</li>
          </ul>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">4. Prohibited Content</h2>
        <p>You may not use our services for any illegal or unauthorized purpose, including:
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Distributing malware or phishing websites.</li>
            <li>Violating intellectual property rights.</li>
            <li>Hosting explicit or harmful content.</li>
            <li>Conducting spamming activities.</li>
          </ul>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Payment and Billing</h2>
        <p>Payments for services are due in advance. HostGenie reserves the right to suspend accounts for non-payment. Prices are subject to change with notice.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">6. Limitation of Liability</h2>
        <p>HostGenie shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or use.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">7. Termination</h2>
        <p>We reserve the right to terminate your access to our services for any violation of these terms.</p>
      </section>
    </LegalLayout>
  );
}
