import { useState, useEffect } from "react";
import { useMenuStore } from "@/lib/store/menu";
import { usePathname } from "next/navigation";

export type UserTier = "free" | "standard" | "premium";

export function useSidebar() {
  const { isOpen, toggle, close, open } = useMenuStore();
  const pathname = usePathname();
  const [showAIIntro, setShowAIIntro] = useState(false);
  const [userId, setUserId] = useState("dev");
  const [activeSection, setActiveSection] = useState<string>("");
  const [isDesktop, setIsDesktop] = useState(false);
  const [userTier, setUserTier] = useState<UserTier>("free");
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({
    challenges: false
  });

  // Initialize client-side state
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUserId(localStorage.getItem("userId") || "dev");
      
      // This would be replaced with actual user tier from auth/database
      setUserTier((localStorage.getItem("userTier") as UserTier) || "free");
      
      const checkIfDesktop = () => {
        const isLargeScreen = window.innerWidth >= 1024;
        setIsDesktop(isLargeScreen);
        
        // On desktop, force sidebar open
        if (isLargeScreen && !isOpen) {
          open();
        }
      };
      
      checkIfDesktop();
      window.addEventListener('resize', checkIfDesktop);
      
      return () => {
        window.removeEventListener('resize', checkIfDesktop);
      };
    }
  }, [isOpen, open]);

  // Toggle collapsible section
  const toggleSection = (sectionId: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Set active section based on pathname
  useEffect(() => {
    if (pathname === "/dashboard") setActiveSection("dashboard");
    else if (pathname === "/habits") setActiveSection("habits");
    else if (pathname?.startsWith("/challenges")) setActiveSection("challenges");
    else if (pathname === "/milestones") setActiveSection("milestones");
    else if (pathname === "/analytics") setActiveSection("analytics");
    else if (pathname === "/ai-suggestions") setActiveSection("ai-suggestions");
    else if (pathname === "/notifications") setActiveSection("notifications");
    else if (pathname?.startsWith("/profile")) setActiveSection("profile");
    else if (pathname === "/settings") setActiveSection("settings");
    else if (pathname === "/privacy") setActiveSection("privacy");
  }, [pathname]);

  // Check if user has seen the AI intro on first load
  useEffect(() => {
    const hasSeenAIIntro = typeof window !== 'undefined' ? localStorage.getItem("hasSeenAIIntro") : null;
    if (!hasSeenAIIntro) {
      const timer = setTimeout(() => {
        setShowAIIntro(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  return {
    isOpen,
    toggle,
    close,
    open,
    showAIIntro,
    setShowAIIntro,
    userId,
    activeSection,
    isDesktop,
    userTier,
    collapsedSections,
    toggleSection
  };
} 