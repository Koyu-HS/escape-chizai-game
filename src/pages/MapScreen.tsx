import { motion } from "framer-motion";
import { useGame, RoomId } from "@/store/gameStore";
import { ROOMS } from "@/data/rooms";
import { Lock, CheckCircle, MapPin } from "lucide-react";

const GRID_ROOMS: { roomId: RoomId; col: number; row: number }[] = [
  { roomId: 'courtroom', col: 2, row: 0 },
  { roomId: 'patent', col: 1, row: 1 },
  { roomId: 'trademark', col: 3, row: 1 },
  { roomId: 'sns', col: 1, row: 2 },
  { roomId: 'library', col: 2, row: 2 },
  { roomId: 'video', col: 3, row: 2 },
  { roomId: 'ai_lab', col: 4, row: 2 },
  { roomId: 'entrance', col: 2, row: 3 },
];

const ROOM_COLORS: Record<RoomId, string> = {
  entrance: 'border-blue-600/70 bg-blue-950/40',
  sns: 'border-pink-600/70 bg-pink-950/40',
  video: 'border-red-600/70 bg-red-950/40',
  ai_lab: 'border-green-600/70 bg-green-950/40',
  library: 'border-yellow-600/70 bg-yellow-950/40',
  patent: 'border-cyan-600/70 bg-cyan-950/40',
  trademark: 'border-amber-600/70 bg-amber-950/40',
  courtroom: 'border-purple-600/70 bg-purple-950/40',
};

export function MapScreen() {
  const { state, navigateToRoom } = useGame();

  return (
    <div className="min-h-screen bg-black pt-16 pb-20 flex flex-col items-center justify-center px-4" data-testid="map-screen">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(hsl(217 91% 60% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(217 91% 60% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-mono font-bold text-blue-400">知財の館 — マップ</h2>
        </div>

        {/* 5-column grid */}
        <div
          className="grid gap-3 mx-auto"
          style={{ gridTemplateColumns: 'repeat(5, 1fr)', gridTemplateRows: 'repeat(4, auto)' }}
        >
          {/* Empty cells placeholder */}
          {Array.from({ length: 20 }).map((_, idx) => {
            const col = (idx % 5) + 1;
            const row = Math.floor(idx / 5);
            const roomEntry = GRID_ROOMS.find(r => r.col === col && r.row === row);

            if (!roomEntry) {
              return <div key={idx} className="h-20" />;
            }

            const roomId = roomEntry.roomId;
            const room = ROOMS[roomId];
            const isUnlocked = state.unlockedRooms.includes(roomId);
            const isCleared = state.clearedRooms.includes(roomId);
            const isCurrent = state.currentRoom === roomId;

            return (
              <motion.button
                key={roomId}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => isUnlocked && navigateToRoom(roomId)}
                disabled={!isUnlocked}
                className={`h-20 border-2 rounded-xl p-2 text-center transition-all relative overflow-hidden ${
                  isUnlocked
                    ? `${ROOM_COLORS[roomId]} hover:brightness-125 cursor-pointer`
                    : 'border-gray-800/50 bg-gray-950/20 cursor-not-allowed opacity-40'
                } ${isCurrent ? 'ring-2 ring-white/40 animate-pulse' : ''}`}
                data-testid={`map-room-${roomId}`}
              >
                {isCleared && (
                  <CheckCircle className="absolute top-1.5 right-1.5 w-3.5 h-3.5 text-green-400" />
                )}
                {!isUnlocked && (
                  <Lock className="absolute top-1.5 right-1.5 w-3.5 h-3.5 text-gray-600" />
                )}
                {isCurrent && (
                  <div className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-white animate-ping" />
                )}
                <p className="text-xs font-mono font-bold text-white leading-tight mt-1">
                  {room.shortName}
                </p>
                <p className="text-xs text-gray-400 mt-0.5 leading-tight truncate">{room.theme}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-6 justify-center text-xs font-mono text-gray-500">
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border border-green-600 bg-green-950/40" />
            クリア済み
          </span>
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border border-blue-600 bg-blue-950/40" />
            未クリア
          </span>
          <span className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border border-gray-700 bg-gray-950/20" />
            ロック中
          </span>
        </div>
      </div>
    </div>
  );
}
