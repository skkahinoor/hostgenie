import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  withContainer?: boolean;
  withPadding?: boolean;
}

export default function SectionWrapper({
  children,
  className,
  id,
  withContainer = true,
  withPadding = true,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative',
        withPadding && 'py-20 md:py-32',
        className
      )}
    >
      {withContainer ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-12 md:mb-16',
        centered && 'text-center',
        className
      )}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
        {title.split(' ').map((word, i) => {
          const highlightWords = ['Fast', 'Secure', 'Reliable', 'Premium', 'Powerful', 'Global'];
          if (highlightWords.some(hw => word.toLowerCase().includes(hw.toLowerCase()))) {
            return <span key={i} className="text-gradient">{word} </span>;
          }
          return <span key={i}>{word} </span>;
        })}
      </h2>
      {subtitle && (
        <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
