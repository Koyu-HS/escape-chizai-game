import { createContext, useContext } from "react";

export type RoomId = 'entrance' | 'sns' | 'video' | 'ai_lab' | 'library' | 'patent' | 'trademark' | 'courtroom';
export type ItemId = 'tablet' | 'citation_key' | 'ai_lens' | 'broadcast_license' | 'material_cert' | 'patent_blueprint' | 'trademark_stamp';
export type Rank = '初心者' | '見習い' | 'クリエイター' | '知財マスター' | '著作権守護者';
export type EndingType = 'true' | 'good' | 'normal' | 'bad' | 'flame';
export type GamePhase = 'title' | 'opening' | 'playing' | 'ending';

export interface GameState {
  playerName: string;
  currentRoom: RoomId;
  visitedRooms: RoomId[];
  inventory: ItemId[];
  clearedRooms: RoomId[];
  score: number;
  combo: number;
  flameGauge: number;
  hintsUsed: number;
  rank: Rank;
  gamePhase: GamePhase;
  endingType: EndingType | null;
  startTime: number;
  unlockedRooms: RoomId[];
}

export interface Notification {
  id: string;
  type: 'warning' | 'success' | 'info' | 'fire';
  title: string;
  message: string;
}

export interface GameContextType {
  state: GameState;
  notifications: Notification[];
  addNotification: (n: Omit<Notification, 'id'>) => void;
  setPlayerName: (name: string) => void;
  startNewGame: (name: string) => void;
  continueGame: () => void;
  navigateToRoom: (room: RoomId) => void;
  addItem: (item: ItemId) => void;
  addScore: (points: number) => void;
  incrementCombo: () => void;
  resetCombo: () => void;
  addFlame: (amount: number) => void;
  clearRoom: (room: RoomId) => void;
  unlockRooms: (rooms: RoomId[]) => void;
  useHint: () => void;
  triggerEnding: (type: EndingType) => void;
  resetGame: () => void;
  hasSave: () => boolean;
}

export function getRank(score: number): Rank {
  if (score >= 800) return '著作権守護者';
  if (score >= 600) return '知財マスター';
  if (score >= 400) return 'クリエイター';
  if (score >= 200) return '見習い';
  return '初心者';
}

const SAVE_KEY = 'chizai-save';

export function loadSave(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as GameState;
  } catch {
    return null;
  }
}

export function saveToDisk(state: GameState) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

export function clearSave() {
  localStorage.removeItem(SAVE_KEY);
}

export function createInitialState(playerName = ''): GameState {
  return {
    playerName,
    currentRoom: 'entrance',
    visitedRooms: [],
    inventory: [],
    clearedRooms: [],
    score: 0,
    combo: 0,
    flameGauge: 0,
    hintsUsed: 0,
    rank: '初心者',
    gamePhase: 'title',
    endingType: null,
    startTime: Date.now(),
    unlockedRooms: ['entrance'],
  };
}

export const GameContext = createContext<GameContextType | null>(null);

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
