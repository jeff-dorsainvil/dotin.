"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Loader2 } from "lucide-react";
import GoogleAuthButton from "./GoogleAuthButton";

interface EmailAuthFormProps {
  onSubmit: (email: string) => Promise<void>;
  onGoogleSignIn: () => Promise<void>;
}

export default function EmailAuthForm({ onSubmit, onGoogleSignIn }: Readonly<EmailAuthFormProps>) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(email);
      alert("Check your email for the login link!");
    } catch (error) {
      alert("Error sending login email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <div className="relative group">
            <Input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="bg-background/30 border-white/10 text-text-primary placeholder:text-text-secondary/70 pr-10 h-12"
              autoFocus
              autoComplete="email"
            />
            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary/50" />
          </div>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-background-main h-12 text-base font-medium"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-3">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending magic link...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>Continue with Email</span>
            </div>
          )}
        </Button>
      </form>
      
      <div className="relative flex items-center">
        <div className="flex-grow border-t border-white/10"></div>
        <span className="flex-shrink mx-4 text-text-secondary text-sm">or</span>
        <div className="flex-grow border-t border-white/10"></div>
      </div>
      
      <GoogleAuthButton onSubmit={onGoogleSignIn} />
    </div>
  );
} 