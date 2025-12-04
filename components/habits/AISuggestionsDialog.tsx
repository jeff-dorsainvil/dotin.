import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AIResponse } from "@/lib/ai/types";
import { generateHabitSuggestions } from "@/lib/ai/habitAI";
import { Sparkles, Loader2, Plus } from "lucide-react";
import { AIFeatureHighlight } from "./AIFeatureHighlight";

interface AISuggestionsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAddHabit: (name: string, frequency: "daily" | "weekly") => void;
}

export function AISuggestionsDialog({
  isOpen,
  onClose,
  onAddHabit,
}: AISuggestionsDialogProps) {
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<AIResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!goal.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await generateHabitSuggestions(goal);
      setSuggestions(result);
    } catch (err) {
      setError("Failed to generate suggestions. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            AI Habit Suggestions
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm text-text-secondary">
              What's your goal for the next 2 months?
            </label>
            <Textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., I want to improve my physical fitness and mental clarity"
              className="h-24"
              disabled={loading}
            />
          </div>

          {error && <div className="text-sm text-red-500">{error}</div>}

          <AIFeatureHighlight
            featureId="ai-suggestions-button"
            title="AI-Powered Suggestions"
            description="Our AI will analyze your goals and generate personalized habit recommendations tailored to you."
            delay={1000}
          >
            <Button
              type="submit"
              className="w-full"
              disabled={!goal.trim() || loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating suggestions...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Suggestions</span>
                </div>
              )}
            </Button>
          </AIFeatureHighlight>
        </form>

        {suggestions && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-medium text-text-primary">
              Suggested Habits
            </h3>
            <p className="text-sm text-text-secondary">{suggestions.reasoning}</p>
            
            <div className="space-y-3">
              {suggestions.habits.map((habit, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-background-light/50 rounded-xl border border-white/5"
                >
                  <div>
                    <h4 className="font-medium text-text-primary">{habit.name}</h4>
                    <p className="text-sm text-text-secondary">
                      {habit.frequency === "daily" ? "Daily" : "Weekly"}
                    </p>
                    {habit.description && (
                      <p className="text-xs text-text-secondary mt-1">{habit.description}</p>
                    )}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => onAddHabit(habit.name, habit.frequency)}
                    className="flex items-center gap-1"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
