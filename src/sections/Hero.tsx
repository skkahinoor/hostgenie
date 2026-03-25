import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Zap, Shield, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FloatingOrbs from '@/components/3d/FloatingOrbs';

const stats = [
  { value: '99.9%', label: 'Uptime' },
  { value: '50ms', label: 'Response Time' },
  { value: '24/7', label: 'Support' },
  { value: '10K+', label: 'Customers' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 3D Background - positioned behind everything */}
      <div className="absolute inset-0">
        <FloatingOrbs />
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" style={{ zIndex: 1 }} />
      
      {/* Gradient Orbs - CSS based glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-neon-purple/20 md:bg-neon-purple/20 rounded-full blur-[80px] md:blur-[150px] animate-pulse-glow pointer-events-none" style={{ zIndex: 1 }} />
      <div className="absolute bottom-1/4 right-1/4 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-neon-blue/15 md:bg-neon-blue/15 rounded-full blur-[60px] md:blur-[120px] animate-pulse-glow pointer-events-none" style={{ zIndex: 1, animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-neon-cyan/10 md:bg-neon-cyan/10 rounded-full blur-[50px] md:blur-[100px] animate-pulse-glow pointer-events-none" style={{ zIndex: 1, animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" style={{ zIndex: 10 }}>
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <Zap className="w-4 h-4 text-neon-purple" />
            <span className="text-sm text-white/80">Now with AI-powered optimization</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Fast, Secure &{' '}
            <span className="text-gradient">Reliable</span>
            <br />
            Web Hosting
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Experience lightning-fast performance with 99.9% uptime guarantee. 
            Powered by cutting-edge infrastructure and 24/7 expert support.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/#/hosting">
              <Button
                size="lg"
                className="bg-gradient-to-r from-neon-purple to-neon-blue hover:opacity-90 text-white font-medium px-8 py-6 text-lg transition-all duration-300 hover:shadow-glow group"
              >
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/#/hosting">
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg transition-all duration-300 group"
              >
                <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                View Plans
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="glass rounded-2xl p-4 md:p-6"
              >
                <div className="text-2xl md:text-3xl font-bold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 flex items-center justify-center gap-8 opacity-50"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-white/60" />
              <span className="text-white/60 text-sm">SSL Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-white/60" />
              <span className="text-white/60 text-sm">Global CDN</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" style={{ zIndex: 20 }} />
    </section>
  );
}
