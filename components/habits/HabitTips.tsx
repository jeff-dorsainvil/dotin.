import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Brain, Target, Sparkles, Timer, Calendar, BookOpen, AlarmClock } from "lucide-react";

interface Tip {
  icon: React.ReactNode;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
}

const tips: Tip[] = [
  {
    icon: <Timer className="h-4 w-4" />,
    title: "Start Small",
    description: "Choose habits that take less than 2 minutes to complete.",
    bgColor: "bg-primary/10",
    textColor: "text-primary"
  },
  {
    icon: <Target className="h-4 w-4" />,
    title: "Be Specific",
    description: "Instead of 'read more', try 'read 10 pages every morning'.",
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-500"
  },
  {
    icon: <AlarmClock className="h-4 w-4" />,
    title: "Stack Habits",
    description: "Pair your new habit with an existing one for consistency.",
    bgColor: "bg-purple-500/10",
    textColor: "text-purple-500"
  },
  {
    icon: <Calendar className="h-4 w-4" />,
    title: "Track Progress",
    description: "Log your progress daily to build momentum.",
    bgColor: "bg-orange-500/10",
    textColor: "text-orange-500"
  }
];

export function HabitTips() {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-1.5 px-1">
        <Brain className="h-4 w-4 text-primary" />
        <span>Building Better Habits</span>
      </h3>
      
      {tips.map((tip, index) => (
        <Card key={index} className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-xs">{tip.title}</p>
                <p className="text-sm mt-1">{tip.description}</p>
              </div>
              <div className={`p-2 rounded-md ${tip.bgColor} ${tip.textColor}`}>
                {tip.icon}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      
      <Card className="border-border/40 shadow-sm bg-background hover:bg-muted/20 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">Quick Tip</span>
          </div>
          <p className="text-sm text-muted-foreground">
            The most successful habits are those that feel good and provide immediate satisfaction while building toward long-term rewards.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}