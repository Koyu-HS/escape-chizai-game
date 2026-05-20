import { motion, AnimatePresence } from "framer-motion";
import { useGame, RoomId } from "@/store/gameStore";
import { GameHUD } from "@/components/GameHUD";
import { Inventory } from "@/components/Inventory";
import { NotificationSystem } from "@/components/NotificationSystem";
import { Entrance } from "@/components/rooms/Entrance";
import { SnsRoom } from "@/components/rooms/SnsRoom";
import { VideoRoom } from "@/components/rooms/VideoRoom";
import { AiLabRoom } from "@/components/rooms/AiLabRoom";
import { LibraryRoom } from "@/components/rooms/LibraryRoom";
import { PatentRoom } from "@/components/rooms/PatentRoom";
import { TrademarkRoom } from "@/components/rooms/TrademarkRoom";
import { CourtroomRoom } from "@/components/rooms/CourtroomRoom";
import { useLocation } from "wouter";
import { Map, Lightbulb } from "lucide-react";
import { ITEMS } from "@/data/items";

function RoomContent({ roomId }: { roomId: RoomId }) {
  switch (roomId) {
    case 'entrance': return <Entrance />;
    case 'sns': return <SnsRoom />;
    case 'video': return <VideoRoom />;
    case 'ai_lab': return <AiLabRoom />;
    case 'library': return <LibraryRoom />;
    case 'patent': return <PatentRoom />;
    case 'trademark': return <TrademarkRoom />;
    case 'courtroom': return <CourtroomRoom />;
    default: return <div className="text-gray-400 text-center py-20 font-mono">部屋が見つかりません</div>;
  }
}

export function GameScreen() {
  const { state, useHint, addNotification } = useGame();
  const [, setLocation] = useLocation();

  function handleHint() {
    if (!state.inventory.includes('tablet')) {
      addNotification({ type: 'info', title: 'ヒント使用不可', message: '学習タブレットを入手してから使用できます' });
      return;
    }
    useHint();
    const hints: Record<RoomId, string> = {
      entrance: 'ヒント: 4枚のカードをすべてタップして読もう',
      sns: 'ヒント: CC0とAll Rights Reservedの違いを確認せよ。出典明記は引用の条件の一つ。',
      video: 'ヒント: 自作・CC0・オープンソース素材はOK。有名楽曲・無断フォント・ゲーム音源はNG。',
      ai_lab: 'ヒント: 商用利用の可否はサービスの利用規約を確認。実在人物のAI画像は肖像権問題あり。',
      library: 'ヒント: All Rights Reservedは使用不可。CC BY-NCは非商用(文化祭)ならOK。',
      patent: 'ヒント: 新アイデア（体温センサー、避難誘導）のみを選ぶと新発明になる。',
      trademark: 'ヒント: よく似たロゴ・無許可キャラ・消費者を混同させるデザインは違反。',
      courtroom: 'ヒント: 管理人の主張を論破するのに必要なアイテムは何か？主張の内容から推測せよ。',
    };
    addNotification({ type: 'info', title: '学習タブレット使用', message: hints[state.currentRoom] || 'この部屋には固有のヒントはありません' });
  }

  return (
    <div className="min-h-screen bg-black" data-testid="game-screen">
      <GameHUD />

      <div className="pt-14 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentRoom}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
          >
            <RoomContent roomId={state.currentRoom} />
          </motion.div>
        </AnimatePresence>
      </div>

      <Inventory />
      <NotificationSystem />

      {/* Map & Hint FABs */}
      <div className="fixed bottom-16 right-4 z-50 flex flex-col gap-2">
        <button
          onClick={handleHint}
          className="w-10 h-10 rounded-full bg-yellow-800/80 border border-yellow-700/50 flex items-center justify-center hover:bg-yellow-700 transition-all"
          title="ヒント (-50pts)"
          data-testid="hint-btn"
        >
          <Lightbulb className="w-4 h-4 text-yellow-300" />
        </button>
        <button
          onClick={() => setLocation("/map")}
          className="w-10 h-10 rounded-full bg-blue-900/80 border border-blue-700/50 flex items-center justify-center hover:bg-blue-800 transition-all"
          title="マップ"
          data-testid="map-btn"
        >
          <Map className="w-4 h-4 text-blue-300" />
        </button>
      </div>
    </div>
  );
}
