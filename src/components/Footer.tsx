import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Twitter, Github, Linkedin, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Shared Hosting', path: '/hosting' },
    { name: 'VPS Hosting', path: '/hosting' },
    { name: 'Cloud Hosting', path: '/hosting' },
    { name: 'Dedicated Servers', path: '/hosting' },
  ],
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Careers', path: '#' },
    { name: 'Blog', path: '#' },
  ],
  support: [
    { name: 'Help Center', path: '#' },
    { name: 'Documentation', path: '#' },
    { name: 'Status Page', path: '#' },
    { name: 'API Reference', path: '#' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '#' },
    { name: 'Terms of Service', path: '#' },
    { name: 'Cookie Policy', path: '#' },
    { name: 'GDPR', path: '#' },
  ],
};

const socialLinks = [
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'GitHub', icon: Github, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-b from-transparent to-black/40">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2 mb-2 lg:mb-0">
            <Link to="/" className="flex items-center gap-2 group mb-6">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue blur-lg opacity-50" />
              </div>
              <span className="text-xl font-bold text-white">
                Host<span className="text-gradient">Genie</span>
              </span>
            </Link>
            
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Premium web hosting solutions with lightning-fast speeds, 
              unmatched reliability, and 24/7 expert support.
            </p>
            
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm md:text-base">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm md:text-base">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm md:text-base">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <h3 className="text-white font-semibold mb-4 text-sm md:text-base">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="leading-tight">123 Tech Street, Silicon Valley, CA 94025</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>support@hostgenie.in</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 md:mt-16 pt-8 pb-8 md:pb-0 border-t border-white/5 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          <p className="text-white/60 text-sm text-center">
            © {new Date().getFullYear()} HostGenie. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-center">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-white/40 hover:text-white/60 text-xs sm:text-sm transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
