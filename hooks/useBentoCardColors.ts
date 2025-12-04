import { useMemo } from 'react';

interface ColorClasses {
  primary: string;
  glow: string;
  icon: string;
  iconBg: string;
  gradient: string;
  text: string;
  particleColor: string;
}

export const useBentoCardColors = (colorAccent: string) => {
  const colorClasses = useMemo(() => {
    const colorMap: Record<string, ColorClasses> = {
      indigo: {
        primary: 'bg-indigo-500',
        glow: 'from-indigo-500/60 to-indigo-500/5',
        icon: 'text-white',
        iconBg: 'bg-indigo-500',
        gradient: 'from-indigo-500 to-indigo-600',
        text: 'text-indigo-300',
        particleColor: 'rgba(99, 102, 241, 0.8)'
      },
      blue: {
        primary: 'bg-blue-500',
        glow: 'from-blue-500/60 to-blue-500/5',
        icon: 'text-white',
        iconBg: 'bg-blue-500',
        gradient: 'from-blue-500 to-blue-600',
        text: 'text-blue-300',
        particleColor: 'rgba(59, 130, 246, 0.8)'
      },
      green: {
        primary: 'bg-green-500',
        glow: 'from-green-500/60 to-green-500/5',
        icon: 'text-white',
        iconBg: 'bg-green-500',
        gradient: 'from-green-500 to-green-600',
        text: 'text-green-300',
        particleColor: 'rgba(34, 197, 94, 0.8)'
      },
      emerald: {
        primary: 'bg-emerald-500',
        glow: 'from-emerald-500/60 to-emerald-500/5',
        icon: 'text-white',
        iconBg: 'bg-emerald-500',
        gradient: 'from-emerald-500 to-emerald-600',
        text: 'text-emerald-300',
        particleColor: 'rgba(16, 185, 129, 0.8)'
      },
      yellow: {
        primary: 'bg-yellow-500',
        glow: 'from-yellow-500/60 to-yellow-500/5',
        icon: 'text-white',
        iconBg: 'bg-yellow-500',
        gradient: 'from-yellow-500 to-yellow-600',
        text: 'text-yellow-300',
        particleColor: 'rgba(234, 179, 8, 0.8)'
      },
      amber: {
        primary: 'bg-amber-500',
        glow: 'from-amber-500/60 to-amber-500/5',
        icon: 'text-white',
        iconBg: 'bg-amber-500',
        gradient: 'from-amber-500 to-amber-600',
        text: 'text-amber-300',
        particleColor: 'rgba(245, 158, 11, 0.8)'
      },
      purple: {
        primary: 'bg-purple-500',
        glow: 'from-purple-500/60 to-purple-500/5',
        icon: 'text-white',
        iconBg: 'bg-purple-500',
        gradient: 'from-purple-500 to-purple-600',
        text: 'text-purple-300',
        particleColor: 'rgba(168, 85, 247, 0.8)'
      },
      pink: {
        primary: 'bg-pink-500',
        glow: 'from-pink-500/60 to-pink-500/5',
        icon: 'text-white',
        iconBg: 'bg-pink-500',
        gradient: 'from-pink-500 to-pink-600',
        text: 'text-pink-300',
        particleColor: 'rgba(236, 72, 153, 0.8)'
      },
      rose: {
        primary: 'bg-rose-500',
        glow: 'from-rose-500/60 to-rose-500/5',
        icon: 'text-white',
        iconBg: 'bg-rose-500',
        gradient: 'from-rose-500 to-rose-600',
        text: 'text-rose-300',
        particleColor: 'rgba(244, 63, 94, 0.8)'
      },
      orange: {
        primary: 'bg-orange-500',
        glow: 'from-orange-500/60 to-orange-500/5',
        icon: 'text-white',
        iconBg: 'bg-orange-500',
        gradient: 'from-orange-500 to-orange-600',
        text: 'text-orange-300',
        particleColor: 'rgba(249, 115, 22, 0.8)'
      },
      cyan: {
        primary: 'bg-cyan-500',
        glow: 'from-cyan-500/60 to-cyan-500/5',
        icon: 'text-white',
        iconBg: 'bg-cyan-500',
        gradient: 'from-cyan-500 to-cyan-600',
        text: 'text-cyan-300',
        particleColor: 'rgba(6, 182, 212, 0.8)'
      }
    };

    return colorMap[colorAccent] || colorMap.indigo;
  }, [colorAccent]);

  const rgbValue = useMemo(() => {
    const colorMap: Record<string, string> = {
      indigo: '79, 70, 229',
      blue: '59, 130, 246',
      green: '34, 197, 94',
      emerald: '16, 185, 129',
      yellow: '234, 179, 8',
      amber: '245, 158, 11',
      purple: '168, 85, 247',
      pink: '236, 72, 153',
      rose: '244, 63, 94',
      orange: '249, 115, 22',
      cyan: '6, 182, 212'
    };
    
    return colorMap[colorAccent] || colorMap.indigo;
  }, [colorAccent]);

  return { colorClasses, rgbValue };
}; 