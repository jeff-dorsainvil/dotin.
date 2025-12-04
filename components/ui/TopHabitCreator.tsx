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

interface TopHabitCreatorProps {
  userId: string;
}

export function TopHabitCreator({ userId }: Readonly<TopHabitCreatorProps>) {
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
      
      // Open creator with . key (period) instead of +
      if (e.key === "." && !isExpanded) {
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
      <motion.div 
        ref={creatorRef}
        className="fixed top-0 left-0 right-0 z-40 h-14 bg-gradient-to-r from-background-main/90 via-background-secondary/80 to-background-main/90 backdrop-blur-xl border-b border-white/10 border-x border-white/5 flex items-center lg:ml-80 rounded-b-2xl shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.2 }}
        whileHover={{ 
          y: 2,
          boxShadow: "0 10px 25px -5px rgba(var(--primary-rgb), 0.2), 0 8px 10px -6px rgba(var(--primary-rgb), 0.1)"
        }}
        onClick={() => !isExpanded && setIsExpanded(true)}
      >
        {/* Accent particles */}
        <div className="absolute inset-0 overflow-hidden rounded-b-2xl pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-primary/40"
              style={{
                top: `${10 + Math.random() * 80}%`,
                left: `${5 + Math.random() * 90}%`,
              }}
              animate={{
                y: [0, -8, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
        
        {/* Moving gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/10 rounded-b-2xl opacity-0 transition-opacity duration-300"
          animate={{ 
            opacity: [0, 0.5, 0.9],
            x: ["0%", "100%", "0%"] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "linear" 
          }}
        />
        
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5 rounded-b-2xl overflow-hidden pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
          
        <div className="w-full max-w-4xl mx-auto px-4 flex items-center justify-between relative z-10">
          {/* Left side: Press . to add text */}
          <div className="flex items-center">
            <motion.div 
              className="flex items-center gap-3 px-4 py-2"
              initial={{ x: -5, opacity: 0 }}
              animate={{ x: 0, opacity: 1}}
              transition={{ 
                delay: 0.3, 
                duration: 0.5,
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ 
                scale: 1.03, 
              }}
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-3 rounded-full bg-primary/10"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
              
              {/* Text with enhanced key visualization */}
              <div>
                <motion.p 
                  className="text-sm font-medium text-text-primary flex items-center gap-2"
                  animate={{ opacity: [0.9, 1, 0.9] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  Press
                  <motion.span 
                    className="relative inline-flex items-center justify-center"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  >
                    <motion.span
                      className="absolute inset-0 rounded-md bg-primary/20"
                      animate={{ 
                        scale: [1, 1.15, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        repeatType: "mirror"
                      }}
                    />
                    <span className="text-primary font-mono font-bold bg-primary/10 px-3 py-1 rounded-md shadow-sm border border-primary/30 relative">.</span>
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="font-medium"
                  >
                    to add a new task
                  </motion.span>
                </motion.p>
                
                {/* Animated caret underneath */}
                <motion.div 
                  className="mt-1 h-0.5 bg-gradient-to-r from-primary/40 to-primary/10 rounded-full"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "100%", opacity: [0.3, 1, 0.3] }}
                  transition={{ 
                    width: { duration: 0.5, delay: 0.8 },
                    opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Right side: Create button */}
          <AnimatePresence>
            {!isExpanded && (
              <motion.button
                className="relative group overflow-hidden flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-primary/20 text-text-primary hover:text-primary transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "rgba(var(--primary-rgb), 0.4)",
                  backgroundColor: "rgba(var(--primary-rgb), 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 5 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {/* Pulsing animation */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 opacity-0 group-hover:opacity-80"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 1.5,
                    ease: "linear",
                    repeatDelay: 0.5
                  }}
                />
                
                {/* Button content */}
                <Plus className="w-4 h-4" />
                <span className="text-sm font-medium">New Habit</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ width: "60px", height: "40px", opacity: 0 }}
            animate={{ width: "420px", height: "auto", opacity: 1 }}
            exit={{ width: "60px", height: "40px", opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-background/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(var(--primary-rgb),0.15)] p-5 rounded-xl border border-white/20 lg:ml-40"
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
            
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
                <div className="relative mr-1">
                  <motion.div
                    className="absolute -inset-1.5 rounded-full bg-primary/10"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <Plus className="w-5 h-5 text-primary relative" />
                </div>
                <span className="bg-gradient-to-r from-text-primary to-text-secondary bg-clip-text text-transparent">
                  Create New Habit
                </span>
              </h3>
              
              <div className="flex items-center gap-4 mt-1">
                <div className="flex-shrink-0">
                  <AIStatusIndicator onClick={handleAIButtonClick} />
                </div>
                
                <div className="flex-grow relative">
                  <Label htmlFor="habit-name" className="sr-only">
                    {latestQuestionForInput ?? "Habit name"}
                  </Label>
                  <div className="relative">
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
                      className="w-full border border-white/10 bg-background-secondary/30 focus:border-primary/50 shadow-sm placeholder:text-muted-foreground/70 pr-8 transition-all duration-200"
                    />
                    {input.length > 0 && !isLoading && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 0.7, scale: 1 }}
                        whileHover={{ opacity: 1 }}
                        onClick={() => setInput("")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary p-1 rounded-full"
                      >
                        <X className="h-3.5 w-3.5" />
                      </motion.button>
                    )}
                  </div>
                  {/* Key instruction below input field */}
                  <motion.p 
                    className="text-xs text-muted-foreground/70 mt-1.5 flex items-center gap-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Type <span className="text-primary font-mono">/ </span> 
                    <span className="opacity-80">for AI suggestions</span> • 
                    Press <span className="text-primary font-mono">ESC</span> to close
                  </motion.p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-1 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10 bg-background-secondary/20 shadow-sm">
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
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30"
                    >
                      <CheckCheck className="w-4 h-4" />
                      <span>Habit added!</span>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit"
                      type="submit"
                      className="group bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-lg text-primary border border-primary/30 flex items-center gap-2 transition-all duration-300 hover:scale-105 relative overflow-hidden shadow-sm hover:shadow"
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
            </form>
          </motion.div>
        )}
      </AnimatePresence>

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
    <motion.button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-md text-sm transition-all duration-300 relative ${
        isSelected
          ? "text-primary font-medium z-10"
          : "text-muted-foreground hover:text-primary"
      }`}
      whileHover={{ scale: isSelected ? 1 : 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {isSelected && (
        <motion.div
          layoutId="activeFrequency"
          className="absolute inset-0 bg-primary/15 rounded-md border border-primary/30 backdrop-blur-sm"
          initial={false}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      {children}
    </motion.button>
  );
} 