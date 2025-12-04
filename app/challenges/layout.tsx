"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { Layout } from "@/components/Layout";
import { redirect } from "next/navigation";

export default function ChallengesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [userEmail, setUserEmail] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const checkSession = async () => {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        return redirect("/auth/signin?redirect=/challenges");
      }
      
      setUserEmail(session.user?.email ?? "");
      setIsLoading(false);
    };
    
    checkSession();
  }, []);
  
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }
  
  return <Layout>{children}</Layout>;
} 