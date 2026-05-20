import { AnimatePresence, motion } from "framer-motion";
import { useGame, Notification } from "@/store/gameStore";
import { AlertTriangle, CheckCircle, Info, Flame } from "lucide-react";

const iconMap = {
  warning: <AlertTriangle className="w-4 h-4 text-yellow-400" />,
  success: <CheckCircle className="w-4 h-4 text-green-400" />,
  info: <Info className="w-4 h-4 text-blue-400" />,
  fire: <Flame className="w-4 h-4 text-orange-500" />,
};

const colorMap = {
  warning: "border-yellow-500/50 bg-yellow-900/30",
  success: "border-green-500/50 bg-green-900/30",
  info: "border-blue-500/50 bg-blue-900/30",
  fire: "border-orange-500/50 bg-orange-900/30",
};

function NotificationCard({ n }: { n: Notification }) {
  return (
    <motion.div
      initial={{ x: 320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 320, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`border ${colorMap[n.type]} backdrop-blur-md rounded-lg p-3 w-72 shadow-lg`}
      data-testid={`notification-${n.id}`}
    >
      <div className="flex items-start gap-2">
        <div className="mt-0.5 flex-shrink-0">{iconMap[n.type]}</div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold text-white font-mono truncate">{n.title}</p>
          <p className="text-xs text-gray-300 mt-0.5">{n.message}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function NotificationSystem() {
  const { notifications } = useGame();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <NotificationCard key={n.id} n={n} />
        ))}
      </AnimatePresence>
    </div>
  );
}
