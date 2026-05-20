import { Flame, Zap, Star, ChevronRight } from "lucide-react";
import { useGame, getRank } from "@/store/gameStore";
import { motion } from "framer-motion";

const RANK_COLORS: Record<string, string> = {
  '初心者': 'text-gray-400 border-gray-600',
  '見習い': 'text-green-400 border-green-600',
  'クリエイター': 'text-blue-400 border-blue-600',
  '知財マスター': 'text-purple-400 border-purple-600',
  '著作権守護者': 'text-yellow-400 border-yellow-500',
};

export function GameHUD() {
  const { state } = useGame();
  const rank = getRank(state.score);
  const flamePercent = state.flameGauge;
  const flameColor =
    flamePercent >= 80 ? 'bg-red-500' :
    flamePercent >= 50 ? 'bg-orange-500' :
    'bg-blue-500';

  return (
    <div
      className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-blue-900/50"
      data-testid="game-hud"
    >
      <div className="max-w-4xl mx-auto px-3 py-2 flex items-center gap-3">
        {/* Score */}
        <div className="flex items-center gap-1.5" data-testid="hud-score">
          <Star className="w-4 h-4 text-yellow-400" />
          <span className="font-mono text-yellow-400 font-bold text-sm">{state.score.toLocaleString()}</span>
        </div>

        {/* Rank */}
        <span
          className={`text-xs border rounded px-1.5 py-0.5 font-mono ${RANK_COLORS[rank]}`}
          data-testid="hud-rank"
        >
          {rank}
        </span>

        {/* Combo */}
        {state.combo > 1 && (
          <motion.div
            key={state.combo}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1 text-cyan-400"
            data-testid="hud-combo"
          >
            <Zap className="w-3 h-3" />
            <span className="font-mono text-xs font-bold">×{state.combo} COMBO</span>
          </motion.div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Flame gauge */}
        <div className="flex items-center gap-2" data-testid="hud-flame">
          <Flame
            className={`w-4 h-4 flex-shrink-0 ${
              flamePercent >= 80 ? 'text-red-400 animate-pulse' :
              flamePercent >= 50 ? 'text-orange-400' :
              'text-blue-400'
            }`}
          />
          <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
            <motion.div
              className={`h-full rounded-full ${flameColor}`}
              style={{ width: `${flamePercent}%` }}
              animate={{ width: `${flamePercent}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {flamePercent >= 80 && (
            <span className="text-xs text-red-400 font-mono font-bold animate-pulse">危険!</span>
          )}
        </div>

        {/* Player name */}
        <div className="flex items-center gap-1 text-gray-400" data-testid="hud-player">
          <ChevronRight className="w-3 h-3" />
          <span className="text-xs font-mono truncate max-w-20">{state.playerName || 'プレイヤー'}</span>
        </div>
      </div>
    </div>
  );
}
