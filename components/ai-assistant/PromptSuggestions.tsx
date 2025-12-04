import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

interface PromptSuggestion {
  title: string;
  description: string;
}

interface PromptSuggestionsProps {
  suggestions: PromptSuggestion[];
  onSelectPrompt: (promptText: string) => void;
}

export function PromptSuggestions({ suggestions, onSelectPrompt }: PromptSuggestionsProps) {
  // Define common prompt texts based on the titles for simplicity
  const getPromptText = (title: string): string => {
    switch(title) {
      case "Create a habit plan":
        return "Help me create a habit plan for improving my health and wellness.";
      case "Analyze my progress":
        return "Can you analyze my habit tracking data and give me feedback on my progress?";
      case "Habit recommendations":
        return "Based on my goals, what new habits would you recommend I start tracking?";
      case "Overcome challenges":
        return "I'm struggling to stay consistent with my habits. What strategies can help me overcome this?";
      default:
        return title;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {suggestions.map((suggestion, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 + (index * 0.1) }}
        >
          <Card 
            className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => onSelectPrompt(getPromptText(suggestion.title))}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-1">
                <h3 className="font-medium">{suggestion.title}</h3>
                <p className="text-sm text-muted-foreground">{suggestion.description}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
} 