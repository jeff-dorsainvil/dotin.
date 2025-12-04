import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/contexts/AuthContext';

const Header = () => {
  const { user, loading } = useAuth();
  
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100; // Adjust based on your header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4">
      <div className="w-[100%] md:w-[60vw] mx-auto max-w-7xl px-4">
        <div className="backdrop-blur-md bg-background-light/10 border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-xl transition-all duration-300 hover:bg-background-light/15 hover:border-white/20">
          {/* Logo */}
          <div className="flex items-center">
            <Link 
              href="/#hero" 
              className="flex items-center gap-0.5"
              onClick={(e) => scrollToSection(e, 'hero')}
            >
              <span className="text-white font-bold text-xl">dotin</span>
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
            </Link>
          </div>
          
          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/#features" 
              className="text-sm text-muted-foreground hover:text-indigo-400 transition-colors duration-300"
              onClick={(e) => scrollToSection(e, 'features')}
            >
              Features
            </Link>
            <Link 
              href="/#habits" 
              className="text-sm text-muted-foreground hover:text-indigo-400 transition-colors duration-300"
              onClick={(e) => scrollToSection(e, 'habits')}
            >
              Habits
            </Link>
            <Link 
              href="/#challenges" 
              className="text-sm text-muted-foreground hover:text-indigo-400 transition-colors duration-300"
              onClick={(e) => scrollToSection(e, 'challenges')}
            >
              Challenges
            </Link>
            <Link 
              href="/#pricing" 
              className="text-sm text-muted-foreground hover:text-indigo-400 transition-colors duration-300"
              onClick={(e) => scrollToSection(e, 'pricing')}
            >
              Pricing
            </Link>
          </nav>
          
          {/* Authentication buttons - conditionally rendered based on auth status */}
          <div className="flex items-center gap-3">
            {!loading && (
              user ? (
                <Link href="/dashboard">
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full px-4 hover:opacity-90 transition-all duration-300 shadow-md hover:shadow-indigo-500/20"
                  >
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/auth">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-muted-foreground hover:text-white hover:bg-white/5"
                    >
                      Log in
                    </Button>
                  </Link>
                  <Link href="/auth">
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full px-4 hover:opacity-90 transition-all duration-300 shadow-md hover:shadow-indigo-500/20"
                    >
                      Get Started
                    </Button>
                  </Link>
                </>
              )
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 