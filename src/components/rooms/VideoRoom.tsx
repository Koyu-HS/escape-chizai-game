import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { Play, Music, Image, Type, Volume2, AlertTriangle, CheckCircle, XCircle } from "lucide-react";

interface Choice {
  id: string;
  label: string;
  ok: boolean;
  reason: string;
}

interface VideoComponent {
  id: string;
  category: string;
  icon: React.ReactNode;
  choices: Choice[];
}

const VIDEO_COMPONENTS: VideoComponent[] = [
  {
    id: 'bgm',
    category: 'BGM',
    icon: <Music className="w-4 h-4" />,
    choices: [
      { id: 'bgm1', label: 'フリーBGM（CC0ライセンス）', ok: true, reason: 'CC0なので制限なく使用可能です' },
      { id: 'bgm2', label: '有名アーティストの楽曲', ok: false, reason: '著作権者の許可なく使用すると著作権侵害になります' },
      { id: 'bgm3', label: '自作BGM', ok: true, reason: '自分で作った音楽は自由に使えます' },
    ],
  },
  {
    id: 'image',
    category: 'サムネイル画像',
    icon: <Image className="w-4 h-4" />,
    choices: [
      { id: 'img1', label: '自分で撮影した写真', ok: true, reason: '撮影者に著作権があり自由に使えます' },
      { id: 'img2', label: '映画のスクリーンショット', ok: false, reason: '映画の著作権者の許可が必要です' },
      { id: 'img3', label: 'フリー素材（商用OK）', ok: true, reason: 'ライセンスに従えば使用可能です' },
    ],
  },
  {
    id: 'font',
    category: 'フォント',
    icon: <Type className="w-4 h-4" />,
    choices: [
      { id: 'fnt1', label: 'オープンソースフォント（SIL OFL）', ok: true, reason: '商用・非商用を問わず自由に使えます' },
      { id: 'fnt2', label: '有料フォント（ライセンス未取得）', ok: false, reason: 'フォントにも著作権があります。ライセンス取得が必要です' },
      { id: 'fnt3', label: 'Google フォント', ok: true, reason: 'ほとんどのGoogleフォントはOFLで無料利用可能です' },
    ],
  },
  {
    id: 'sfx',
    category: '効果音',
    icon: <Volume2 className="w-4 h-4" />,
    choices: [
      { id: 'sfx1', label: '自作効果音', ok: true, reason: '自分で制作した音源は自由に使えます' },
      { id: 'sfx2', label: 'ゲームの効果音（無断使用）', ok: false, reason: 'ゲームの効果音は著作権で保護されています' },
      { id: 'sfx3', label: 'フリー効果音サイトの素材', ok: true, reason: 'ライセンスに従って使用すれば問題ありません' },
    ],
  },
];

