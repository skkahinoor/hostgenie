import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CTASectionProps {
  title: string;
  subtitle?: string;
  primaryCta?: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
}

export default function CTASection({
  title,
  subtitle,
  primaryCta = { text: 'Get Started', href: '/hosting' },
  secondaryCta = { text: 'Contact Us', href: '/contact' },
}: CTASectionProps) {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/20 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-neon-blue/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-neon-cyan/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue mb-8">
            <Sparkles className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {title.split(' ').map((word, i) => {
              const highlightWords = ['Start', 'Ready', 'Launch', 'Build', 'Grow'];
              if (highlightWords.some(hw => word.toLowerCase().includes(hw.toLowerCase()))) {
                return <span key={i} className="text-gradient">{word} </span>;
              }
              return <span key={i}>{word} </span>;
            })}
          </h2>

          {/* Subtitle */}
          {subtitle && (
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              {subtitle}
            </p>
          )}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={primaryCta.href}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-neon-purple to-neon-blue hover:opacity-90 text-white font-medium px-8 py-6 text-lg transition-all duration-300 hover:shadow-glow group"
              >
                {primaryCta.text}
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to={secondaryCta.href}>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg transition-all duration-300"
              >
                {secondaryCta.text}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
