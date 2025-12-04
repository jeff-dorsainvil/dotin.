import { useState } from "react";
import { useChat } from "ai/react";

export function useAIHelp() {
  const [showAIIntro, setShowAIIntro] = useState(false);
  const { setInput } = useChat();

  const handleAIButtonClick = () => {
    // Check if the user has seen the AI intro before using local storage
    const hasSeenAIIntro = typeof window !== 'undefined' ? localStorage.getItem("hasSeenAIIntro") : null;
    if (!hasSeenAIIntro) {
      setShowAIIntro(true);
    } else {
      // Directly open the AI chat
      document.dispatchEvent(new KeyboardEvent('keydown', {
        key: '/',
        code: 'Slash',
        keyCode: 191,
        which: 191
      }));
    }
  };

  const handleStartAIChat = () => {
    // Mark that the user has seen the AI intro
    if (typeof window !== 'undefined') {
      localStorage.setItem("hasSeenAIIntro", "true");
    }
    
    // Trigger the AI chat overlay with a helpful first message
    setInput("Hi! I'd like some help with my habits and goals.");
    
    // Programmatically trigger the / key to open the AI overlay
    setTimeout(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', {
        key: '/',
        code: 'Slash',
        keyCode: 191,
        which: 191
      }));
    }, 300);
  };

  return {
    showAIIntro,
    setShowAIIntro,
    handleAIButtonClick,
    handleStartAIChat
  };
} 