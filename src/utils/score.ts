import { AthleteStats } from '../types/athlete';

export const calculateScore = (stats: AthleteStats): number => {
  const avg =
    (stats.speed +
      stats.stamina +
      stats.accuracy +
      stats.strength +
      stats.agility) /
    5;

  return Math.round(avg);
};