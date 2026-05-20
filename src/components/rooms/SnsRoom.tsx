import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/store/gameStore";
import { Heart, MessageCircle, Share2, CheckCircle, XCircle, AlertCircle } from "lucide-react";

interface Post {
  id: string;
  username: string;
  handle: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  answer: 'セーフ' | 'グレー' | 'アウト';
  explanation: string;
  wrongExplanation: string;
}

const POSTS: Post[] = [
  {
    id: 'p1',
    username: 'クリエイターたろう',
    handle: '@taro_creator',
    avatar: 'T',
    content: 'フリー素材サイトの写真を使ってブログ記事を書いたよ！商用OKのCC0素材を使用。#ブログ #フリー素材',
    likes: 342,
    comments: 12,
    answer: 'セーフ',
    explanation: 'CC0素材は著作権放棄済みで自由に使用できます。適切な利用です！',
    wrongExplanation: 'CC0ライセンスの素材は制限なく使用できるためセーフです。',
  },
  {
    id: 'p2',
    username: 'インフルエンサーはなこ',
    handle: '@hanako_sns',
    avatar: 'H',
    content: 'このアーティストの新曲最高すぎ！フル音源はっとくね🎵 [音楽ファイル添付]',
    likes: 9821,
    comments: 445,
    answer: 'アウト',
    explanation: '音楽の著作権者の許可なくフル音源を公開するのは著作権侵害です！',
    wrongExplanation: '著作権者の許可なくフル音源を無断でシェアするのは完全にアウトです。',
  },
  {
    id: 'p3',
    username: '書評家けんじ',
    handle: '@kenji_books',
    avatar: 'K',
    content: '「著作権入門」（田中著、〇〇出版、p.42）より引用：「著作権は創作と同時に発生する」。この概念について考察してみた。',
    likes: 156,
    comments: 23,
    answer: 'グレー',
    explanation: '出典を明記した引用は基本的にOKですが、引用の量・目的・必然性によってはグレーになることも。主従関係が重要です。',
    wrongExplanation: '出典明記の引用は原則OKですが、引用の量や目的によってはグレーゾーンになります。',
  },
  {
    id: 'p4',
    username: 'フォトグラファーみき',
    handle: '@miki_photo',
    avatar: 'M',
    content: '今日撮った夕焼けの写真。一眼レフで初めてうまく撮れた気がする！📷 #写真好きと繋がりたい',
    likes: 2341,
    comments: 87,
    answer: 'セーフ',
    explanation: '自分で撮影した写真の投稿はまったく問題ありません。著作権はあなた自身にあります。',
    wrongExplanation: '自分で撮影した写真なので著作権はあなたにあります。自由に投稿できます。',
  },
  {
    id: 'p5',
    username: 'ゲーム実況しょうた',
    handle: '@shouta_game',
    avatar: 'S',
    content: '人気ゲームの神BGMをそのまま使って動画作ったよ！このゲームの音楽最高すぎ #ゲーム #BGM',
    likes: 5672,
    comments: 234,
    answer: 'アウト',
    explanation: 'ゲーム音楽を無断で動画BGMとして使用するのは著作権侵害です。ゲーム実況ガイドラインを確認しましょう。',
    wrongExplanation: 'ゲームBGMは著作権で保護されており、無断使用はアウトです。',
  },
  {
    id: 'p6',
    username: 'DTMerあいこ',
    handle: '@aiko_dtm',
    avatar: 'A',
    content: 'CC0ライセンスのフリー音楽を使った動画を投稿しました！クレジット表記は不要とのことでした。',
    likes: 891,
    comments: 34,
    answer: 'セーフ',
    explanation: 'CC0素材はパブリックドメインと同等で、クレジット不要・商用可です。適切な利用です！',
    wrongExplanation: 'CC0ライセンスは著作権放棄済みで、商用利用もクレジット表記も不要です。',
  },
];

type Judgment = 'セーフ' | 'グレー' | 'アウト';

