import { motion } from "framer-motion";
import { useGame, getRank } from "@/store/gameStore";
import { useLocation } from "wouter";
import { Trophy, Star, Clock, RotateCcw, Flame } from "lucide-react";

const ENDING_DATA = {
  true: {
    title: '完全脱出！',
    subtitle: '知財マスター認定！',
    description: 'すべての知財問題を完璧に理解し、館から脱出することに成功した。あなたはもはや知財の守護者だ。',
    color: 'text-yellow-400',
    borderColor: 'border-yellow-500/60',
    bgColor: 'bg-yellow-950/30',
    emoji: '🏆',
  },
  good: {
    title: '脱出成功！',
    subtitle: 'しかし知識はまだ不完全...',
    description: '館から脱出できたが、いくつかの問題で正しい判断ができなかった。引き続き知財の学習を続けよう。',
    color: 'text-blue-400',
    borderColor: 'border-blue-500/60',
    bgColor: 'bg-blue-950/30',
    emoji: '🔓',
  },
  normal: {
    title: 'なんとか脱出...',
    subtitle: '知識の強化が必要',
    description: 'かろうじて館から出ることができた。でも知財の知識はまだまだ不十分。もう一度挑戦してみよう。',
    color: 'text-green-400',
    borderColor: 'border-green-500/60',
    bgColor: 'bg-green-950/30',
    emoji: '🚪',
  },
  bad: {
    title: '館の新管理人になった...',
    subtitle: '知識不足で脱出失敗',
    description: '知財の知識が足りず、館に取り込まれてしまった。あなたは今や次の訪問者を閉じ込める管理人だ。',
    color: 'text-red-400',
    borderColor: 'border-red-500/60',
    bgColor: 'bg-red-950/30',
    emoji: '🏰',
  },
  flame: {
    title: '炎上END',
    subtitle: 'SNS永久BAN',
    description: '著作権侵害を繰り返した結果、SNSアカウントが永久BANになった。炎上の恐怖を忘れるな。',
    color: 'text-orange-400',
    borderColor: 'border-orange-500/60',
    bgColor: 'bg-orange-950/30',
    emoji: '🔥',
  },
};

export function EndingScreen() {
  const { state, resetGame } = useGame();
  const [, setLocation] = useLocation();

  const endingType = state.endingType ?? 'normal';
  const data = ENDING_DATA[endingType];
  const rank = getRank(state.score);
  const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;

  function handleRetry() {
    resetGame();
    setLocation("/");
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 py-12" data-testid="ending-screen">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        {endingType === 'true' && (
          <>
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-yellow-400"
                initial={{ x: `${Math.random() * 100}vw`, y: '110vh', opacity: 1 }}
                animate={{ y: '-10vh', opacity: 0 }}
                transition={{ duration: 2 + Math.random() * 2, delay: Math.random() * 3, repeat: Infinity }}
              />
            ))}
          </>
        )}
        {endingType === 'flame' && (
          <div className="absolute inset-0 bg-gradient-to-t from-orange-950/40 to-transparent" />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`relative z-10 max-w-md w-full border-2 ${data.borderColor} ${data.bgColor} rounded-2xl p-8 text-center backdrop-blur-sm`}
      >
        {/* Emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="text-6xl mb-4"
        >
          {data.emoji}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`text-3xl font-mono font-black ${data.color} mb-1`}
          data-testid="ending-title"
        >
          {data.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 font-mono text-sm mb-4"
        >
          {data.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-300 text-sm leading-relaxed mb-6"
        >
          {data.description}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-black/40 rounded-xl p-4 mb-6 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Star className="w-3 h-3 text-yellow-400" /> スコア
            </span>
            <span className="font-mono font-bold text-yellow-400 text-lg" data-testid="ending-score">
              {state.score.toLocaleString()} pts
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Trophy className="w-3 h-3 text-purple-400" /> ランク
            </span>
            <span className="font-mono font-bold text-purple-400" data-testid="ending-rank">{rank}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Clock className="w-3 h-3 text-blue-400" /> プレイ時間
            </span>
            <span className="font-mono text-blue-400" data-testid="ending-time">
              {minutes}分{seconds}秒
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <Flame className="w-3 h-3 text-orange-400" /> 最終炎上ゲージ
            </span>
            <span className={`font-mono ${state.flameGauge >= 80 ? 'text-red-400' : 'text-orange-400'}`}>
              {Math.round(state.flameGauge)}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-gray-400">クリア部屋数</span>
            <span className="font-mono text-green-400">{state.clearedRooms.length}/7</span>
          </div>
        </motion.div>

        {/* Retry button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          onClick={handleRetry}
          className="w-full bg-blue-700 hover:bg-blue-600 text-white font-mono font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
          data-testid="ending-retry-btn"
        >
          <RotateCcw className="w-4 h-4" />
          もう一度挑戦する
        </motion.button>
      </motion.div>
    </div>
  );
}
