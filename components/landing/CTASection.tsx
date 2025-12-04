import Link from 'next/link';
import { useCTAContent } from '@/hooks/useCTAContent';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export const CTASection = () => {
  const { title, description, buttonText, subtextLine } = useCTAContent();
  
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
         
          {/* Main content */}
          <div className="relative p-8 md:p-12 rounded-2xl border border-white/10 bg-background-light/5 backdrop-blur-sm">
            
            {/* Content */}
            <div className="text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-medium text-violet-300 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-violet-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                </span>
                Ready to Transform Your Life?
              </div>
              
              {/* Title */}
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400">
                {title}
              </h2>
              
              {/* Description */}
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                {description}
              </p>
              
              {/* CTA Button */}
              <Button
                size="lg"
                className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-all duration-300 group"
                asChild
              >
                <Link href="/auth">
                  {buttonText}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              {/* Subtext */}
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-violet-400" />
                <span>{subtextLine}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}; 