export function SnsRoom() {
  const { state, addItem, clearRoom, unlockRooms, addScore, incrementCombo, resetCombo, addFlame, addNotification } = useGame();
  const [judgments, setJudgments] = useState<Record<string, { judgment: Judgment; correct: boolean | null }>>({});
  const [showExplanation, setShowExplanation] = useState<string | null>(null);
  const isCleared = state.clearedRooms.includes('sns');

  const allAnswered = POSTS.every(p => judgments[p.id]?.correct !== null && judgments[p.id]?.correct !== undefined);
  const correctCount = Object.values(judgments).filter(j => j.correct).length;

  function handleJudge(post: Post, judgment: Judgment) {
    if (judgments[post.id]) return;
    const correct = judgment === post.answer;
    setJudgments(prev => ({ ...prev, [post.id]: { judgment, correct } }));
    setShowExplanation(post.id);

    if (correct) {
      addScore(100 * Math.max(1, state.combo));
      incrementCombo();
      addNotification({ type: 'success', title: 'Perfect!', message: `+${100 * Math.max(1, state.combo)}pts — ${post.explanation}` });
    } else {
      resetCombo();
      addFlame(15);
      addNotification({ type: 'fire', title: '⚠ 著作権侵害の申し立てが届きました', message: post.wrongExplanation });
    }
  }

  function handleClear() {
    if (isCleared) return;
    if (correctCount >= 4) {
      addItem('citation_key');
      clearRoom('sns');
      unlockRooms(['library']);
      addScore(200);
      addNotification({ type: 'success', title: 'SNSの部屋クリア！', message: '引用の鍵を入手！図書館が解放された！' });
    } else {
      addNotification({ type: 'warning', title: '正解が足りません', message: `あと${4 - correctCount}問正解が必要です` });
    }
  }

  const btnBase = "px-3 py-1.5 text-xs font-mono font-bold rounded border transition-all";

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
        <h2 className="text-xl font-mono font-bold text-pink-400 mb-1">SNSの部屋</h2>
        <p className="text-sm text-gray-400">各投稿が著作権的に問題ないか判定せよ。4問以上正解で鍵を入手できる。</p>
        <div className="flex gap-4 mt-2 text-xs font-mono">
          <span className="text-green-400">正解: {correctCount}/{POSTS.length}</span>
          <span className="text-gray-500">必要: 4問以上</span>
        </div>
      </motion.div>

      <div className="space-y-4 mb-6">
        {POSTS.map((post, i) => {
          const result = judgments[post.id];
          const answered = !!result;
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`border rounded-xl p-4 bg-gray-900/60 backdrop-blur-sm transition-all ${
                answered
                  ? result.correct
                    ? 'border-green-600/60'
                    : 'border-red-600/60'
                  : 'border-gray-700/60 hover:border-pink-700/40'
              }`}
              data-testid={`sns-post-${post.id}`}
            >
              {/* Post header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-600 to-purple-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {post.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{post.username}</p>
                  <p className="text-xs text-gray-500">{post.handle}</p>
                </div>
                {answered && (
                  <div className="ml-auto">
                    {result.correct
                      ? <CheckCircle className="w-5 h-5 text-green-400" />
                      : <XCircle className="w-5 h-5 text-red-400" />
                    }
                  </div>
                )}
              </div>

              <p className="text-sm text-gray-200 mb-3">{post.content}</p>

              {/* Engagement */}
              <div className="flex gap-4 text-xs text-gray-500 mb-3">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {post.likes.toLocaleString()}</span>
                <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> {post.comments}</span>
                <span className="flex items-center gap-1"><Share2 className="w-3 h-3" /> シェア</span>
              </div>

              {/* Judgment buttons */}
              {!answered && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleJudge(post, 'セーフ')}
                    className={`${btnBase} border-green-700 text-green-400 hover:bg-green-900/30`}
                    data-testid={`judge-safe-${post.id}`}
                  >
                    セーフ
                  </button>
                  <button
                    onClick={() => handleJudge(post, 'グレー')}
                    className={`${btnBase} border-yellow-700 text-yellow-400 hover:bg-yellow-900/30`}
                    data-testid={`judge-gray-${post.id}`}
                  >
                    グレー
                  </button>
                  <button
                    onClick={() => handleJudge(post, 'アウト')}
                    className={`${btnBase} border-red-700 text-red-400 hover:bg-red-900/30`}
                    data-testid={`judge-out-${post.id}`}
                  >
                    アウト
                  </button>
                </div>
              )}

              {/* Explanation */}
              <AnimatePresence>
                {answered && showExplanation === post.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className={`mt-2 p-2 rounded text-xs ${result.correct ? 'bg-green-950/50 text-green-300' : 'bg-red-950/50 text-red-300'}`}
                  >
                    <span className="font-bold">正解: {post.answer}</span> — {post.explanation}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {allAnswered && !isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-sm font-mono mb-3">
            <span className={correctCount >= 4 ? 'text-green-400' : 'text-red-400'}>
              結果: {correctCount}/6問正解
            </span>
          </p>
          {correctCount >= 4 ? (
            <button
              onClick={handleClear}
              className="bg-pink-700 hover:bg-pink-600 text-white font-mono font-bold py-3 px-8 rounded-lg transition-all"
              data-testid="sns-clear-btn"
            >
              引用の鍵を入手する
            </button>
          ) : (
            <div className="flex items-center gap-2 justify-center text-yellow-400">
              <AlertCircle className="w-4 h-4" />
              <span className="font-mono text-sm">正解が足りない…知識を磨け</span>
            </div>
          )}
        </motion.div>
      )}
      {isCleared && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <p className="text-green-400 font-mono text-sm">クリア済み！引用の鍵は入手済みです。</p>
        </motion.div>
      )}
    </div>
  );
}
