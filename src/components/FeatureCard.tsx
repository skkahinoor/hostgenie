import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: 'purple' | 'blue' | 'cyan' | 'pink' | 'gold';
  delay?: number;
  className?: string;
}

const gradientMap = {
  purple: 'from-neon-purple to-violet-500',
  blue: 'from-neon-blue to-blue-500',
  cyan: 'from-neon-cyan to-cyan-500',
  pink: 'from-pink-500 to-rose-500',
  gold: 'from-neon-gold to-amber-500',
};

const glowMap = {
  purple: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]',
  blue: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]',
  cyan: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]',
  pink: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]',
  gold: 'group-hover:shadow-[0_0_30px_rgba(251,191,36,0.3)]',
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient = 'purple',
  delay = 0,
  className,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={cn(
        'group relative p-6 rounded-2xl glass border border-white/10',
        'hover:border-white/20 transition-all duration-500',
        glowMap[gradient],
        className
      )}
    >
      {/* Background gradient on hover */}
      <div
        className={cn(
          'absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500',
          gradientMap[gradient]
        )}
      />

      <div className="relative">
        {/* Icon */}
        <div
          className={cn(
            'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4',
            gradientMap[gradient]
          )}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>

        {/* Content */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gradient transition-all duration-300">
          {title}
        </h3>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
