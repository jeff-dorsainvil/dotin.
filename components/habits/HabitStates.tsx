import { Button } from "@/components/ui/button";
import Link from "next/link";

export function LoadingState() {
  return (
    <div className="py-10 text-center">
      <p className="text-muted-foreground">Loading your habits...</p>
    </div>
  );
}

export function ErrorState({ error }: Readonly<{ error: string }>) {
  return (
    <div className="py-10 text-center">
      <p className="text-red-500">Error: {error}</p>
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="py-10 text-center">
      <p className="text-muted-foreground mb-2">You haven't created any habits yet</p>
      <Link href="/habits/create">
        <Button size="sm">
          Create Habit
        </Button>
      </Link>
    </div>
  );
} 