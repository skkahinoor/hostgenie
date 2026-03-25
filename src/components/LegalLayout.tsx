import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalLayout({ title, lastUpdated, children }: LegalLayoutProps) {
  return (
    <SectionWrapper className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
          <p className="text-white/60">Last Updated: {lastUpdated}</p>
          <div className="mt-8 h-1 w-24 bg-gradient-to-r from-neon-purple to-neon-blue mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass p-8 md:p-12 rounded-3xl border-white/10 prose prose-invert prose-purple max-w-none"
        >
          <div className="space-y-8 text-white/80 leading-relaxed">
            {children}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
