import { motion } from "framer-motion";

interface AssistantHeaderProps {
  userName: string;
}

export function AssistantHeader({ userName }: AssistantHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center space-y-3"
    >
      <h1 className="text-4xl font-bold tracking-tight">
        Hi <span className="text-primary">{userName}</span>
      </h1>
      <h2 className="text-2xl font-semibold text-muted-foreground">
        What would you like to know?
      </h2>
      <p className="text-muted-foreground text-sm">
        Use one of the most common prompts below or ask your own question
      </p>
    </motion.div>
  );
} 