import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame, ItemId } from "@/store/gameStore";
import { ITEMS } from "@/data/items";
import { Gavel, Shield, AlertTriangle, CheckCircle } from "lucide-react";

interface CourtroomRound {
  id: number;
  villainClaim: string;
  requiredItem: ItemId;
  correctResponse: string;
  evidence: string;
}

const ROUNDS: CourtroomRound[] = [
  {
    id: 1,
    villainClaim: "このAI画像は完全に合法だ！著作権の問題は一切ない！",
    requiredItem: 'ai_lens',
    correctResponse: "AI解析レンズで分析した結果、この画像は著作権保護された作品を大量に無断学習したモデルで生成されており、権利関係が不明瞭です！",
    evidence: "AI解析レンズ：学習データに著作権保護コンテンツ多数を検出",
  },
  {
    id: 2,
    villainClaim: "この動画に使用しているBGMは問題ない！自由に使える音楽だ！",
    requiredItem: 'broadcast_license',
    correctResponse: "配信者ライセンスを確認したところ、この動画のBGMには著作権者の許可が必要な楽曲が無断使用されています！",
    evidence: "配信者ライセンス：BGMの著作権者情報と無許諾使用の証拠",
  },
  {
    id: 3,
    villainClaim: "この商標は私が先に使い始めた！登録など関係ない！",
    requiredItem: 'trademark_stamp',
    correctResponse: "商標スタンプで確認済みです！日本では先使用の権利は例外的なものに過ぎず、登録商標には強い権利があります！",
    evidence: "商標スタンプ：登録商標の出願日・登録日の公式記録",
  },
  {
    id: 4,
    villainClaim: "この発明は完全に私のオリジナルだ！誰にも文句は言わせない！",
    requiredItem: 'patent_blueprint',
    correctResponse: "特許設計図によると、この発明の核心部分はすでに2019年に他社が出願・登録した特許と一致しています！",
    evidence: "特許設計図：既存特許との技術的一致点を明示した比較図",
  },
  {
    id: 5,
    villainClaim: "引用は何でも許可されている！出典さえ書けばなんでもコピーできる！",
    requiredItem: 'citation_key',
    correctResponse: "引用の鍵と学習タブレットで反論します！適法な引用には「主従関係」「必要性」「出典明記」「改変なし」の4要件が必要です。量的にも限度があります！",
    evidence: "引用の鍵：適法引用の4要件チェックリスト",
  },
];

