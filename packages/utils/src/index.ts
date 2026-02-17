// Shared utility functions
// Add helpers here that are used across apps/web and apps/api

export const formatXlm = (amount: number): string => {
  return `${amount.toFixed(4)} XLM`;
};

export const truncateStellarAddress = (address: string, chars = 6): string => {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

export const calculateStreakBonus = (streak: number, baseReward: number): number => {
  if (streak >= 30) return baseReward * 3;
  if (streak >= 14) return baseReward * 2;
  if (streak >= 7) return baseReward * 1.5;
  return baseReward;
};
