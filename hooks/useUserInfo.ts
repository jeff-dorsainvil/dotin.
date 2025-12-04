import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase";

export function useUserInfo() {
  const [userName, setUserName] = useState("there");
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  
  const supabase = createClient();
  
  useEffect(() => {
    async function getUserInfo() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user?.email) {
          // Save full email
          setUserEmail(session.user.email);
          
          // Extract name from email (before @)
          const nameFromEmail = session.user.email.split('@')[0] || 'there';
          setUserName(nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1));
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    getUserInfo();
  }, [supabase]);

  return {
    userName,
    userEmail,
    isLoading
  };
} 