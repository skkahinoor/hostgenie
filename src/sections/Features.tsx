import { 
  Zap, 
  Clock, 
  Shield, 
  Database, 
  Globe, 
  Activity 
} from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import SectionWrapper, { SectionHeader } from '@/components/SectionWrapper';

const features = [
  {
    icon: Zap,
    title: 'High-Performance SSD',
    description: 'Lightning-fast NVMe SSD storage ensures your website loads in milliseconds, not seconds.',
    gradient: 'purple' as const,
  },
  {
    icon: Clock,
    title: '99.9% Uptime',
    description: 'Our enterprise-grade infrastructure guarantees your website stays online around the clock.',
    gradient: 'blue' as const,
  },
  {
    icon: Shield,
    title: 'Free SSL Certificate',
    description: 'Every plan includes free SSL certificates to keep your data secure and boost SEO rankings.',
    gradient: 'cyan' as const,
  },
  {
    icon: Database,
    title: 'Daily Backups',
    description: 'Automatic daily backups with one-click restore ensure your data is always protected.',
    gradient: 'pink' as const,
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Content delivery network with 50+ locations worldwide for blazing-fast global performance.',
    gradient: 'gold' as const,
  },
  {
    icon: Activity,
    title: '24/7 Monitoring',
    description: 'Real-time server monitoring and proactive issue resolution by our expert team.',
    gradient: 'purple' as const,
  },
];

export default function Features() {
  return (
    <SectionWrapper className="relative">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-neon-purple/10 rounded-full blur-[60px] md:blur-[150px] -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-[150px] md:w-[300px] h-[150px] md:h-[300px] bg-neon-blue/10 rounded-full blur-[50px] md:blur-[120px] -translate-y-1/2" />
      </div>

      <div className="relative">
        <SectionHeader
          title="Why Choose HostGenie"
          subtitle="Experience the difference with our premium hosting features designed for performance, security, and reliability."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              gradient={feature.gradient}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
