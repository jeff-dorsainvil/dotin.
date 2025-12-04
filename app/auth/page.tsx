"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/contexts/AuthContext";
import Auth from "@/components/auth/index";
import { useRouter } from "next/navigation";
import AppLogo from "@/components/common/AppLogo";
import AuthBackgroundElements from "@/components/auth/AuthBackgroundElements";
import PromoSection from "@/components/auth/PromoSection";

export default function AuthPage() {
  const { session, loading, user, authStep } = useAuth();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // If user is authenticated and has completed their profile, redirect to dashboard
    if (session && !loading && user?.profile_complete && authStep === 'complete') {
      setIsRedirecting(true);
      router.replace("/dashboard");
    }
  }, [session, loading, user, authStep, router]);

  // Show loading state
  if (loading || isRedirecting) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background-main text-text-primary">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-text-primary"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen w-full bg-background-main overflow-hidden relative flex flex-col md:flex-row">
      {/* Main background */}
      <div className="absolute inset-0 bg-background-main z-0" />
      
      {/* Animated background elements */}
      <AuthBackgroundElements />
      
      {/* Auth form section - on mobile: top, on desktop: right */}
      <div className="order-1 md:order-2 w-full md:w-5/12 lg:w-1/2 relative md:h-screen flex flex-col justify-start md:justify-center items-center pt-8 pb-6 md:py-0 px-4 sm:px-6 z-10">
        {/* Mobile logo - shown only on small screens at the top */}
        <div className="md:hidden mb-6 flex justify-center">
          <AppLogo mobileVersion={true} />
        </div>
        
        <div className="w-full max-w-md">
          <Auth />
        </div>
      </div>
      
      <PromoSection />
    </main>
  );
} 