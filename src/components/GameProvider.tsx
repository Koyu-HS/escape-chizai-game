import { useState, useEffect, useCallback, useRef } from "react";
import {
  GameContext,
  GameState,
  Notification,
  RoomId,
  ItemId,
  EndingType,
  createInitialState,
  loadSave,
  saveToDisk,
  clearSave,
  getRank,
} from "@/store/gameStore";
import { ROOMS } from "@/data/rooms";
import { useLocation } from "wouter";

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(() => {
    const saved = loadSave();
    return saved ?? createInitialState();
  });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [, setLocation] = useLocation();
  const notifTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  // Save to localStorage on every state change
  useEffect(() => {
    if (state.gamePhase !== 'title') {
      saveToDisk(state);
    }
  }, [state]);

  // Watch flame gauge for instant game over
  useEffect(() => {
    if (state.flameGauge >= 100 && state.gamePhase === 'playing' && state.endingType === null) {
      setState(prev => ({ ...prev, endingType: 'flame', gamePhase: 'ending' }));
      setLocation('/ending');
    }
  }, [state.flameGauge, state.gamePhase, state.endingType, setLocation]);

  // Watch for ending trigger
  useEffect(() => {
    if (state.gamePhase === 'ending' && state.endingType !== null) {
      setLocation('/ending');
    }
  }, [state.gamePhase, state.endingType, setLocation]);

  const addNotification = useCallback((n: Omit<Notification, 'id'>) => {
    const id = `notif-${Date.now()}-${Math.random()}`;
    setNotifications(prev => [...prev.slice(-4), { ...n, id }]);
    const timer = setTimeout(() => {
      setNotifications(prev => prev.filter(x => x.id !== id));
      notifTimers.current.delete(id);
    }, 4000);
    notifTimers.current.set(id, timer);
  }, []);

  const setPlayerName = useCallback((name: string) => {
    setState(prev => ({ ...prev, playerName: name }));
  }, []);

  const startNewGame = useCallback((name: string) => {
    clearSave();
    const fresh = createInitialState(name);
    fresh.gamePhase = 'opening';
    setState(fresh);
  }, []);

  const continueGame = useCallback(() => {
    const saved = loadSave();
    if (saved) {
      setState({ ...saved, gamePhase: 'playing' });
    }
  }, []);

  const navigateToRoom = useCallback((room: RoomId) => {
    setState(prev => {
      if (!prev.unlockedRooms.includes(room)) return prev;
      return {
        ...prev,
        currentRoom: room,
        gamePhase: 'playing',
        visitedRooms: prev.visitedRooms.includes(room) ? prev.visitedRooms : [...prev.visitedRooms, room],
      };
    });
    setLocation(`/game/${room}`);
  }, [setLocation]);

  const addItem = useCallback((item: ItemId) => {
    setState(prev => {
      if (prev.inventory.includes(item)) return prev;
      return { ...prev, inventory: [...prev.inventory, item] };
    });
  }, []);

  const addScore = useCallback((points: number) => {
    setState(prev => {
      const newScore = Math.max(0, prev.score + points);
      return { ...prev, score: newScore, rank: getRank(newScore) };
    });
  }, []);

  const incrementCombo = useCallback(() => {
    setState(prev => ({ ...prev, combo: prev.combo + 1 }));
  }, []);

  const resetCombo = useCallback(() => {
    setState(prev => ({ ...prev, combo: 0 }));
  }, []);

  const addFlame = useCallback((amount: number) => {
    setState(prev => ({ ...prev, flameGauge: Math.min(100, prev.flameGauge + amount) }));
  }, []);

  const clearRoom = useCallback((room: RoomId) => {
    setState(prev => {
      const clearedRooms = prev.clearedRooms.includes(room)
        ? prev.clearedRooms
        : [...prev.clearedRooms, room];
      return { ...prev, clearedRooms };
    });
  }, []);

  const unlockRooms = useCallback((rooms: RoomId[]) => {
    setState(prev => {
      const newUnlocked = [...prev.unlockedRooms];
      rooms.forEach(r => { if (!newUnlocked.includes(r)) newUnlocked.push(r); });
      return { ...prev, unlockedRooms: newUnlocked };
    });
  }, []);

  const useHint = useCallback(() => {
    setState(prev => ({
      ...prev,
      score: Math.max(0, prev.score - 50),
      hintsUsed: prev.hintsUsed + 1,
    }));
  }, []);

  const triggerEnding = useCallback((type: EndingType) => {
    setState(prev => ({ ...prev, endingType: type, gamePhase: 'ending' }));
  }, []);

  const resetGame = useCallback(() => {
    clearSave();
    setState(createInitialState());
  }, []);

  const hasSave = useCallback(() => {
    return loadSave() !== null;
  }, []);

  return (
    <GameContext.Provider
      value={{
        state,
        notifications,
        addNotification,
        setPlayerName,
        startNewGame,
        continueGame,
        navigateToRoom,
        addItem,
        addScore,
        incrementCombo,
        resetCombo,
        addFlame,
        clearRoom,
        unlockRooms,
        useHint,
        triggerEnding,
        resetGame,
        hasSave,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}