export function VideoRoom() {
  const { state, addItem, clearRoom, unlockRooms, addScore, addFlame, addNotification } = useGame();
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const isCleared = state.clearedRooms.includes('video');

  const allSelected = VIDEO_COMPONENTS.every(c => selections[c.id]);

  function handleSelect(componentId: string, choiceId: string) {
    if (submitted) return;
    setSelections(prev => ({ ...prev, [componentId]: choiceId }));
  }

  function handlePublish() {
    if (!allSelected || submitted) return;
    setSubmitted(true);

    const newResults: Record<string, boolean> = {};
    let correctCount = 0;

    VIDEO_COMPONENTS.forEach(comp => {
      const selectedChoiceId = selections[comp.id];
      const choice = comp.choices.find(c => c.id === selectedChoiceId);
      const correct = choice?.ok ?? false;
      newResults[comp.id] = correct;
      if (correct) correctCount++;
    });

    setResults(newResults);

    if (correctCount === 4) {
      addScore(300);
      addItem('broadcast_license');
      clearRoom('video');
      unlockRooms(['library']);
      addNotification({ type: 'success', title: 'Perfect! 動画公開成功！', message: '配信者ライセンスを入手！図書館が解放された！ +300pts' });
    } else if (correctCount === 3) {
      addFlame(20);
      addNotification({ type: 'warning', title: '⚠ 著作権侵害通知が届きました', message: `${4 - correctCount}つの素材に問題があります。もう一度確認してください。` });
      setTimeout(() => { setSubmitted(false); setSelections({}); setResults({}); }, 3000);
    } else {
      addFlame(35);
      addNotification({ type: 'fire', title: '🔥 炎上！動画が削除されました', message: '著作権侵害素材が多すぎます！やり直してください。' });
      setTimeout(() => { setSubmitted(false); setSelections({}); setResults({}); }, 3000);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
        <h2 className="text-xl font-mono font-bold text-red-400 mb-1">動画配信の部屋</h2>
        <p className="text-sm text-gray-400">YouTubeスタイルの動画を制作して公開しよう。著作権的にOKな素材のみを選べ。</p>
      </motion.div>

      {/* Video editor interface */}
      <div className="bg-gray-950/80 border border-gray-700/50 rounded-xl overflow-hidden mb-5">
        <div className="bg-gray-900 border-b border-gray-700/50 px-4 py-2 flex items-center gap-2">
          <Play className="w-4 h-4 text-red-500" />
          <span className="text-sm font-mono text-gray-300">動画プロジェクト - 未公開</span>
          <div className="ml-auto flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <div className="w-2 h-2 rounded-full bg-green-500" />
          </div>
        </div>

        <div className="p-4 space-y-4">
          {VIDEO_COMPONENTS.map((comp, i) => (
            <motion.div
              key={comp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border border-gray-700/50 rounded-lg p-3"
              data-testid={`video-component-${comp.id}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="text-gray-400">{comp.icon}</div>
                <span className="text-sm font-mono font-bold text-gray-200">{comp.category}</span>
                {submitted && (
                  results[comp.id]
                    ? <CheckCircle className="w-4 h-4 text-green-400 ml-auto" />
                    : <XCircle className="w-4 h-4 text-red-400 ml-auto" />
                )}
              </div>
              <div className="grid grid-cols-1 gap-2">
                {comp.choices.map(choice => {
                  const isSelected = selections[comp.id] === choice.id;
                  return (
                    <button
                      key={choice.id}
                      onClick={() => handleSelect(comp.id, choice.id)}
                      className={`text-left text-xs font-mono px-3 py-2 rounded border transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-950/50 text-blue-300'
                          : 'border-gray-700 hover:border-gray-500 text-gray-400'
                      } ${submitted && isSelected && !results[comp.id] ? 'border-red-500 bg-red-950/30' : ''}
                        ${submitted && isSelected && results[comp.id] ? 'border-green-500 bg-green-950/30' : ''}`}
                      disabled={submitted}
                      data-testid={`video-choice-${choice.id}`}
                    >
                      {isSelected ? '▶ ' : '○ '}{choice.label}
                      {submitted && isSelected && (
                        <span className={`block mt-1 text-xs ${results[comp.id] ? 'text-green-400' : 'text-red-400'}`}>
                          → {choice.reason}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {!isCleared && (
          <motion.div className="text-center">
            <button
              onClick={handlePublish}
              disabled={!allSelected || submitted}
              className={`font-mono font-bold py-3 px-8 rounded-lg transition-all ${
                allSelected && !submitted
                  ? 'bg-red-600 hover:bg-red-500 text-white'
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }`}
              data-testid="video-publish-btn"
            >
              {submitted ? '処理中...' : '動画を公開する'}
            </button>
            {!allSelected && <p className="text-xs text-gray-500 mt-2 font-mono">すべての素材を選択してください</p>}
          </motion.div>
        )}
        {isCleared && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            <p className="text-green-400 font-mono text-sm">クリア済み！配信者ライセンスは入手済みです。</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
