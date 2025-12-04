import { Button } from "@/components/ui/button";
import { LayoutList, LayoutGrid, CalendarDays, Filter, ArrowUpDown } from "lucide-react";
import { ViewMode } from "@/app/habits/page";
import { SortOption, FilterOption } from "@/hooks/useHabitsPage";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

interface HabitsViewControlsProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  setSortBy: (sort: SortOption) => void;
  setFilterBy: (filter: FilterOption) => void;
}

export function HabitsViewControls({ 
  viewMode, 
  setViewMode,
  setSortBy,
  setFilterBy
}: HabitsViewControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex bg-muted rounded-md p-0.5 shadow-sm">
        <Button
          variant="ghost"
          size="sm"
          className={`px-2.5 ${viewMode === "list" ? "bg-background shadow-sm" : "bg-transparent"} rounded-md`}
          onClick={() => setViewMode("list")}
        >
          <LayoutList className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={`px-2.5 ${viewMode === "grid" ? "bg-background shadow-sm" : "bg-transparent"} rounded-md`}
          onClick={() => setViewMode("grid")}
        >
          <LayoutGrid className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={`px-2.5 ${viewMode === "calendar" ? "bg-background shadow-sm" : "bg-transparent"} rounded-md`}
          onClick={() => setViewMode("calendar")}
        >
          <CalendarDays className="h-4 w-4" />
        </Button>
      </div>
      <FilterDropdown setFilterBy={setFilterBy} />
      <SortDropdown setSortBy={setSortBy} />
    </div>
  );
}

function FilterDropdown({ setFilterBy }: { setFilterBy: (filter: FilterOption) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1">
          <Filter className="h-3.5 w-3.5" />
          <span>Filter</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Filter Habits</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => setFilterBy("all")}>
            All Habits
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setFilterBy("active")}>
            Active Habits
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setFilterBy("inactive")}>
            Inactive Habits
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setFilterBy("completed")}>
            Completed Today
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setFilterBy("incomplete")}>
            Incomplete Today
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SortDropdown({ setSortBy }: { setSortBy: (sort: SortOption) => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1">
          <ArrowUpDown className="h-3.5 w-3.5" />
          <span>Sort</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Sort Habits By</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => setSortBy("name")}>
            Name
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortBy("createdAt")}>
            Date Created
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortBy("streak")}>
            Streak Length
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortBy("lastCompleted")}>
            Last Completed
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
} 