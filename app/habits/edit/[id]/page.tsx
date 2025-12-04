"use client";

import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { EditHabitSteps } from "@/components/habits/EditHabitSteps";
import { HabitTips } from "@/components/habits/HabitTips";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";

export default function EditHabitPage() {
  const { user } = useAuth();
  const params = useParams();
  const searchParams = useSearchParams();
  const habitId = params.id as string;
  const source = searchParams.get('source') ?? 'habits';
  
  // Determine back link and text based on source
  const backLink = source === 'dashboard' ? '/dashboard' : '/habits';
  const backText = source === 'dashboard' ? 'Back to dashboard' : 'Back to habits';

  if (!user) {
    return null; // Or a loading state
  }

  return (
    <Layout>
      <div className="container mx-auto pb-16">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            href={backLink}
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{backText}</span>
          </Link>
        </div>
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div>
            <h2 className="text-xl font-semibold">Edit Habit</h2>
            <p className="text-sm text-muted-foreground">Modify your habit details</p>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <EditHabitSteps userId={user.id} habitId={habitId} source={source} />
          </div>
          
          {/* Tips Section */}
          <div>
            <HabitTips />
          </div>
        </div>
      </div>
    </Layout>
  );
} 