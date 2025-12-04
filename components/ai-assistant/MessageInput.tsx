import { Button } from "@/components/ui/button";
import { Loader2, SendIcon, RefreshCw, FileImage } from "lucide-react";

interface MessageInputProps {
  input: string;
  charCount: number;
  isLoading: boolean;
  inputRef: React.RefObject<HTMLTextAreaElement>;
  onInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onClearInput: () => void;
}

export function MessageInput({
  input,
  charCount,
  isLoading,
  inputRef,
  onInputChange,
  onFormSubmit,
  onClearInput
}: MessageInputProps) {
  return (
    <form onSubmit={onFormSubmit} className="relative">
      <div className="relative rounded-xl border bg-background">
        <textarea
          ref={inputRef}
          value={input}
          onChange={onInputChange}
          placeholder="Ask whatever you want..."
          className="min-h-[80px] w-full resize-none border-0 bg-transparent p-3 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-sm"
          rows={2}
        />
        <div className="absolute right-2 bottom-2 flex space-x-2">
          <Button 
            type="button" 
            size="icon" 
            variant="ghost"
            onClick={onClearInput}
            disabled={input.trim().length === 0}
            aria-label="Clear input"
          >
            <RefreshCw className="h-4 w-4" />
            <span className="sr-only">Clear</span>
          </Button>
          <Button 
            type="button" 
            size="icon" 
            variant="ghost"
            aria-label="Add attachment"
          >
            <FileImage className="h-4 w-4" />
            <span className="sr-only">Add attachment</span>
          </Button>
          <Button 
            type="submit" 
            disabled={isLoading || input.trim().length === 0}
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <SendIcon className="h-4 w-4" />
            )}
            <span className="sr-only">Send</span>
          </Button>
        </div>
      </div>
      <div className="mt-2 text-xs text-muted-foreground flex justify-between">
        <div>{charCount}/1000</div>
        <div>AI Web</div>
      </div>
    </form>
  );
} 