import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { BookOpen, Shield, Award, Cpu, ChevronRight, CheckCircle } from "lucide-react";

const IP_CARDS = [
  {
    id: 'copyright',
    icon: <BookOpen className="w-6 h-6" />,
    title: '著作権',
    color: 'border-blue-500/60 bg-blue-950/40',
    glowColor: 'shadow-blue-500/30',
    content: '創作物（文章・音楽・絵・映像など）を作った瞬間に自動的に発生する権利。無断でコピー・配信することはNG。引用は条件付きで認められる。',
    example: '例：他人の写真をSNSに無断転載 → 著作権侵害',
  },
  {
    id: 'trademark',
    icon: <Shield className="w-6 h-6" />,
    title: '商標',
    color: 'border-purple-500/60 bg-purple-950/40',
    glowColor: 'shadow-purple-500/30',
    content: '商品やサービスのブランドを識別するためのマーク（ロゴ・名前など）。特許庁に登録することで独占的に使用できる。類似マークは禁止。',
    example: '例：有名ブランドのロゴに似せたデザイン → 商標権侵害',
  },
  {
    id: 'patent',
    icon: <Award className="w-6 h-6" />,
    title: '特許',
    color: 'border-cyan-500/60 bg-cyan-950/40',
    glowColor: 'shadow-cyan-500/30',
    content: '新しい技術的アイデア（発明）を独占的に使用する権利。特許庁への申請・審査が必要。出願から20年間有効。',
    example: '例：他社の特許技術を無断で製品に使用 → 特許権侵害',
  },
  {
    id: 'ai',
    icon: <Cpu className="w-6 h-6" />,
    title: 'AI生成物',
    color: 'border-green-500/60 bg-green-950/40',
    glowColor: 'shadow-green-500/30',
    content: 'AIが生成した画像・文章・音楽の権利は複雑。学習データの著作権、出力物の著作権帰属、商用利用の可否など、サービスの利用規約を必ず確認。',
    example: '例：AI生成画像の商用利用 → サービス規約による',
  },
];

export function Entrance() {
  const { state, addItem, clearRoom, unlockRooms, addScore, addNotification, navigateToRoom } = useGame();
  const [readCards, setReadCards] = useState<Set<string>>(new Set());
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const isCleared = state.clearedRooms.includes('entrance');
  const allRead = readCards.size >= 4;

  function handleReadCard(id: string) {
    setReadCards((prev) => new Set([...prev, id]));
    setActiveCard(id);
  }

  function handleClear() {
    if (isCleared) return;
    addItem('tablet');
    addScore(200);
    clearRoom('entrance');
    unlockRooms(['sns', 'video', 'ai_lab']);
    addNotification({
      type: 'success',
      title: 'アイテム取得！',
      message: '学習タブレットを手に入れた！',
    });
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h2 className="text-2xl font-mono font-bold text-blue-400 neon-text-blue mb-1">
          エントランス
        </h2>
        <p className="text-sm text-gray-400">
          館に転送された。まず知的財産の基礎を学んで先に進もう。4枚のカードをすべて読め。
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {IP_CARDS.map((card, i) => {
          const isRead = readCards.has(card.id);
          const isActive = activeCard === card.id;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <button
                onClick={() => handleReadCard(card.id)}
                className={`w-full text-left border rounded-lg p-4 transition-all duration-300 ${card.color} ${
                  isRead ? `shadow-lg ${card.glowColor}` : 'opacity-70 hover:opacity-90'
                } ${isActive ? 'ring-2 ring-white/20' : ''}`}
                data-testid={`entrance-card-${card.id}`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`${isRead ? 'text-white' : 'text-gray-400'}`}>{card.icon}</div>
                  <span className={`font-mono font-bold ${isRead ? 'text-white' : 'text-gray-400'}`}>
                    {card.title}
                  </span>
                  {isRead && <CheckCircle className="w-4 h-4 text-green-400 ml-auto" />}
                </div>
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <p className="text-sm text-gray-200 mb-2">{card.content}</p>
                      <p className="text-xs text-gray-400 italic">{card.example}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                {!isActive && (
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <ChevronRight className="w-3 h-3" /> タップして学ぶ
                  </p>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {allRead && !isCleared && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <p className="text-green-400 font-mono mb-3 text-sm">基礎知識の習得完了！</p>
            <button
              onClick={handleClear}
              className="bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold py-3 px-8 rounded-lg neon-blue transition-all"
              data-testid="entrance-clear-btn"
            >
              学習タブレットを受け取る
            </button>
          </motion.div>
        )}
        {isCleared && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <p className="text-green-400 font-mono mb-3">クリア済み! マップで次の部屋へ。</p>
            <button
              onClick={() => navigateToRoom('sns')}
              className="bg-purple-700 hover:bg-purple-600 text-white font-mono font-bold py-2 px-6 rounded-lg transition-all"
              data-testid="entrance-next-btn"
            >
              SNSの部屋へ進む
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
