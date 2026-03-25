import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeader } from '@/components/SectionWrapper';

const technologies = [
  { name: 'AWS', color: '#FF9900' },
  { name: 'Google Cloud', color: '#4285F4' },
  { name: 'DigitalOcean', color: '#0080FF' },
  { name: 'Nginx', color: '#009639' },
  { name: 'Docker', color: '#2496ED' },
  { name: 'Redis', color: '#DC382D' },
  { name: 'Kubernetes', color: '#326CE5' },
  { name: 'PostgreSQL', color: '#336791' },
];

export default function TechStack() {
  return (
    <SectionWrapper className="relative py-16">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />

      <div className="relative">
        <SectionHeader
          title="Powered by Industry Leaders"
          subtitle="We use the same infrastructure trusted by the world's leading companies."
        />

        {/* Tech Badges */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="group relative"
            >
              <div 
                className="px-6 py-3 rounded-xl glass border border-white/10 hover:border-white/20 transition-all duration-300"
                style={{ 
                  boxShadow: `0 0 20px ${tech.color}10`,
                }}
              >
                <span 
                  className="text-white/80 font-medium group-hover:text-white transition-colors"
                  style={{ 
                    textShadow: `0 0 20px ${tech.color}40`,
                  }}
                >
                  {tech.name}
                </span>
              </div>
              {/* Glow effect */}
              <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"
                style={{ backgroundColor: `${tech.color}20` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '15+', label: 'Data Centers' },
            { value: '50+', label: 'CDN Locations' },
            { value: '100Gbps', label: 'Network Speed' },
            { value: '<50ms', label: 'Avg. Latency' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/50 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
