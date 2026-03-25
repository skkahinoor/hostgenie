import Hero from '@/sections/Hero';
import Features from '@/sections/Features';
import TechStack from '@/sections/TechStack';
import HostingPlansPreview from '@/sections/HostingPlansPreview';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Features />
      <TechStack />
      <HostingPlansPreview />
      <CTASection
        title="Ready to Launch Your Website?"
        subtitle="Join thousands of satisfied customers who trust HostGenie for their hosting needs. Get started in minutes."
        primaryCta={{ text: 'Get Started Now', href: '/hosting' }}
        secondaryCta={{ text: 'Contact Sales', href: '/contact' }}
      />
    </main>
  );
}
