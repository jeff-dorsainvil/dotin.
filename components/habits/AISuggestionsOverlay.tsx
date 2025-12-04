import { useChat } from "ai/react";
import { Button } from "@/components/ui/button";
import { AIResponse } from "@/lib/ai/types";
import { Bot, Stars, Plus, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { Message } from "ai";

interface AISuggestionsOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onAddHabit: (name: string, frequency: "daily" | "weekly") => void;
  messages: Message[];
  isLoading: boolean;
  handleSubmit: (e: React.FormEvent) => void;
  setInput: (value: string) => void;
  onQuestionChange?: (question: string) => void;
}

export function AISuggestionsOverlay({
  isOpen,
  onClose,
  onAddHabit,
  messages,
  isLoading,
  handleSubmit,
  setInput,
  onQuestionChange,
}: AISuggestionsOverlayProps) {
  const { setInput: chatSetInput } = useChat();

  const renderSuggestions = (suggestions: AIResponse) => (
    <div className="space-y-4">
      <p className="text-sm text-text-primary">{suggestions.reasoning}</p>
      {suggestions.habits.map((habit, i) => (
        <motion.div
          key={i}
          className="group relative bg-background-light/50 p-4 rounded-xl border border-white/10"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-text-primary">{habit.name}</h3>
              <p className="text-sm text-text-secondary">{habit.frequency}</p>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onAddHabit(habit.name, habit.frequency)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderMessage = (message: any) => {
    if (message.role === "assistant") {
      try {
        // First try to parse as JSON suggestions
        const jsonMatch = message.content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const suggestions = JSON.parse(jsonMatch[0]) as AIResponse;
          return renderSuggestions(suggestions);
        }

        // Otherwise, try to parse interactive elements
        const content = message.content;

        // Handle multiple choice questions
        if (content.includes("[CHOICE]")) {
          const question = content.split("[CHOICE]")[0];
          const options = content
            .split("[CHOICE]")[1]
            .split(",")
            .map((o: string) => o.trim());
          return (
            <div className="space-y-3">
              <p className="text-sm text-text-primary">{question}</p>
              <div className="flex flex-wrap gap-2">
                {options.map((option: string, i: number) => (
                  <Button
                    key={i}
                    size="sm"
                    variant="ghost"
                    className="bg-primary/10 hover:bg-primary/20"
                    onClick={() => handleOptionSelect(option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          );
        }

        // Handle scale questions
        if (content.includes("[SCALE]")) {
          const [question, range] = content.split("[SCALE]");
          const [min, max] = range.split("-").map(Number);
          return (
            <div className="space-y-3">
              <p className="text-sm text-text-primary">{question}</p>
              <div className="flex items-center gap-4">
                <span className="text-sm text-text-secondary">{min}</span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  className="flex-1"
                  onChange={(e) => handleScaleSelect(Number(e.target.value))}
                />
                <span className="text-sm text-text-secondary">{max}</span>
              </div>
            </div>
          );
        }

        // Handle quick replies
        if (content.includes("[QUICK]")) {
          const [question, options] = content.split("[QUICK]");
          const quickReplies = options.split("|");
          return (
            <div className="space-y-3">
              <p className="text-sm text-text-primary">{question}</p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply: string, i: number) => (
                  <Button
                    key={i}
                    size="sm"
                    variant="outline"
                    className="bg-background-light/50 hover:bg-primary/10"
                    onClick={() => handleQuickReply(reply)}
                  >
                    {reply}
                  </Button>
                ))}
              </div>
            </div>
          );
        }
      } catch (e) {
        // Fallback to regular text
        return <p className="text-sm text-text-primary">{message.content}</p>;
      }
    }
    return <p className="text-sm text-text-primary">{message.content}</p>;
  };

  const getCleanQuestion = (content: string) => {
    if (content.includes("[CHOICE]")) {
      return content.split("[CHOICE]")[0].trim();
    }
    if (content.includes("[SCALE]")) {
      return content.split("[SCALE]")[0].trim();
    }
    if (content.includes("[QUICK]")) {
      return content.split("[QUICK]")[0].trim();
    }
    return content;
  };

  const handleOptionSelect = (option: string) => {
    setInput(option);
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    handleSubmit(fakeEvent);
  };

  const handleScaleSelect = (value: number) => {
    setInput(value.toString());
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    handleSubmit(fakeEvent);
  };

  const handleQuickReply = (reply: string) => {
    setInput(reply);
    const fakeEvent = { preventDefault: () => {} } as React.FormEvent;
    handleSubmit(fakeEvent);
  };

  useEffect(() => {
    const latestAssistantMessage = messages
      .filter((m) => m.role === "assistant")
      .reverse()[0];

    if (latestAssistantMessage) {
      const cleanQuestion = getCleanQuestion(latestAssistantMessage.content);
      if (cleanQuestion.includes("?")) {
        onQuestionChange?.(cleanQuestion);
      }
    }
  }, [messages, onQuestionChange]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed inset-x-0 bottom-24 z-50 mx-auto px-4 left-72 right-0"
        >
          <div className="relative w-[56rem] max-w-4xl mx-auto h-[70vh] bg-background-main rounded-2xl shadow-2xl overflow-hidden">
            {isLoading && (
              <div className="absolute inset-0 bg-background-main/50 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="flex items-center gap-3 bg-background-light/50 p-4 rounded-xl border border-primary/20">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  <p className="text-text-secondary">Thinking...</p>
                </div>
              </div>
            )}
            {/* Content Container */}
            <div className="relative h-full flex flex-col">
              {/* Header */}
              <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-background-light/50 to-transparent p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-xl blur-lg animate-pulse" />
                      <div className="relative bg-background-light p-3 rounded-xl border border-white/10">
                        <Bot className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-text-primary">
                          AI Assistant
                        </h2>
                        <Stars className="w-4 h-4 text-secondary animate-pulse" />
                      </div>
                      <p className="text-sm text-text-secondary">
                        Press "/" with your goal to get suggestions
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto pt-24 pb-20 px-6">
                <div className="max-w-2xl mx-auto space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-start gap-3 ${
                        message.role === "user" ? "flex-row-reverse" : ""
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Bot className="w-5 h-5 text-primary" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                          <Stars className="w-5 h-5 text-secondary" />
                        </div>
                      )}
                      <div
                        className={`rounded-xl p-4 ${
                          message.role === "user"
                            ? "bg-secondary/10 ml-12"
                            : "bg-background-light/50 mr-12"
                        }`}
                      >
                        {renderMessage(message)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
