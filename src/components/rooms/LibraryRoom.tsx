import { useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { BookOpen, CheckSquare, Square, AlertTriangle, CheckCircle } from "lucide-react";

interface Material {
  id: string;
  name: string;
  license: string;
  restrictions: string[];
  usable: boolean;
  reason: string;
  color: string;
}

const MATERIALS: Material[] = [
  {
    id: 'm1',
    name: '写真素材A',
    license: 'CC BY 4.0',
    restrictions: ['クレジット表記が必要', '商用利用可', '改変可'],
    usable: true,
    reason: 'クレジットを明記すれば文化祭でも使用可能です',
    color: 'border-blue-600/50',
  },
  {
    id: 'm2',
    name: '音楽素材B',
    license: 'CC BY-NC 4.0',
    restrictions: ['非商用のみ', 'クレジット表記が必要', '改変可'],
    usable: true,
    reason: '文化祭は非商用なのでOK。ただしクレジット表記を忘れずに',
    color: 'border-purple-600/50',
  },
  {
    id: 'm3',
    name: 'イラスト素材C',
    license: 'CC0 1.0',
    restrictions: ['制限なし', 'クレジット不要', '商用OK'],
    usable: true,
    reason: 'CC0は著作権放棄済み。何でも自由に使えます',
    color: 'border-green-600/50',
  },
  {
    id: 'm4',
    name: 'フォントD',
    license: 'SIL OFL 1.1',
    restrictions: ['商用OK', 'クレジット不要', 'フォント単体販売禁止'],
    usable: true,
    reason: 'OFLフォントは商用・非商用問わず自由に使用できます',
    color: 'border-cyan-600/50',
  },
  {
    id: 'm5',
    name: '動画素材E',
    license: 'CC BY-SA 4.0',
    restrictions: ['クレジット表記が必要', '改変時は同じライセンス必要', '商用OK'],
    usable: true,
    reason: '使用・改変は可能。ただし改変物も同じCC BY-SAで公開が必要',
    color: 'border-yellow-600/50',
  },
  {
    id: 'm6',
    name: 'ゲームBGM',
    license: 'All Rights Reserved',
    restrictions: ['無断使用禁止', '商用不可', '非商用でも要許可'],
    usable: false,
    reason: 'All Rights Reservedは完全著作権保護。使用には権利者の許可が必要',
    color: 'border-red-600/50',
  },
];

export function LibraryRoom() {
  const { state, addItem, clearRoom, unlockRooms, addScore, addFlame, addNotification } = useGame();
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const isCleared = state.clearedRooms.includes('library');

  function toggleCheck(id: string) {
    if (submitted) return;
    setChecked(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function handleSubmit() {
    if (submitted) return;
    setSubmitted(true);
    const newResults: Record<string, boolean> = {};
    let correct = 0;
    MATERIALS.forEach(m => {
      const selected = checked.has(m.id);
      const isCorrect = selected === m.usable;
      newResults[m.id] = isCorrect;
      if (isCorrect) correct++;
    });
    setResults(newResults);

    if (correct >= 5) {
      addScore(250);
      addItem('material_cert');
      clearRoom('library');
      unlockRooms(['patent', 'trademark']);
      addNotification({ type: 'success', title: 'ライセンス判定完了！', message: '素材利用証を入手！特許工房・商標室が解放された！ +250pts' });
    } else {
      addFlame(15);
      addNotification({ type: 'warning', title: 'ライセンス判定ミス', message: `正解は${correct}/6。もう一度確認してください。` });
      setTimeout(() => { setSubmitted(false); setChecked(new Set()); setResults({}); }, 3000);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
        <h2 className="text-xl font-mono font-bold text-yellow-400 mb-1">フリー素材図書館</h2>
        <p className="text-sm text-gray-400">文化祭（非商用）で使用できる素材にチェックを入れろ。ライセンスをよく読め。</p>
      </motion.div>

      <div className="space-y-3 mb-6">
        {MATERIALS.map((m, i) => {
          const isChecked = checked.has(m.id);
          const result = results[m.id];
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${m.color} bg-gray-900/60 ${
                isChecked ? 'bg-gray-800/80' : ''
              } ${submitted && result === false ? 'border-red-500' : ''} ${submitted && result === true ? 'border-green-500' : ''}`}
              onClick={() => toggleCheck(m.id)}
              data-testid={`library-material-${m.id}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  {isChecked
                    ? <CheckSquare className="w-5 h-5 text-blue-400" />
                    : <Square className="w-5 h-5 text-gray-500" />
                  }
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-mono font-bold text-white">{m.name}</span>
                    <span className="ml-auto text-xs font-mono bg-gray-800 px-1.5 py-0.5 rounded text-gray-300">{m.license}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-1">
                    {m.restrictions.map(r => (
                      <span key={r} className="text-xs text-gray-400 bg-gray-800/60 px-1.5 py-0.5 rounded">{r}</span>
                    ))}
                  </div>
                  {submitted && (
                    <div className={`text-xs mt-1 flex items-center gap-1 ${result ? 'text-green-400' : 'text-red-400'}`}>
                      {result ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      {m.reason}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {!isCleared && (
        <div className="text-center">
          <button
            onClick={handleSubmit}
            disabled={submitted}
            className={`font-mono font-bold py-3 px-8 rounded-lg transition-all ${
              !submitted ? 'bg-yellow-600 hover:bg-yellow-500 text-white' : 'bg-gray-800 text-gray-600'
            }`}
            data-testid="library-submit-btn"
          >
            ライセンスを確認して申請する
          </button>
        </div>
      )}
      {isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-green-400 font-mono text-sm">クリア済み！素材利用証は入手済みです。</p>
        </motion.div>
      )}
    </div>
  );
}
