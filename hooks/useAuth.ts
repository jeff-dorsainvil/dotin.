import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export function useAuth() {
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return {
    handleLogout
  };
} 