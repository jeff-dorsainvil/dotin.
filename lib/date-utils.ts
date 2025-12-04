import { subDays } from "date-fns";

/**
 * Get the last 30 days
 * @returns An array of Date objects representing the last 30 days
 */
export function getDaysInLastThirty(): Date[] {
  const days: Date[] = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    days.push(subDays(today, i));
  }

  return days;
}
