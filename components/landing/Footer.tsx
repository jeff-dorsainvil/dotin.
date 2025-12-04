import Link from 'next/link';
import { useFooterLinks } from '@/hooks/useFooterLinks';
import {  Twitter, Instagram } from 'lucide-react';
import { useMemo } from 'react';

// Social media links defined outside component to prevent recreation
const socialMediaLinks = [
  { icon: Twitter, href: "#", ariaLabel: "Twitter" },
  { icon: Instagram, href: "#", ariaLabel: "Instagram" },
];

export const Footer = () => {
  const { links } = useFooterLinks();
  
  // Memoize the current year to prevent unnecessary recalculation on re-renders
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  
  return (
    <footer className="py-12 border-t border-white/10 relative">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 animate-gradient bg-300%">Dotin</h2>
            <p className="text-sm text-muted-foreground mt-2">Build better habits, achieve your dreams</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-12 text-sm text-muted-foreground">
            {links.map((link, index) => (
              <Link 
                key={link.path}
                href={link.path} 
                className="hover:text-white transition-colors hover:scale-105 transform duration-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        
        {/* Social media links */}
        <div className="mt-10 flex justify-center gap-6">
          {socialMediaLinks.map((social) => (
            <a 
              key={social.ariaLabel}
              href={social.href} 
              className="text-muted-foreground hover:text-indigo-400 transition-colors"
              aria-label={social.ariaLabel}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-muted-foreground/60">
          © {currentYear} Dotin. All rights reserved.
        </div>
      </div>
    </footer>
  );
}; 