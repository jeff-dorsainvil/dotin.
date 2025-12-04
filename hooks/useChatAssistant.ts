import { useState, useRef, useEffect } from "react";
import { useChat } from "ai/react";

export function useChatAssistant(userName: string) {
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [charCount, setCharCount] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading: isChatLoading,
    setInput
  } = useChat({
    api: "/api/chat",
  });

  // Show welcome message when component mounts if there are no messages
  useEffect(() => {
    if (messages.length === 0) {
      // Add system message explaining what this assistant can do
      const welcomeMessage = {
        id: 'welcome-message',
        role: 'assistant' as const,
        content: `Hello ${userName}! I'm your AI Assistant for Dotin. I can help you with:

• Creating personalized habit plans
• Analyzing your progress and patterns
• Suggesting new habits based on your goals
• Providing strategies to stay consistent

What would you like help with today?`
      };
      
      // @ts-ignore - adding a message directly for display purposes
      messages.push(welcomeMessage);
    }
  }, [messages, userName]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Update char count when input changes
  useEffect(() => {
    setCharCount(input.length);
  }, [input]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSubmit(e);
  };

  const handlePromptSelect = (promptText: string) => {
    setSelectedPrompt(promptText);
    setInput(promptText);
    
    // Auto submit after a short delay for UX
    setTimeout(() => {
      if (inputRef.current) {
        const form = inputRef.current.form;
        if (form) form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    }, 300);
  };

  return {
    messages,
    input,
    charCount,
    isChatLoading,
    handleInputChange,
    handleFormSubmit,
    handlePromptSelect,
    inputRef,
    messagesEndRef,
    setInput
  };
} 