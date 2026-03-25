import React from 'react';
import LegalLayout from '@/components/LegalLayout';

export default function RefundPolicy() {
  return (
    <LegalLayout title="Refund Policy" lastUpdated="March 20, 2026">
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">1. Refund Eligibility</h2>
        <p>HostGenie offers a 30-day money-back guarantee for most web hosting plans. If you are not satisfied with our services within 30 days of registration, you may request a refund.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">2. Non-Refundable Items</h2>
        <p>The following items and services are non-refundable:
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Domain name registration fees.</li>
            <li>Setup fees.</li>
            <li>Dedicated servers.</li>
            <li>Custom development work.</li>
            <li>Software license fees.</li>
          </ul>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">3. Requesting a Refund</h2>
        <p>To request a refund, please follow these steps:
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Submit a cancellation request through your account dashboard.</li>
            <li>Contact our support team within the 30-day period.</li>
            <li>Provide a reason for your satisfaction (to help us improve).</li>
          </ul>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">4. Processing Time</h2>
        <p>Once your refund request is approved, we will process it within 5-7 business days. Refunds will be credited back to the original payment method used for the transaction.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">5. Abuse of Policy</h2>
        <p>HostGenie reserves the right to deny refund requests from users who violate our Terms and Conditions or attempt to abuse the refund policy.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white mb-4">6. Contact Information</h2>
        <p>For any refund-related inquiries, please contact: <span className="text-neon-purple font-semibold">billing@hostgenie.in</span></p>
      </section>
    </LegalLayout>
  );
}
