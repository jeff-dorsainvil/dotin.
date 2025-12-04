"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Loader2 } from "lucide-react";
import { normalizeUsername } from "@/lib/utils";

interface UsernameFormProps {
  onSubmit: (username: string) => Promise<boolean>;
}

export default function UsernameForm({ onSubmit }: Readonly<UsernameFormProps>) {
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setUsernameError(null);

    const normalizedUsername = normalizeUsername(username);
    
    if (!/^\w{3,20}$/.test(normalizedUsername)) {
      setUsernameError("Username must be 3-20 characters with only letters, numbers, and underscores");
      setLoading(false);
      return;
    }

    const success = await onSubmit(normalizedUsername);
    if (!success) {
      setUsernameError("This username is already taken. Please choose another.");
    }
    
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm text-text-secondary">Choose a unique username that others will recognize you by.</p>
        <div className="relative group">
          <Input
            type="text"
            placeholder="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setUsernameError(null);
            }}
            disabled={loading}
            className="bg-background/30 border-white/10 text-text-primary placeholder:text-text-secondary/70 pr-10 h-12"
          />
          <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary/50" />
        </div>
        {usernameError && (
          <p className="text-red-500 text-sm">{usernameError}</p>
        )}
        <p className="text-xs text-text-secondary/70">
          3-20 characters, letters, numbers, and underscores only
        </p>
      </div>

      <Button
        className="w-full bg-primary hover:bg-primary/90 text-background-main h-12 text-base font-medium"
        type="submit"
        disabled={loading}
      >
        {loading ? (
          <div className="flex items-center gap-3">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Checking availability...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            <span>Continue</span>
          </div>
        )}
      </Button>
    </form>
  );
} 