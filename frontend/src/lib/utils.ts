import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { formatDistanceToNow, parseISO } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function formatTimeAgo(dateStr: string): string {
  const date = parseISO(dateStr);
  const diffInMs = Date.now() - date.getTime();
  const diffInMin = Math.floor(diffInMs / (1000 * 60));

  if (diffInMin < 1) return "just now";
  if (diffInMin < 60) return `${diffInMin} min ago`;

  return formatDistanceToNow(date, { addSuffix: true }); // e.g. "about 2 hours ago"
}