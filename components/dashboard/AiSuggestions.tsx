"use client";

import { Sparkles, LightbulbIcon, ArrowRight, Loader2 } from "lucide-react";
import { useAiSuggestions } from "@/hooks/useAiSuggestions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { useAIHelp } from "@/hooks/useAIHelp";
import { Suggestion } from "@/types/suggestions";

interface AiSuggestionsProps {
  userId: string;
}

export function AiSuggestions({ userId }: Readonly<AiSuggestionsProps>) {
  const { suggestions, isLoading, error } = useAiSuggestions(userId);
  const { handleAIButtonClick } = useAIHelp();
  
  // Render appropriate content based on state
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState error={error} />;
    if (suggestions.length === 0) return <EmptyState />;
    
    return (
      <div className="space-y-3">
        {suggestions.map(suggestion => (
          <SuggestionCard
            key={suggestion.id}
            suggestion={suggestion}
          />
        ))}
        
        <Button
          variant="ghost"
          size="sm"
          className="w-full flex items-center justify-center gap-2 text-primary font-medium"
          onClick={handleAIButtonClick}
        >
          <Sparkles className="h-4 w-4" />
          <span>Ask AI assistant for more</span>
        </Button>
      </div>
    );
  };
  
  return (
    <div className="rounded-lg border border-border/40 bg-background shadow-sm overflow-hidden">
      <div className="p-3 border-b border-border/10 flex items-center justify-between relative">
        {/* Background accent */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-600/10"></div>
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-xl -z-10"></div>
        </div>
        
        <div className="flex items-center gap-2 relative z-10">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-1.5 rounded-md text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-600 inline-block text-transparent bg-clip-text">AI Suggestions</h3>
        </div>
      </div>
      
      <div className="p-4">
        {renderContent()}
      </div>
    </div>
  );
}

interface SuggestionCardProps {
  suggestion: Suggestion;
}

function SuggestionCard({ suggestion }: Readonly<SuggestionCardProps>) {
  const getTypeColors = (type: 'habit' | 'challenge' | 'insight') => {
    switch (type) {
      case 'habit':
        return "text-emerald-500 bg-emerald-500/10";
      case 'challenge':
        return "text-purple-500 bg-purple-500/10";
      case 'insight':
        return "text-blue-500 bg-blue-500/10";
      default:
        return "text-primary bg-primary/10";
    }
  };
  
  return (
    <Card className="border-border/40 bg-background hover:bg-muted/10 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`p-1.5 rounded-md ${getTypeColors(suggestion.type)}`}>
            <LightbulbIcon className="h-4 w-4" />
          </div>
          
          <div className="flex-1">
            <h4 className="font-medium text-sm">{suggestion.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">
              {suggestion.description}
            </p>
            
            {suggestion.actionUrl && suggestion.actionLabel && (
              <Link 
                href={suggestion.actionUrl}
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
              >
                {suggestion.actionLabel}
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function LoadingState() {
  return (
    <div className="flex justify-center items-center py-8">
      <Loader2 className="h-5 w-5 text-muted-foreground animate-spin" />
    </div>
  );
}

function ErrorState({ error }: Readonly<{ error: string }>) {
  return (
    <div className="py-8 text-center">
      <p className="text-destructive text-sm">{error}</p>
      <Button 
        variant="outline" 
        size="sm"
        className="mt-2"
        onClick={() => window.location.reload()}
      >
        Retry
      </Button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-8 text-center">
      <p className="text-muted-foreground text-sm">No suggestions available</p>
    </div>
  );
}
