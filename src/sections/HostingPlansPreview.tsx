import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PricingCard from '@/components/PricingCard';
import SectionWrapper, { SectionHeader } from '@/components/SectionWrapper';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Individual',
    price: '199',
    description: 'Perfect for personal websites and blogs',
    features: [
      '1 Website',
      '10GB SSD Storage',
      '100GB Bandwidth',
      'Free SSL Certificate',
      'Standard Support',
    ],
    icon: 'sparkles' as const,
    highlighted: false,
    link: 'https://hostgenie.in/clients/index.php?rp=/store/web-hosting/individual'
  },
  {
    name: 'Business',
    price: '299',
    description: 'Ideal for growing businesses',
    features: [
      '3 Websites',
      '30GB SSD Storage',
      'Unlimited Bandwidth',
      'Free SSL + Daily Backups',
      'Priority Support',
      'Professional Email',
    ],
    icon: 'zap' as const,
    highlighted: true,
    link: 'https://hostgenie.in/clients/index.php?rp=/store/web-hosting/business'
  },
  {
    name: 'Enterprise',
    price: '599',
    description: 'For large-scale applications',
    features: [
      'Unlimited Websites',
      '100GB SSD Storage',
      'Unlimited Bandwidth',
      'Advanced Security Suite',
      'Dedicated Support',
      'Custom Domain Setup',
    ],
    icon: 'crown' as const,
    highlighted: false,
    link: 'https://hostgenie.in/clients/index.php?rp=/store/web-hosting/enterprise'
  },
];

export default function HostingPlansPreview() {
  return (
    <SectionWrapper className="relative">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[600px] bg-neon-purple/10 rounded-full blur-[80px] md:blur-[200px]" />
        <div className="absolute bottom-0 right-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-neon-blue/10 rounded-full blur-[60px] md:blur-[150px]" />
      </div>

      <div className="relative">
        <SectionHeader
          title="Choose Your Plan"
          subtitle="Flexible pricing options designed to scale with your needs. All plans include our core features."
        />

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {plans.map((plan, index) => (
            <div key={plan.name} className={index === 2 ? "md:col-span-2 lg:col-span-1 flex justify-center w-full" : ""}>
              <div className={index === 2 ? "w-full md:w-1/2 lg:w-full" : "w-full"}>
                <PricingCard
                  {...plan}
                  delay={index * 0.1}
                  onCtaClick={() => window.location.href = plan.link}
                />
              </div>
            </div>
          ))}
        </div>

        {/* View All Plans CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link to="/hosting">
            <Button
              variant="outline"
              size="lg"
              className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg transition-all duration-300 group"
            >
              Compare All Plans
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-white/50 text-sm">
            7-day money-back guarantee • No hidden fees • Cancel anytime
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
