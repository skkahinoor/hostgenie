import { motion } from 'framer-motion';
import { 
  Rocket, 
  Shield, 
  Zap, 
  Server, 
  Wrench, 
  Target,
  Users,
  Award,
  Globe
} from 'lucide-react';
import SectionWrapper, { SectionHeader } from '@/components/SectionWrapper';
import CTASection from '@/components/CTASection';
import GridBackground from '@/components/3d/GridBackground';

const values = [
  {
    icon: Zap,
    title: 'Speed First',
    description: 'We believe every millisecond counts. Our infrastructure is optimized for maximum performance.',
  },
  {
    icon: Shield,
    title: 'Security Focused',
    description: 'Your data security is our top priority. We implement enterprise-grade security measures.',
  },
  {
    icon: Target,
    title: 'Reliability',
    description: '99.9% uptime guarantee backed by our SLA. We keep your business running 24/7.',
  },
  {
    icon: Users,
    title: 'Customer Centric',
    description: 'Our support team is available round the clock to help you with any issues.',
  },
];

const timeline = [
  {
    icon: Rocket,
    title: 'Setup',
    description: 'Quick and easy onboarding with our automated setup process. Get your website online in minutes.',
    color: 'from-neon-purple to-violet-500',
  },
  {
    icon: Shield,
    title: 'Security',
    description: 'Enterprise-grade security with free SSL, DDoS protection, and regular security audits.',
    color: 'from-neon-blue to-blue-500',
  },
  {
    icon: Zap,
    title: 'Optimization',
    description: 'AI-powered performance optimization ensures your website runs at peak efficiency.',
    color: 'from-neon-cyan to-cyan-500',
  },
  {
    icon: Server,
    title: 'Deployment',
    description: 'Deploy with confidence using our global CDN and multiple data center locations.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    description: '24/7 monitoring and proactive maintenance to prevent issues before they occur.',
    color: 'from-neon-gold to-amber-500',
  },
];

const stats = [
  { value: '10K+', label: 'Active Customers', icon: Users },
  { value: '50+', label: 'Global Locations', icon: Globe },
  { value: '99.9%', label: 'Uptime', icon: Target },
  { value: '24/7', label: 'Support', icon: Award },
];

export default function About() {
  return (
    <main className="relative min-h-screen pt-20">
      {/* Background */}
      <GridBackground showParticles={true} showOrbs={true} />

      {/* Hero Section */}
      <SectionWrapper className="relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our <span className="text-gradient">Story</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-8">
              HostGenie was founded with a simple mission: to provide fast, secure, and reliable 
              web hosting that empowers businesses to succeed online. We believe that great hosting 
              should be accessible to everyone, from individual bloggers to enterprise corporations.
            </p>
            <p className="text-white/60 leading-relaxed">
              Today, we power thousands of websites worldwide, delivering exceptional performance 
              and unmatched reliability. Our team of experts works around the clock to ensure your 
              online presence remains strong and secure.
            </p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Stats Section */}
      <SectionWrapper className="py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <Icon className="w-8 h-8 text-neon-purple mx-auto mb-4" />
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Mission & Values */}
      <SectionWrapper>
        <SectionHeader
          title="Our Mission"
          subtitle="We're on a mission to democratize high-performance web hosting, making it accessible to businesses of all sizes."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-white/60 leading-relaxed">{value.description}</p>
              </motion.div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Timeline Section */}
      <SectionWrapper>
        <SectionHeader
          title="How It Works"
          subtitle="Our streamlined process ensures your website is set up, secured, and optimized for success."
        />

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple via-neon-blue to-neon-cyan hidden md:block" />
          
          <div className="space-y-12">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center z-10`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className={`flex-1 glass rounded-2xl p-6 border border-white/10 ${
                    isEven ? 'md:text-right md:mr-8' : 'md:ml-8'
                  }`}>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 leading-relaxed">{item.description}</p>
                  </div>
                  
                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        title="Join the HostGenie Family"
        subtitle="Experience the difference of premium hosting. Start your journey with us today."
        primaryCta={{ text: 'Get Started', href: '/hosting' }}
        secondaryCta={{ text: 'Contact Us', href: '/contact' }}
      />
    </main>
  );
}
