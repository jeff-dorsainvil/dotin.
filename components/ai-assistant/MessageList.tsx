import { useRef } from "react";
import { Avatar } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Message as AIMessage } from "ai";

interface MessageListProps {
  messages: AIMessage[];
  userName: string;
  isLoading: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement>;
}

export function MessageList({ messages, userName, isLoading, messagesEndRef }: MessageListProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border bg-card p-4 space-y-4 overflow-y-auto max-h-[500px]">
      {messages.map((message, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div className={`flex items-start space-x-2 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
            <Avatar className={`${message.role === 'user' ? 'bg-primary' : 'bg-secondary'} h-8 w-8`}>
              <span className="text-xs">
                {message.role === 'user' ? userName.charAt(0) : 'AI'}
              </span>
            </Avatar>
            <div className={`rounded-lg p-3 ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
          </div>
        </motion.div>
      ))}
      
      {/* AI is typing indicator */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-start"
        >
          <div className="flex items-start space-x-2 max-w-[80%]">
            <Avatar className="bg-secondary h-8 w-8">
              <span className="text-xs">AI</span>
            </Avatar>
            <div className="rounded-lg p-3 bg-muted flex items-center space-x-2">
              <div className="flex space-x-1">
                <motion.div 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="w-2 h-2 bg-secondary rounded-full" 
                />
                <motion.div 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.4, delay: 0.2, repeat: Infinity }}
                  className="w-2 h-2 bg-secondary rounded-full" 
                />
                <motion.div 
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.4, delay: 0.4, repeat: Infinity }}
                  className="w-2 h-2 bg-secondary rounded-full" 
                />
              </div>
              <span className="text-xs text-muted-foreground">AI is thinking...</span>
            </div>
          </div>
        </motion.div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
} 