"use client";

import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/contexts/AuthContext";
import { CreateHabitSteps } from "@/components/habits/CreateHabitSteps";
import { HabitTips } from "@/components/habits/HabitTips";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CreateHabitPage() {
  const { user } = useAuth();

  if (!user) {
    return null; // Or a loading state
  }

  return (
    <Layout>
      <div className="container mx-auto pb-16">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            href="/habits" 
            className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to habits</span>
          </Link>
        </div>
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div>
            <h2 className="text-xl font-semibold">Create New Habit</h2>
            <p className="text-sm text-muted-foreground">Design your habit for success</p>
          </div>
        </div>
        
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <CreateHabitSteps userId={user.id} />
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