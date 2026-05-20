import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useGame } from "@/store/gameStore";
import { Terminal, SkipForward } from "lucide-react";

const LINES = [
  { text: "> 文化祭の準備中、あなたは古いUSBメモリを発見した。", delay: 500 },
  { text: "> 埃をかぶったそれを恐る恐る校内のPCに挿した。", delay: 2000 },
  { text: "> ファイルが一つだけ存在した。名前は「WARNING.txt」", delay: 3500 },
  { text: "> ファイルを開く...", delay: 5000 },
  { text: "⚠ 知財を軽視した者はこの館から出られない ⚠", delay: 6500, warning: true },
  { text: "> 画面が激しくフリーズした。", delay: 8500 },
  { text: "> 気がつくと、あなたはデジタル空間「知財の館」に転送されていた。", delay: 10000 },
  { text: "> 正しい知識を得なければ、脱出できない。", delay: 12000 },
  { text: "> 幸運を祈る。", delay: 13500 },
];

export function OpeningScreen() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [, setLocation] = useLocation();
  const { state } = useGame();

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((line, i) => {
      timers.push(setTimeout(() => {
        setVisibleLines(prev => [...prev, i]);
      }, line.delay));
    });
    timers.push(setTimeout(() => setDone(true), 15000));
    return () => timers.forEach(clearTimeout);
  }, []);

  function handleSkip() {
    setLocation("/game/entrance");
  }

  function handleContinue() {
    setLocation("/game/entrance");
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden" data-testid="opening-screen">
      {/* Scanlines effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.3) 2px, rgba(0,255,0,0.3) 4px)',
        }}
      />

      <div className="relative z-10 max-w-2xl w-full px-6 py-12">
        {/* Terminal header */}
        <div className="bg-gray-900 border border-gray-700 rounded-t-lg px-4 py-2 flex items-center gap-2 mb-0">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <div className="flex-1 text-center">
            <span className="text-xs font-mono text-gray-500">WARNING.txt — 知財の館システム</span>
          </div>
          <Terminal className="w-3 h-3 text-gray-600" />
        </div>

        {/* Terminal body */}
        <div className="bg-black/90 border border-gray-700 border-t-0 rounded-b-lg p-6 min-h-80 font-mono text-sm">
          <AnimatePresence>
            {LINES.map((line, i) =>
              visibleLines.includes(i) ? (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`mb-2 leading-relaxed ${
                    line.warning
                      ? 'text-red-400 font-bold text-base animate-pulse'
                      : 'text-green-400'
                  }`}
                >
                  {line.text}
                  {i === visibleLines.length - 1 && !done && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                      className="ml-1"
                    >_</motion.span>
                  )}
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3 justify-end">
          <button
            onClick={handleSkip}
            className="text-xs font-mono text-gray-600 hover:text-gray-400 flex items-center gap-1 transition-colors"
            data-testid="opening-skip-btn"
          >
            <SkipForward className="w-3 h-3" /> スキップ
          </button>
          <AnimatePresence>
            {done && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleContinue}
                className="bg-blue-700 hover:bg-blue-600 text-white font-mono font-bold py-2 px-6 rounded-lg transition-all"
                data-testid="opening-continue-btn"
              >
                館に入る →
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
