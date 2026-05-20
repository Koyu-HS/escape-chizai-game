import { useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface LogoCase {
  id: string;
  brandName: string;
  bgColor: string;
  textColor: string;
  shape: 'circle' | 'square' | 'hexagon' | 'shield';
  verdict: '正規' | '偽造/違反' | 'グレー';
  explanation: string;
  suspicion: string;
}

const LOGOS: LogoCase[] = [
  {
    id: 'l1',
    brandName: 'NlKE',
    bgColor: 'bg-gray-900',
    textColor: 'text-white',
    shape: 'circle',
    verdict: '偽造/違反',
    explanation: '有名ブランド「NIKE」に酷似した「NlKE」（iをlに変更）。消費者を混同させる意図が明らか。商標権侵害。',
    suspicion: 'よく見ると文字が違う…',
  },
  {
    id: 'l2',
    brandName: 'TechFlow™',
    bgColor: 'bg-blue-900',
    textColor: 'text-blue-300',
    shape: 'square',
    verdict: '正規',
    explanation: '完全オリジナルのデザインで正規登録済み。™マークも適切に使用されている。',
    suspicion: 'オリジナルデザイン',
  },
  {
    id: 'l3',
    brandName: 'さつまいも農家®',
    bgColor: 'bg-orange-900',
    textColor: 'text-orange-300',
    shape: 'hexagon',
    verdict: '正規',
    explanation: '地名や一般名称でも具体的な差別化要素があれば登録可能。®マークは正規登録済みを意味する。',
    suspicion: '正式登録済み',
  },
  {
    id: 'l4',
    brandName: 'アニメキャラロゴ',
    bgColor: 'bg-red-900',
    textColor: 'text-red-300',
    shape: 'shield',
    verdict: '偽造/違反',
    explanation: '著作権者の許可なく有名アニメキャラクターを商標として使用。著作権侵害かつ商標権侵害。',
    suspicion: '権利関係が不明…',
  },
  {
    id: 'l5',
    brandName: 'Goggle',
    bgColor: 'bg-white',
    textColor: 'text-gray-800',
    shape: 'circle',
    verdict: '偽造/違反',
    explanation: '「Google」と混同させる目的の「Goggle」。色使いも酷似。消費者を欺く意図がある商標権侵害。',
    suspicion: 'どこかで見たような色と名前…',
  },
  {
    id: 'l6',
    brandName: 'PixelCraft',
    bgColor: 'bg-purple-900',
    textColor: 'text-purple-300',
    shape: 'square',
    verdict: '正規',
    explanation: 'オリジナルブランド名・デザインで正規登録済み。問題なし。',
    suspicion: 'オリジナルブランド',
  },
  {
    id: 'l7',
    brandName: 'APPLE',
    bgColor: 'bg-gray-800',
    textColor: 'text-gray-200',
    shape: 'circle',
    verdict: '偽造/違反',
    explanation: '既存の有名商標「Apple」と同名で同一業界での使用。類似商標・同一業界は原則NG。',
    suspicion: '有名企業と同名…',
  },
  {
    id: 'l8',
    brandName: 'Tanaka Coffee',
    bgColor: 'bg-amber-900',
    textColor: 'text-amber-300',
    shape: 'hexagon',
    verdict: 'グレー',
    explanation: '他の「Tanaka」ブランドが異業種（IT）で登録済み。異業種間では同名商標も登録可能なケースがあるが要確認。',
    suspicion: '同名の他社商標が存在するかも？',
  },
];

type Verdict = '正規' | '偽造/違反' | 'グレー';

function LogoShape({ logo }: { logo: LogoCase }) {
  const base = `w-20 h-20 flex items-center justify-center ${logo.bgColor} ${logo.textColor}`;
  const shapeClass =
    logo.shape === 'circle' ? 'rounded-full' :
    logo.shape === 'square' ? 'rounded-lg' :
    logo.shape === 'hexagon' ? 'rounded-xl rotate-45' :
    'rounded-lg';

  return (
    <div className={`${base} ${shapeClass} relative overflow-hidden`}>
      <p className={`text-xs font-mono font-black text-center leading-tight ${logo.shape === 'hexagon' ? '-rotate-45' : ''}`}>
        {logo.brandName}
      </p>
    </div>
  );
}

export function TrademarkRoom() {
  const { state, addItem, clearRoom, unlockRooms, addScore, incrementCombo, resetCombo, addFlame, addNotification } = useGame();
  const [verdicts, setVerdicts] = useState<Record<string, { verdict: Verdict; correct: boolean }>>({});
  const isCleared = state.clearedRooms.includes('trademark');
  const allAnswered = LOGOS.every(l => verdicts[l.id]);
  const correctCount = Object.values(verdicts).filter(v => v.correct).length;

  function handleVerdict(logo: LogoCase, verdict: Verdict) {
    if (verdicts[logo.id]) return;
    const correct = verdict === logo.verdict;
    setVerdicts(prev => ({ ...prev, [logo.id]: { verdict, correct } }));
    if (correct) {
      addScore(100 * Math.max(1, state.combo));
      incrementCombo();
      addNotification({ type: 'success', title: '商標判定正解！', message: logo.explanation });
    } else {
      resetCombo();
      addFlame(10);
      addNotification({ type: 'warning', title: '商標判定ミス', message: `正解: ${logo.verdict} — ${logo.explanation}` });
    }
  }

  function handleClear() {
    if (isCleared) return;
    addItem('trademark_stamp');
    clearRoom('trademark');
    unlockRooms(['courtroom']);
    addScore(200);
    addNotification({ type: 'success', title: '商標ギャラリークリア！', message: '商標スタンプを入手！最終法廷への道が開かれた！' });
  }

  const btnBase = "flex-1 text-xs font-mono font-bold py-2 rounded border transition-all";

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
        <h2 className="text-xl font-mono font-bold text-amber-400 mb-1">商標ギャラリー</h2>
        <p className="text-sm text-gray-400">各ロゴが正規・偽造/違反・グレーのどれか判定せよ。6問以上正解でスタンプを入手。</p>
        <div className="mt-2 text-xs font-mono">
          <span className="text-amber-400">正解: {correctCount}/{LOGOS.length}</span>
          <span className="text-gray-500 ml-3">必要: 6問以上</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {LOGOS.map((logo, i) => {
          const result = verdicts[logo.id];
          const answered = !!result;
          return (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
              className={`border rounded-xl p-4 bg-gray-900/60 transition-all ${
                answered
                  ? result.correct ? 'border-green-600/60' : 'border-red-600/60'
                  : 'border-gray-700/60'
              }`}
              data-testid={`trademark-logo-${logo.id}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <LogoShape logo={logo} />
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-mono italic mb-1">{logo.suspicion}</p>
                  {answered && (
                    <div className="flex items-center gap-1">
                      {result.correct ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
                    </div>
                  )}
                </div>
              </div>

              {!answered ? (
                <div className="flex gap-1.5">
                  <button onClick={() => handleVerdict(logo, '正規')} className={`${btnBase} border-green-700 text-green-400 hover:bg-green-900/30`} data-testid={`tm-ok-${logo.id}`}>正規</button>
                  <button onClick={() => handleVerdict(logo, '偽造/違反')} className={`${btnBase} border-red-700 text-red-400 hover:bg-red-900/30`} data-testid={`tm-fake-${logo.id}`}>偽造/違反</button>
                  <button onClick={() => handleVerdict(logo, 'グレー')} className={`${btnBase} border-yellow-700 text-yellow-400 hover:bg-yellow-900/30`} data-testid={`tm-gray-${logo.id}`}>グレー</button>
                </div>
              ) : (
                <div className={`text-xs p-2 rounded leading-relaxed ${result.correct ? 'bg-green-950/50 text-green-300' : 'bg-red-950/50 text-red-300'}`}>
                  正解: {logo.verdict} — {logo.explanation}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {allAnswered && !isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-sm font-mono mb-3">
            <span className={correctCount >= 6 ? 'text-green-400' : 'text-red-400'}>結果: {correctCount}/8問正解</span>
          </p>
          {correctCount >= 6 ? (
            <button onClick={handleClear} className="bg-amber-700 hover:bg-amber-600 text-white font-mono font-bold py-3 px-8 rounded-lg transition-all" data-testid="trademark-clear-btn">
              商標スタンプを入手する
            </button>
          ) : (
            <div className="flex items-center gap-2 justify-center text-yellow-400">
              <AlertCircle className="w-4 h-4" />
              <span className="font-mono text-sm">正解が足りない。商標の知識を深めろ。</span>
            </div>
          )}
        </motion.div>
      )}
      {isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-green-400 font-mono text-sm">クリア済み！商標スタンプは入手済みです。</p>
        </motion.div>
      )}
    </div>
  );
}
