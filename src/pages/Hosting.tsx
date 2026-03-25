import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, HelpCircle, Sparkles, Zap, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import SectionWrapper, { SectionHeader } from '@/components/SectionWrapper';
import CTASection from '@/components/CTASection';
import GridBackground from '@/components/3d/GridBackground';

const plans = [
  {
    name: 'Individual',
    link: 'https://hostgenie.in/clients/index.php?rp=/store/web-hosting/individual',
    price: { monthly: 199, yearly: 1990 },
    description: 'Perfect for personal websites and blogs',
    icon: Sparkles,
    features: {
      websites: '1',
      storage: '10GB SSD',
      bandwidth: '100GB',
      ssl: true,
      backups: false,
      cdn: true,
      support: 'Standard',
      email: false,
      security: 'Basic',
      uptime: '99.9%',
    },
  },
  {
    name: 'Business',
    link: 'https://hostgenie.in/clients/index.php?rp=/store/web-hosting/business',
    price: { monthly: 299, yearly: 2990 },
    description: 'Ideal for growing businesses',
    icon: Zap,
    highlighted: true,
    features: {
      websites: '3',
      storage: '30GB SSD',
      bandwidth: 'Unlimited',
      ssl: true,
      backups: true,
      cdn: true,
      support: 'Priority',
      email: true,
      security: 'Advanced',
      uptime: '99.95%',
    },
  },
  {
    name: 'Enterprise',
    link: 'https://hostgenie.in/clients/index.php?rp=/store/web-hosting/enterprise',
    price: { monthly: 599, yearly: 5990 },
    description: 'For large-scale applications',
    icon: Crown,
    features: {
      websites: 'Unlimited',
      storage: '100GB SSD',
      bandwidth: 'Unlimited',
      ssl: true,
      backups: true,
      cdn: true,
      support: 'Dedicated',
      email: true,
      security: 'Enterprise',
      uptime: '99.99%',
    },
  },
];

const comparisonFeatures = [
  { key: 'websites', label: 'Websites', tooltip: 'Number of websites you can host' },
  { key: 'storage', label: 'Storage', tooltip: 'SSD storage space included' },
  { key: 'bandwidth', label: 'Bandwidth', tooltip: 'Monthly data transfer limit' },
  { key: 'ssl', label: 'Free SSL', tooltip: 'Free SSL certificate included' },
  { key: 'backups', label: 'Daily Backups', tooltip: 'Automatic daily backups' },
  { key: 'cdn', label: 'Global CDN', tooltip: 'Content delivery network' },
  { key: 'support', label: 'Support Level', tooltip: 'Customer support tier' },
  { key: 'email', label: 'Professional Email', tooltip: 'Business email accounts' },
  { key: 'security', label: 'Security', tooltip: 'Security features included' },
  { key: 'uptime', label: 'Uptime SLA', tooltip: 'Service level agreement' },
];

export default function Hosting() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="relative min-h-screen pt-20">
      {/* Background */}
      <GridBackground showParticles={true} showOrbs={true} />
      
      {/* Hero Section */}
      <SectionWrapper className="relative">
        <SectionHeader
          title="Hosting Plans"
          subtitle="Choose the perfect plan for your needs. All plans include our core features with no hidden fees."
        />

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <span className={`text-sm ${!isYearly ? 'text-white' : 'text-white/50'}`}>
            Monthly
          </span>
          <Switch
            checked={isYearly}
            onCheckedChange={setIsYearly}
          />
          <span className={`text-sm ${isYearly ? 'text-white' : 'text-white/50'}`}>
            Yearly
          </span>
          {isYearly && (
            <span className="px-2 py-1 rounded-full bg-neon-purple/20 text-neon-purple text-xs font-medium">
              Save 20%
            </span>
          )}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const price = isYearly ? plan.price.yearly : plan.price.monthly;
            
            return (
              <div key={plan.name} className={index === 2 ? "md:col-span-2 lg:col-span-1 flex justify-center w-full" : ""}>
                <div className={index === 2 ? "w-full md:w-1/2 lg:w-full" : "w-full"}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className={`relative rounded-2xl p-6 md:p-8 ${
                      plan.highlighted
                        ? 'bg-gradient-to-b from-neon-purple/20 to-neon-blue/10 border-2 border-neon-purple/50'
                        : 'glass border border-white/10'
                    }`}
                  >
                    {plan.highlighted && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue text-white text-xs font-semibold">
                          Recommended
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-6">
                      <div className={`w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center ${
                        plan.highlighted
                          ? 'bg-gradient-to-br from-neon-purple to-neon-blue'
                          : 'bg-white/10'
                      }`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                      <p className="text-white/60 text-sm">{plan.description}</p>
                    </div>

                    <div className="text-center mb-8">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-white/60 text-lg">₹</span>
                        <span className="text-5xl font-bold text-white">{price}</span>
                      </div>
                      <span className="text-white/40 text-sm">
                        /{isYearly ? 'year' : 'month'}
                      </span>
                    </div>

                    <Button
                      onClick={() => window.location.href = plan.link}
                      className={`w-full font-medium ${
                        plan.highlighted
                          ? 'bg-gradient-to-r from-neon-purple to-neon-blue hover:opacity-90'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      Get Started
                    </Button>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl border border-white/10 overflow-hidden"
        >
          <div className="p-6 border-b border-white/10">
            <h3 className="text-xl font-bold text-white">Feature Comparison</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-4 text-white/60 font-medium">Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className="text-center p-4 text-white font-medium">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature) => (
                  <tr key={feature.key} className="border-b border-white/5 last:border-0">
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-white/80">{feature.label}</span>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <HelpCircle className="w-4 h-4 text-white/40" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{feature.tooltip}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </td>
                    {plans.map((plan) => {
                      const value = plan.features[feature.key as keyof typeof plan.features];
                      return (
                        <td key={plan.name} className="text-center p-4">
                          {typeof value === 'boolean' ? (
                            value ? (
                              <Check className="w-5 h-5 text-neon-purple mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-white/20 mx-auto" />
                            )
                          ) : (
                            <span className="text-white/80">{value}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </SectionWrapper>

      <CTASection
        title="Still Have Questions?"
        subtitle="Our team is here to help you choose the perfect plan for your needs."
        primaryCta={{ text: 'Contact Support', href: '/contact' }}
        secondaryCta={{ text: 'View Documentation', href: '#' }}
      />
    </main>
  );
}
