import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  icon?: 'sparkles' | 'zap' | 'crown';
  ctaText?: string;
  onCtaClick?: () => void;
  delay?: number;
}

const iconMap = {
  sparkles: Sparkles,
  zap: Zap,
  crown: Crown,
};

export default function PricingCard({
  name,
  price,
  period = '/month',
  description,
  features,
  highlighted = false,
  icon = 'sparkles',
  ctaText = 'Get Started',
  onCtaClick,
  delay = 0,
}: PricingCardProps) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={cn(
        'relative rounded-2xl p-6 md:p-8 transition-all duration-500',
        highlighted
          ? 'bg-gradient-to-b from-neon-purple/20 to-neon-blue/10 border-2 border-neon-purple/50'
          : 'glass border border-white/10 hover:border-white/20'
      )}
    >
      {/* Glow effect for highlighted card */}
      {highlighted && (
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan opacity-20 blur-xl" />
      )}
      
      <div className="relative">
        {/* Badge */}
        {highlighted && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2">
            <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue text-white text-xs font-semibold whitespace-nowrap">
              Recommended
            </span>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-6">
          <div
            className={cn(
              'w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center',
              highlighted
                ? 'bg-gradient-to-br from-neon-purple to-neon-blue'
                : 'bg-white/10'
            )}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
          <p className="text-white/60 text-sm">{description}</p>
        </div>

        {/* Price */}
        <div className="text-center mb-8">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-white/60 text-lg">₹</span>
            <span className="text-5xl font-bold text-white">{price}</span>
          </div>
          <span className="text-white/40 text-sm">{period}</span>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div
                className={cn(
                  'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                  highlighted
                    ? 'bg-neon-purple/20 text-neon-purple'
                    : 'bg-white/10 text-white/60'
                )}
              >
                <Check className="w-3 h-3" />
              </div>
              <span className="text-white/80 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Button
          onClick={onCtaClick}
          className={cn(
            'w-full font-medium transition-all duration-300',
            highlighted
              ? 'bg-gradient-to-r from-neon-purple to-neon-blue hover:opacity-90 text-white hover:shadow-glow'
              : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
          )}
        >
          {ctaText}
        </Button>
      </div>
    </motion.div>
  );
}
