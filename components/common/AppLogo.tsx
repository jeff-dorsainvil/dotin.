"use client";

interface AppLogoProps {
  mobileVersion?: boolean;
}

export default function AppLogo({ mobileVersion = false }: Readonly<AppLogoProps>) {
  return (
    <div className={`flex items-center ${mobileVersion ? '' : 'md:flex'}`}>
      <span className={`${mobileVersion ? 'text-2xl' : 'text-3xl'} font-bold text-white tracking-tight flex items-center`}>
        dot<span className="text-primary">in</span>
      </span>
    </div>
  );
} 