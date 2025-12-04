"use client";

import { Sidebar } from "./Sidebar";
import { Menu } from "lucide-react";
import { useMenuStore } from "@/lib/store/menu";
import { useEffect, useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: Readonly<LayoutProps>) {
  const { toggle, isOpen } = useMenuStore();
  const [isDesktop, setIsDesktop] = useState(false);
  
  // Detect desktop view
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkIfDesktop = () => {
        setIsDesktop(window.innerWidth >= 1024);
      };
      
      checkIfDesktop();
      window.addEventListener('resize', checkIfDesktop);
      
      return () => {
        window.removeEventListener('resize', checkIfDesktop);
      };
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-background-main relative overflow-x-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[calc(var(--header-height)+8rem)] bg-grid-pattern opacity-40" />
      </div>
      <Sidebar />
      <main className={`flex-1 p-4 md:p-8 pb-24 text-text-primary pt-16 transition-all duration-300 relative z-10 overflow-x-hidden ${isDesktop ? 'lg:ml-[17rem]' : 'lg:ml-0'}`}>
        {/* Mobile header with menu button and logo side by side */}
        <div className="flex items-center mb-6 lg:hidden">
          <button
            onClick={toggle}
            className="p-2 text-text-secondary hover:text-text-primary"
          >
            <Menu className="h-6 w-6" />
          </button>
          <h1 className="text-2xl font-bold text-text-primary ml-2">
            Dot<span className="text-primary">in</span>
          </h1>
        </div>
        
        <div className="w-full max-w-full mx-auto mt-10">
          {children}
        </div>
        <div className="h-20" /> {/* Spacer for fixed elements */}
      </main>
    </div>
  );
} 