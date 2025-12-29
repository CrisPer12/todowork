export const PROGRESS_COLORS = {
  low: '#EF4444',      // red-500 for low progress (0-40%)
  medium: '#F97316',   // orange-500 for medium progress (40-70%)
  high: '#22C55E',     // green-500 for high progress (70-100%)
} as const;

export const getProgressColor = (progress: number, maxProgress: number): string => {
  const percentage = (progress / maxProgress) * 100;
  
  if (percentage < 40) return PROGRESS_COLORS.low;
  if (percentage < 70) return PROGRESS_COLORS.medium;
  return PROGRESS_COLORS.high;
};
