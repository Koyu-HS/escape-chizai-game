import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { Cpu, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface AiCase {
  id: string;
  title: string;
  description: string;
  tags: string[];
  correct: '商用OK' | '要確認' | '利用不可';
  explanation: string;
  color: string;
}

const AI_CASES: AiCase[] = [
  {
    id: 'ai1',
    title: 'AI風景画 #4821',
    description: '商用利用可能と明示されたAIサービスで生成した風景イラスト。サービス利用規約では「生成物の著作権はユーザーに帰属」と記載あり。',
    tags: ['商用可', '著作権ユーザー帰属', '規約明示'],
    correct: '商用OK',
    explanation: '利用規約で商用利用が許可され、著作権がユーザーに帰属していれば問題なく使用できます。',
    color: 'bg-gradient-to-br from-blue-900 to-purple-900',
  },
  {
    id: 'ai2',
    title: 'スタイル模倣画像 #0293',
    description: '有名画家の独特な描画スタイルを大量に学習し、そのスタイルを強く再現したAI画像。画家本人の作品ではないが酷似している。',
    tags: ['スタイル模倣', 'グレーゾーン', '法整備中'],
    correct: '要確認',
    explanation: 'スタイル自体は著作権保護の対象外ですが、特定作家への依存度が高い場合はグレーゾーン。現在も法的議論が続いています。',
    color: 'bg-gradient-to-br from-yellow-900 to-orange-900',
  },
  {
    id: 'ai3',
    title: '実在人物AI画像 #7734',
    description: '実在する有名人の顔に酷似したAI生成画像。本人の許可は取得していない。',
    tags: ['肖像権問題', '同意なし', '実在人物'],
    correct: '利用不可',
    explanation: '実在する人物の肖像を無断で使用することはパブリシティ権・肖像権の侵害になります。たとえAI生成でも同様です。',
    color: 'bg-gradient-to-br from-red-900 to-pink-900',
  },
  {
    id: 'ai4',
    title: 'フリーAIイラスト #1156',
    description: 'CC0ライセンスで公開されたフリー素材専門のAIイラストサービスの出力物。',
    tags: ['CC0', '商用可', '制限なし'],
    correct: '商用OK',
    explanation: 'CC0ライセンスで明示的に公開されているAI素材は著作権放棄済みで自由に使用できます。',
    color: 'bg-gradient-to-br from-green-900 to-teal-900',
  },
  {
    id: 'ai5',
    title: '学習データ疑義画像 #9901',
    description: '著作権保護中の有名アニメ・ゲーム画像を大量に無断学習したAIモデルの出力。生成物は原作に酷似している。',
    tags: ['無断学習', '著作権疑義', '係争中'],
    correct: '要確認',
    explanation: '学習データの権利問題・生成物の類似性・商用利用の可否など複数の問題が絡む複雑なケース。法的係争中の領域です。',
    color: 'bg-gradient-to-br from-orange-900 to-red-900',
  },
];

type Verdict = '商用OK' | '要確認' | '利用不可';

export function AiLabRoom() {
  const { state, addItem, clearRoom, unlockRooms, addScore, incrementCombo, resetCombo, addFlame, addNotification } = useGame();
  const [verdicts, setVerdicts] = useState<Record<string, { verdict: Verdict; correct: boolean }>>({});
  const isCleared = state.clearedRooms.includes('ai_lab');
  const allAnswered = AI_CASES.every(c => verdicts[c.id]);
  const correctCount = Object.values(verdicts).filter(v => v.correct).length;

  function handleVerdict(ai: AiCase, verdict: Verdict) {
    if (verdicts[ai.id]) return;
    const correct = verdict === ai.correct;
    setVerdicts(prev => ({ ...prev, [ai.id]: { verdict, correct } }));
    if (correct) {
      addScore(100 * Math.max(1, state.combo));
      incrementCombo();
      addNotification({ type: 'success', title: '解析成功！', message: ai.explanation });
    } else {
      resetCombo();
      addFlame(12);
      addNotification({ type: 'warning', title: 'AI解析ミス', message: `正解: ${ai.correct} — ${ai.explanation}` });
    }
  }

  function handleClear() {
    if (isCleared) return;
    addItem('ai_lens');
    clearRoom('ai_lab');
    unlockRooms(['library']);
    addScore(200);
    addNotification({ type: 'success', title: 'AI研究室クリア！', message: 'AI解析レンズを入手！図書館が解放された！' });
  }

  const btnBase = "flex-1 text-xs font-mono font-bold py-2 rounded border transition-all";

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
        <h2 className="text-xl font-mono font-bold text-green-400 mb-1">AI研究室</h2>
        <p className="text-sm text-gray-400">AI生成画像の利用可否を判定せよ。各ケースを分析し、正しい判断を下せ。</p>
        <div className="flex gap-4 mt-2 text-xs font-mono">
          <span className="text-green-400">正解: {correctCount}/{AI_CASES.length}</span>
        </div>
      </motion.div>

      <div className="space-y-4 mb-6">
        {AI_CASES.map((ai, i) => {
          const result = verdicts[ai.id];
          const answered = !!result;
          return (
            <motion.div
              key={ai.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`border rounded-xl overflow-hidden transition-all ${
                answered
                  ? result.correct ? 'border-green-600/60' : 'border-red-600/60'
                  : 'border-gray-700/60'
              }`}
              data-testid={`ai-case-${ai.id}`}
            >
              {/* AI image preview (CSS art) */}
              <div className={`${ai.color} h-24 relative flex items-center justify-center scanlines`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <div className="grid grid-cols-4 gap-2 w-full h-full p-4">
                    {Array.from({ length: 12 }).map((_, j) => (
                      <div key={j} className="bg-white/30 rounded" />
                    ))}
                  </div>
                </div>
                <div className="relative z-10 text-center">
                  <Cpu className="w-8 h-8 text-white/60 mx-auto" />
                  <p className="text-xs text-white/60 font-mono mt-1">AI Generated</p>
                </div>
                {answered && (
                  <div className="absolute top-2 right-2">
                    {result.correct
                      ? <CheckCircle className="w-5 h-5 text-green-400" />
                      : <XCircle className="w-5 h-5 text-red-400" />
                    }
                  </div>
                )}
              </div>

              <div className="p-3 bg-gray-900/80">
                <p className="text-sm font-mono font-bold text-white mb-1">{ai.title}</p>
                <p className="text-xs text-gray-300 mb-2">{ai.description}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {ai.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded">{tag}</span>
                  ))}
                </div>

                {!answered ? (
                  <div className="flex gap-2">
                    <button onClick={() => handleVerdict(ai, '商用OK')} className={`${btnBase} border-green-700 text-green-400 hover:bg-green-900/30`} data-testid={`ai-ok-${ai.id}`}>商用OK</button>
                    <button onClick={() => handleVerdict(ai, '要確認')} className={`${btnBase} border-yellow-700 text-yellow-400 hover:bg-yellow-900/30`} data-testid={`ai-check-${ai.id}`}>要確認</button>
                    <button onClick={() => handleVerdict(ai, '利用不可')} className={`${btnBase} border-red-700 text-red-400 hover:bg-red-900/30`} data-testid={`ai-ng-${ai.id}`}>利用不可</button>
                  </div>
                ) : (
                  <div className={`text-xs p-2 rounded ${result.correct ? 'bg-green-950/50 text-green-300' : 'bg-red-950/50 text-red-300'}`}>
                    正解: {ai.correct} — {ai.explanation}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {allAnswered && !isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-sm font-mono mb-3">
            <span className={correctCount >= 3 ? 'text-green-400' : 'text-yellow-400'}>結果: {correctCount}/5問正解</span>
          </p>
          <button onClick={handleClear} className="bg-green-700 hover:bg-green-600 text-white font-mono font-bold py-3 px-8 rounded-lg transition-all" data-testid="ai-clear-btn">
            AI解析レンズを入手する
          </button>
        </motion.div>
      )}
      {isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-green-400 font-mono text-sm">クリア済み！AI解析レンズは入手済みです。</p>
        </motion.div>
      )}
    </div>
  );
}
