export type Sport = 'Football' | 'Basketball' | 'Cricket';

export interface AthleteStats {
  speed: number;
  stamina: number;
  accuracy: number;
  strength: number;
  agility: number;
}

export interface Athlete {
  id: string;
  name: string;
  sport: Sport;
  position: string;
  age: number;
  stats: AthleteStats;
  score: number;
}