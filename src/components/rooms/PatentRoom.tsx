import { useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { Wrench, AlertTriangle, CheckCircle, Lock } from "lucide-react";

interface Component {
  id: string;
  name: string;
  patented: boolean;
  description: string;
}

const COMPONENTS: Component[] = [
  { id: 'smartphone', name: 'スマートフォン', patented: true, description: '既存技術 — 多数の特許あり' },
  { id: 'gps', name: 'GPS技術', patented: true, description: '既存技術 — 特許登録済み' },
  { id: 'heatstroke', name: '体温センサー連動の熱中症警告システム', patented: false, description: '新アイデア — 特許出願可能' },
  { id: 'evacuation', name: 'GPSと連動した避難誘導システム', patented: false, description: '新アイデア — 特許出願可能' },
  { id: 'qr', name: 'QRコード', patented: true, description: '既存技術 — 特許登録済み（2020年失効）' },
];

const PATENT_DB = [
  { id: 'DB001', title: 'タッチスクリーン式携帯電話', owner: '〇〇社', year: '2007' },
  { id: 'DB002', title: 'GPS衛星測位システム', owner: '△△省', year: '1994' },
  { id: 'DB003', title: 'QRコード生成方法', owner: '□□株式会社', year: '1994' },
];

export function PatentRoom() {
  const { state, addItem, clearRoom, unlockRooms, addScore, addFlame, addNotification } = useGame();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const isCleared = state.clearedRooms.includes('patent');

  function toggleSelect(id: string) {
    if (submitted) return;
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function handleSubmit() {
    if (submitted || selected.size === 0) return;
    setSubmitted(true);

    const newIdeas = COMPONENTS.filter(c => !c.patented).map(c => c.id);
    const selectedArr = Array.from(selected);
    const hasOnlyNewIdeas = selectedArr.every(id => newIdeas.includes(id));
    const hasAtLeastOneNew = selectedArr.some(id => newIdeas.includes(id));
    const hasPatented = selectedArr.some(id => COMPONENTS.find(c => c.id === id)?.patented);

    if (hasAtLeastOneNew && !hasPatented) {
      setResult('success');
      addScore(250);
      addItem('patent_blueprint');
      clearRoom('patent');
      unlockRooms(['courtroom']);
      addNotification({ type: 'success', title: '特許申請成功！', message: '特許設計図を入手！最終法廷への道が開かれた！ +250pts' });
    } else {
      setResult('fail');
      addFlame(20);
      addNotification({ type: 'warning', title: '既存特許と重複！', message: '既存の特許技術のみを選択しても新発明にはなりません。' });
      setTimeout(() => { setSubmitted(false); setSelected(new Set()); setResult(null); }, 3000);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
        <h2 className="text-xl font-mono font-bold text-cyan-400 mb-1">特許工房</h2>
        <p className="text-sm text-gray-400">新しい発明を作れ。既存特許と重複しない、オリジナルのアイデアのみを組み合わせること。</p>
      </motion.div>

      {/* Patent Database */}
      <div className="bg-gray-950/80 border border-cyan-900/50 rounded-lg p-4 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <Lock className="w-4 h-4 text-cyan-500" />
          <span className="text-sm font-mono text-cyan-400 font-bold">特許データベース — 既存特許一覧</span>
        </div>
        <div className="space-y-2">
          {PATENT_DB.map(p => (
            <div key={p.id} className="flex items-center gap-3 text-xs font-mono border border-gray-800 rounded p-2">
              <span className="text-gray-500">{p.id}</span>
              <span className="text-gray-300 flex-1">{p.title}</span>
              <span className="text-gray-500">{p.owner}</span>
              <span className="text-gray-600">{p.year}年~</span>
            </div>
          ))}
        </div>
      </div>

      {/* Components */}
      <div className="mb-5">
        <p className="text-sm font-mono text-gray-400 mb-3">発明に使用するコンポーネントを選択せよ：</p>
        <div className="space-y-2">
          {COMPONENTS.map((comp, i) => {
            const isSelected = selected.has(comp.id);
            return (
              <motion.button
                key={comp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => toggleSelect(comp.id)}
                className={`w-full text-left border rounded-lg p-3 transition-all flex items-center gap-3 ${
                  isSelected
                    ? comp.patented
                      ? 'border-red-600/60 bg-red-950/20'
                      : 'border-cyan-500/60 bg-cyan-950/20'
                    : 'border-gray-700/50 hover:border-gray-500/50 bg-gray-900/40'
                }`}
                disabled={submitted}
                data-testid={`patent-comp-${comp.id}`}
              >
                <div className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center ${
                  isSelected ? (comp.patented ? 'border-red-500 bg-red-500' : 'border-cyan-500 bg-cyan-500') : 'border-gray-600'
                }`}>
                  {isSelected && <div className="w-2 h-2 bg-white rounded-sm" />}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-mono ${comp.patented ? 'text-red-300' : 'text-cyan-300'}`}>{comp.name}</p>
                  <p className="text-xs text-gray-500">{comp.description}</p>
                </div>
                {comp.patented ? (
                  <span className="text-xs font-mono text-red-400 bg-red-950/40 border border-red-800/40 rounded px-1.5 py-0.5">既存特許</span>
                ) : (
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 rounded px-1.5 py-0.5">新アイデア</span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`p-3 rounded-lg mb-4 flex items-center gap-2 ${
            result === 'success' ? 'bg-green-950/50 border border-green-600/50' : 'bg-red-950/50 border border-red-600/50'
          }`}
        >
          {result === 'success'
            ? <CheckCircle className="w-5 h-5 text-green-400" />
            : <AlertTriangle className="w-5 h-5 text-red-400" />
          }
          <span className={`text-sm font-mono ${result === 'success' ? 'text-green-300' : 'text-red-300'}`}>
            {result === 'success' ? '新発明認定！オリジナルアイデアのみで構成されています。' : '既存特許との重複を回避してください。新アイデアのみを選択せよ。'}
          </span>
        </motion.div>
      )}

      {!isCleared && (
        <div className="text-center">
          <button
            onClick={handleSubmit}
            disabled={selected.size === 0 || submitted}
            className={`font-mono font-bold py-3 px-8 rounded-lg transition-all flex items-center gap-2 mx-auto ${
              selected.size > 0 && !submitted
                ? 'bg-cyan-700 hover:bg-cyan-600 text-white'
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
            }`}
            data-testid="patent-submit-btn"
          >
            <Wrench className="w-4 h-4" />
            特許を申請する
          </button>
        </div>
      )}
      {isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-green-400 font-mono text-sm">クリア済み！特許設計図は入手済みです。</p>
        </motion.div>
      )}
    </div>
  );
}
