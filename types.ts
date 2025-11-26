export enum EntityType {
  EMPTY = 'EMPTY',
  KROL = 'KROL',
  PILL = 'PILL',
}

export interface GridCell {
  id: number;
  type: EntityType;
  isVisible: boolean;
  spawnTime: number; // To track when to hide it
  key: number; // Used to trigger animations on re-render
}

export interface GameState {
  score: number;
  timeLeft: number;
  isPlaying: boolean;
  isGameOver: boolean;
  highScore: number;
}