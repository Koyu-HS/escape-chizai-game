import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { useLocation } from "wouter";
import { Terminal, Play, RefreshCw } from "lucide-react";

export function TitleScreen() {
  const { startNewGame, continueGame, hasSave } = useGame();
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [glitch, setGlitch] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const saveExists = hasSave();

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(interval);
  }, []);

  function handleStart() {
    if (!showInput) { setShowInput(true); return; }
    if (!name.trim()) return;
    startNewGame(name.trim());
    setLocation("/opening");
  }

  function handleContinue() {
    continueGame();
    setLocation("/game/entrance");
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden" data-testid="title-screen">
      {/* Animated grid background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(hsl(217 91% 60% / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(217 91% 60% / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        {/* Neon particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-blue-500"
            initial={{
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
              opacity: 0,
            }}
            animate={{
              y: [`${Math.random() * 100}vh`, `${Math.random() * 100}vh`],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Purple glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-900/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-lg">
        {/* Terminal icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <div className="w-16 h-16 rounded-xl bg-blue-950 border border-blue-700/50 flex items-center justify-center neon-blue">
            <Terminal className="w-8 h-8 text-blue-400" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`text-3xl sm:text-4xl font-mono font-black text-white mb-2 leading-tight ${glitch ? 'glitch' : ''}`}
          data-testid="title-heading"
        >
          <span className="text-blue-400 neon-text-blue">知財の館</span>
          <br />
          <span className="text-purple-400 neon-text-purple text-2xl sm:text-3xl">からの脱出</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-xs font-mono text-gray-500 mb-1 tracking-widest"
        >
          ESCAPE FROM THE INTELLECTUAL PROPERTY MANSION
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-xs font-mono text-gray-600 mb-10"
        >
          Ver 1.0 — 知財を体験で学ぶ脱出ゲーム
        </motion.p>

        {/* Input for name */}
        {showInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-5"
          >
            <label className="block text-xs font-mono text-gray-400 mb-2 text-left">
              プレイヤー名を入力してください：
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleStart()}
              placeholder="名前を入力..."
              maxLength={20}
              className="w-full bg-gray-900 border border-blue-700/50 text-white font-mono text-sm rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 placeholder-gray-600"
              autoFocus
              data-testid="title-name-input"
            />
          </motion.div>
        )}

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col gap-3"
        >
          <button
            onClick={handleStart}
            disabled={showInput && !name.trim()}
            className="w-full bg-blue-700 hover:bg-blue-600 disabled:bg-gray-800 disabled:text-gray-600 text-white font-mono font-bold py-4 rounded-xl transition-all neon-blue flex items-center justify-center gap-2"
            data-testid="title-start-btn"
          >
            <Play className="w-4 h-4" />
            {showInput ? 'ゲームスタート' : 'はじめる'}
          </button>

          {saveExists && (
            <button
              onClick={handleContinue}
              className="w-full border border-purple-700/60 text-purple-400 hover:bg-purple-950/30 font-mono font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
              data-testid="title-continue-btn"
            >
              <RefreshCw className="w-4 h-4" />
              コンティニュー
            </button>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-xs text-gray-700 font-mono mt-8"
        >
          プレイ時間: 20〜40分 / 高校生・大学生向け
        </motion.p>
      </div>
    </div>
  );
}
