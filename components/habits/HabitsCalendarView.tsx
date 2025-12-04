export function HabitsCalendarView() {
  return (
    <div className="mb-6">
      <div className="bg-muted/30 p-4 rounded-lg">
        <div className="mb-6 text-center">
          <h3 className="text-lg font-medium">Habit Calendar</h3>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="text-xs text-center font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        
        <div className="text-center text-muted-foreground py-10">
          <p>Calendar view coming soon!</p>
          <p className="text-xs mt-2">This view will show your habits in a calendar format</p>
        </div>
      </div>
    </div>
  );
} 