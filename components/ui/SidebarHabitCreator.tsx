import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, X, CheckCheck, RefreshCw, Sparkles } from "lucide-react";
import { addHabit } from "@/lib/habits";
import { useChat } from "ai/react";
import { Message } from "ai";
import { AIStatusIndicator } from "./AIStatusIndicator";
import { AISuggestionsOverlay } from "../habits/AISuggestionsOverlay";

type FrequencyOption = "daily" | "weekly";

interface SidebarHabitCreatorProps {
  userId: string;
}

export function SidebarHabitCreator({ userId }: Readonly<SidebarHabitCreatorProps>) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAIDialogOpen, setIsAIDialogOpen] = useState(false);
  const [frequency, setFrequency] = useState<FrequencyOption>("daily");
  const [latestQuestion, setLatestQuestion] = useState<string | null>(null);
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const creatorRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    setInput,
  } = useChat({
    api: "/api/chat",
    initialMessages: [
      {
        id: "init",
        role: "system",
        content:
          "You are a helpful AI assistant specialized in habit formation and goal setting...",
      } as Message,
    ],
  });

  // Extract the latest question for the input placeholder
  const latestQuestionForInput = messages
    .filter((m) => m.role === "assistant")
    .reverse()
    .find((m) => m.content.includes("?"))?.content;

  const handleAddHabit = async (name: string, freq: FrequencyOption) => {
    await addHabit(userId, name, freq);
    
    // Show success animation
    setAnimateSuccess(true);
    setTimeout(() => {
      setAnimateSuccess(false);
      setIsExpanded(false);
      setInput("");
    }, 1500);
    
    // Refresh the page after animation completes
    setTimeout(() => {
      window.location.reload();
    }, 1800);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isAIDialogOpen) {
      // If AI dialog is open, send input to AI
      if (!input.trim()) return;
      handleSubmit(e);
    } else {
      // If input starts with "/", open AI dialog
      if (input.startsWith("/")) {
        setIsAIDialogOpen(true);
        // Remove the "/" prefix
        setInput(input.slice(1));
        handleSubmit(e);
      } else {
        // Otherwise create a direct habit
        if (!input.trim()) return;
        await handleAddHabit(input, frequency);
      }
    }
  };

  // Handle "/" key press to open dialog when expanded
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "/" && isExpanded && !isAIDialogOpen && !isLoading) {
        e.preventDefault();
        setIsAIDialogOpen(true);
        setInput(""); // Clear input when opening dialog
      }
      
      // Open creator with + key
      if (e.key === "+" && !isExpanded) {
        e.preventDefault();
        setIsExpanded(true);
      }
      
      // Close with Escape key
      if (e.key === "Escape" && isExpanded && !isAIDialogOpen) {
        e.preventDefault();
        setIsExpanded(false);
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [isExpanded, isAIDialogOpen, isLoading, setInput]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (creatorRef.current && !creatorRef.current.contains(event.target as Node) && isExpanded && !isAIDialogOpen) {
        setIsExpanded(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExpanded, isAIDialogOpen]);

  const handleAIButtonClick = () => {
    setIsAIDialogOpen(true);
    setInput(""); // Clear input when opening dialog
  };

  return (
    <>
      <div ref={creatorRef} className="relative">
        <AnimatePresence>
          {isExpanded ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="fixed left-[20rem] top-[8rem] bg-background/95 backdrop-blur-lg shadow-[0_0_25px_rgba(0,0,0,0.1)] p-4 rounded-xl border border-white/20 z-50 w-96"
            >
              <div className="absolute top-3 right-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsExpanded(false)}
                  className="h-7 w-7 rounded-full bg-background-secondary/80 hover:bg-background-secondary text-muted-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
              
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-primary" />
                  Create New Habit
                </h3>
                
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <AIStatusIndicator onClick={handleAIButtonClick} />
                  </div>
                  
                  <div className="flex-grow relative">
                    <Label htmlFor="habit-name" className="sr-only">
                      {latestQuestionForInput ?? "Habit name"}
                    </Label>
                    <Input
                      id="habit-name"
                      type="text"
                      value={input}
                      onChange={handleInputChange}
                      placeholder={
                        latestQuestionForInput ??
                        "Add a new habit..."
                      }
                      disabled={isLoading || animateSuccess}
                      autoComplete="off"
                      autoFocus
                      className="w-full border border-white/10 bg-background-secondary/50 focus:border-primary/50 shadow-sm placeholder:text-muted-foreground/70"
                    />
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10 bg-background-secondary/30 shadow-sm">
                    <FrequencyButton
                      option="daily"
                      currentFrequency={frequency}
                      onClick={() => setFrequency("daily")}
                    >
                      Daily
                    </FrequencyButton>

                    <FrequencyButton
                      option="weekly"
                      currentFrequency={frequency}
                      onClick={() => setFrequency("weekly")}
                    >
                      Weekly
                    </FrequencyButton>
                  </div>
                  
                  <AnimatePresence mode="wait">
                    {animateSuccess ? (
                      <motion.div
                        key="success"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 text-green-500 border border-green-500/30"
                      >
                        <CheckCheck className="w-4 h-4" />
                        <span>Habit added!</span>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="submit"
                        type="submit"
                        className="group bg-primary/15 hover:bg-primary/25 px-4 py-2 rounded-lg text-primary border border-primary/30 flex items-center gap-2 transition-all duration-200 hover:scale-105 relative overflow-hidden"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isLoading || !input.trim()}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0"
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{ 
                            repeat: Infinity, 
                            duration: 1.5,
                            ease: "linear",
                          }}
                        />
                        {isLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Adding...</span>
                          </>
                        ) : isAIDialogOpen ? (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Generate</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Add Habit</span>
                          </>
                        )}
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="text-xs text-muted-foreground/70 mt-1">
                  Type <span className="text-primary font-mono">/</span> to use AI for suggestions • Press <span className="text-primary font-mono">ESC</span> to close
                </div>
              </form>
            </motion.div>
          ) : null}
        </AnimatePresence>
        
        {/* The button that goes in the sidebar - now separated and with always-on animations */}
        <div className="px-1">
          <motion.button
            onClick={() => setIsExpanded(true)}
            className="flex w-full items-center justify-center rounded-md px-3 py-2 text-primary font-medium transition-all duration-300 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border border-primary/30 relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Animated background that's always visible */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0"
              initial={{ x: "-100%" }}
              animate={{ x: ["0%", "100%"] }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "linear",
                repeatDelay: 0.5,
              }}
            />
            
            {/* Outer glow effect */}
            <motion.div
              className="absolute inset-0 blur-sm rounded-md bg-primary/10"
              animate={{ 
                opacity: [0.3, 0.6, 0.3] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Pulsing effect around the icon - always visible */}
            <div className="relative mr-2">
              <motion.div 
                className="absolute inset-0 rounded-full bg-primary/40"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 0.2
                }}
              />
              <Plus className="h-5 w-5 relative z-10" />
            </div>
            
            <span className="font-medium relative z-10">Create New Habit</span>
            
            {/* Floating particles around the button */}
            <motion.div
              className="absolute top-0 right-1 w-1.5 h-1.5 rounded-full bg-primary/40"
              animate={{ 
                y: [0, -6, 0],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />
            <motion.div
              className="absolute bottom-0 left-2 w-1 h-1 rounded-full bg-secondary/40"
              animate={{ 
                y: [0, 4, 0],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
          </motion.button>
        </div>
      </div>

      <AISuggestionsOverlay
        isOpen={isAIDialogOpen}
        onClose={() => {
          setIsAIDialogOpen(false);
          setInput("");
        }}
        onAddHabit={handleAddHabit}
        messages={messages}
        isLoading={isLoading}
        handleSubmit={handleSubmit}
        setInput={setInput}
        onQuestionChange={(q) => setLatestQuestion(q)}
      />
    </>
  );
}

interface FrequencyButtonProps {
  option: FrequencyOption;
  currentFrequency: FrequencyOption;
  onClick: () => void;
  children: React.ReactNode;
}

function FrequencyButton({
  option,
  currentFrequency,
  onClick,
  children,
}: Readonly<FrequencyButtonProps>) {
  const isSelected = option === currentFrequency;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-2 py-1 rounded-md text-sm transition-colors ${
        isSelected
          ? "bg-primary/20 text-primary font-medium backdrop-blur-sm"
          : "text-muted-foreground hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
} 