export function CourtroomRoom() {
  const { state, addScore, addFlame, incrementCombo, resetCombo, addNotification, triggerEnding } = useGame();
  const [currentRound, setCurrentRound] = useState(0);
  const [roundResults, setRoundResults] = useState<boolean[]>([]);
  const [selectedItem, setSelectedItem] = useState<ItemId | null>(null);
  const [showResult, setShowResult] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<'battle' | 'complete'>('battle');

  const isCleared = state.clearedRooms.includes('courtroom');
  const hasAllItems = ROUNDS.every(r => state.inventory.includes(r.requiredItem));

  const round = ROUNDS[currentRound];
  const inventoryForRound = state.inventory.filter(id => id !== 'tablet' || round?.requiredItem === 'tablet');

  function handleUseItem() {
    if (!selectedItem || !round) return;
    const correct = selectedItem === round.requiredItem ||
      (round.requiredItem === 'citation_key' && (selectedItem === 'citation_key' || selectedItem === 'tablet'));

    setShowResult(correct);

    if (correct) {
      addScore(200 * Math.max(1, state.combo));
      incrementCombo();
      addNotification({ type: 'success', title: `第${round.id}ラウンド勝訴！`, message: round.evidence });
    } else {
      resetCombo();
      addFlame(15);
      addNotification({ type: 'warning', title: '証拠提出ミス！', message: `必要なアイテム: ${ITEMS[round.requiredItem].name}` });
    }

    setTimeout(() => {
      const newResults = [...roundResults, correct];
      setRoundResults(newResults);
      setShowResult(null);
      setSelectedItem(null);

      if (currentRound + 1 >= ROUNDS.length) {
        setPhase('complete');
        const wins = newResults.filter(Boolean).length;
        let endType: 'true' | 'good' | 'normal' | 'bad' = 'bad';
        if (wins === 5) endType = 'true';
        else if (wins === 4) endType = 'good';
        else if (wins >= 2) endType = 'normal';
        triggerEnding(endType);
      } else {
        setCurrentRound(prev => prev + 1);
      }
    }, 2000);
  }

  if (!hasAllItems) {
    const missing = ROUNDS.filter(r => !state.inventory.includes(r.requiredItem)).map(r => ITEMS[r.requiredItem].name);
    return (
      <div className="max-w-2xl mx-auto px-4 py-6 text-center">
        <Gavel className="w-12 h-12 text-gray-600 mx-auto mb-4" />
        <h2 className="text-xl font-mono font-bold text-gray-400 mb-2">最終法廷 — 入場不可</h2>
        <p className="text-sm text-gray-500 mb-4">全7種のアイテムが揃っていない。不足アイテムを入手してから戻れ。</p>
        <div className="space-y-2">
          {missing.map(name => (
            <div key={name} className="text-xs font-mono text-red-400 flex items-center gap-2 justify-center">
              <AlertTriangle className="w-3 h-3" /> {name} が不足
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (phase === 'complete') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
          <Gavel className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-mono font-bold text-yellow-400 mb-2">法廷終了</h2>
          <p className="text-sm text-gray-400 mb-4">結果: {roundResults.filter(Boolean).length}/5ラウンド勝訴</p>
          <p className="text-sm text-gray-300">エンディングへ移行中...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-xl font-mono font-bold text-yellow-400">最終法廷</h2>
          <span className="text-sm font-mono text-gray-400">ラウンド {currentRound + 1}/{ROUNDS.length}</span>
        </div>
        <div className="flex gap-2 mb-2">
          {ROUNDS.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${
              i < roundResults.length
                ? roundResults[i] ? 'bg-green-500' : 'bg-red-500'
                : i === currentRound ? 'bg-yellow-500 animate-pulse' : 'bg-gray-700'
            }`} />
          ))}
        </div>
      </motion.div>

      {/* Villain claim */}
      <motion.div
        key={currentRound}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        className="border border-red-800/60 bg-red-950/30 rounded-xl p-4 mb-5"
        data-testid={`courtroom-round-${currentRound}`}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-red-900 border border-red-700 flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <p className="text-xs font-mono text-red-400 mb-1">館の管理人の主張</p>
            <p className="text-sm text-white leading-relaxed">「{round.villainClaim}」</p>
          </div>
        </div>
      </motion.div>

      {/* Item selection */}
      <div className="mb-5">
        <p className="text-sm font-mono text-gray-400 mb-3">反論に使うアイテムを選べ：</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {state.inventory.map(id => {
            const item = ITEMS[id];
            return (
              <button
                key={id}
                onClick={() => setSelectedItem(id)}
                className={`border rounded-lg p-3 text-left transition-all ${
                  selectedItem === id
                    ? 'border-yellow-500 bg-yellow-950/30'
                    : 'border-gray-700 hover:border-gray-500 bg-gray-900/40'
                }`}
                data-testid={`courtroom-item-${id}`}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <p className="text-xs font-mono text-gray-200 leading-tight">{item.name}</p>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {showResult !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`p-4 rounded-xl mb-4 flex items-center gap-3 ${
              showResult ? 'bg-green-950/60 border border-green-600' : 'bg-red-950/60 border border-red-600'
            }`}
          >
            {showResult ? <CheckCircle className="w-6 h-6 text-green-400" /> : <AlertTriangle className="w-6 h-6 text-red-400" />}
            <div>
              <p className={`text-sm font-mono font-bold ${showResult ? 'text-green-300' : 'text-red-300'}`}>
                {showResult ? '異議を認める！勝訴！' : '証拠不十分！却下！'}
              </p>
              {showResult && <p className="text-xs text-gray-300 mt-1">{round.evidence}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center">
        <button
          onClick={handleUseItem}
          disabled={!selectedItem || showResult !== null}
          className={`font-mono font-bold py-3 px-8 rounded-lg transition-all flex items-center gap-2 mx-auto ${
            selectedItem && showResult === null
              ? 'bg-yellow-600 hover:bg-yellow-500 text-white'
              : 'bg-gray-800 text-gray-600 cursor-not-allowed'
          }`}
          data-testid="courtroom-submit-btn"
        >
          <Gavel className="w-4 h-4" />
          証拠を提出する
        </button>
      </div>
    </div>
  );
}
