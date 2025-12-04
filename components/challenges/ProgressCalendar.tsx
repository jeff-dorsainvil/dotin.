import { useRef } from 'react';
import { format, isSameDay, isBefore, isAfter, eachDayOfInterval, addDays } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { CheckSquare } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type ProgressCalendarProps = {
  selectedDate: Date;
  daysWithEntries: string[];
  onDateClick: (date: Date) => void;
  challenge?: any;
};

export default function ProgressCalendar({ 
  selectedDate, 
  daysWithEntries, 
  onDateClick,
  challenge
}: ProgressCalendarProps) {
  const calendarRef = useRef<HTMLDivElement>(null);

  const isBeforeStartDate = (date: Date): boolean => {
    if (!challenge?.start_date) return false;
    
    const challengeStartDate = new Date(challenge.start_date);
    challengeStartDate.setHours(0, 0, 0, 0);
    
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    
    return isBefore(compareDate, challengeStartDate);
  };

  const isAfterEndDate = (date: Date): boolean => {
    if (!challenge?.end_date) return false;
    
    const challengeEndDate = new Date(challenge.end_date);
    challengeEndDate.setHours(0, 0, 0, 0);
    
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    
    return isAfter(compareDate, challengeEndDate);
  };

  const isFutureDate = (date: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    
    return isAfter(compareDate, today);
  };

  const isDateInvalid = (date: Date): boolean => {
    return isBeforeStartDate(date) || 
           isAfterEndDate(date) ||
           isFutureDate(date);
  };

  // Generate dates array based on challenge start and end dates
  const getDatesArray = () => {
    if (!challenge?.start_date) {
      // Fallback to show last 30 days if no start date
      return Array.from({ length: 30 }, (_, i) => addDays(new Date(), i - 29));
    }
    
    const startDate = new Date(challenge.start_date);
    startDate.setHours(0, 0, 0, 0);
    
    let endDate: Date;
    if (challenge?.end_date) {
      endDate = new Date(challenge.end_date);
    } else {
      // If no end date, use current date or 30 days from start as fallback
      const today = new Date();
      const thirtyDaysFromStart = addDays(startDate, 30);
      endDate = isAfter(today, thirtyDaysFromStart) ? today : thirtyDaysFromStart;
    }
    endDate.setHours(0, 0, 0, 0);
    
    // Generate array of dates between start and end
    return eachDayOfInterval({ start: startDate, end: endDate });
  };

  const datesArray = getDatesArray();

  return (
    <Card className="overflow-hidden border border-border/50 bg-card/30">
      <CardContent className="p-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/30">
          <h3 className="font-medium text-foreground">Your Progress Calendar</h3>
          <div 
            className="text-xs flex items-center bg-primary/5 px-3 py-1.5 rounded-full border border-primary/20 cursor-pointer hover:bg-primary/10 transition-colors" 
            onClick={() => {
              const today = new Date();
              if (!isDateInvalid(today)) {
                onDateClick(today);
              }
            }}
          >
            <motion.div
              className="flex items-center text-foreground/90 font-medium"
              initial={{ y: 0 }}
              animate={{ 
                y: [0, -3, 0],
              }}
              transition={{ 
                repeat: Infinity, 
                repeatType: "loop", 
                duration: 1.5,
                repeatDelay: 2,
                ease: "easeInOut" 
              }}
            >
              <CheckSquare className="h-4 w-4 mr-2 text-primary" />
              Mark today's progress
            </motion.div>
          </div>
        </div>
        <div 
          ref={calendarRef}
          className="overflow-x-auto py-3 px-2 scrollbar-hide"
        >
          <div className="flex gap-2 min-w-max px-2">
            {datesArray.map((date, i) => {
              const isSelected = isSameDay(date, selectedDate);
              const isToday = isSameDay(date, new Date());
              const dateString = format(date, 'yyyy-MM-dd');
              const hasEntry = daysWithEntries.includes(dateString);
              const dayName = format(date, 'EEE');
              const dayNumber = format(date, 'd');
              const isDisabled = isDateInvalid(date);
              
              return (
                <TooltipProvider key={i}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        data-selected={isSelected}
                        onClick={() => !isDisabled && onDateClick(date)}
                        className={`
                          flex flex-col items-center justify-center min-w-[48px] py-2
                          transition-all duration-300
                          ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                          ${isSelected ? 'text-primary' : isToday ? 'text-foreground' : 'text-muted-foreground'}
                        `}
                      >
                        <span className="text-xs mb-1">{dayName}</span>
                        <span className={`
                          w-8 h-8 rounded-full flex items-center justify-center text-sm
                          transition-all duration-300 relative
                          ${isSelected 
                            ? 'bg-primary/10 border border-primary/30 shadow-sm shadow-primary/10' 
                            : isToday 
                              ? 'bg-muted/50 border border-border/50'
                              : isDisabled 
                                ? 'bg-muted/10 border border-transparent'
                                : 'hover:bg-muted/30 border border-transparent'}
                        `}>
                          {dayNumber}
                          {hasEntry && (
                            <span className="absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"></span>
                          )}
                        </span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        {format(date, 'MMMM d, yyyy')}
                        {hasEntry 
                          ? ' - Entry posted' 
                          : isBeforeStartDate(date) 
                            ? ' - Before challenge start date' 
                          : isAfterEndDate(date)
                            ? ' - After challenge end date'
                            : isFutureDate(date)
                              ? ' - Future date'
                              : ''}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 