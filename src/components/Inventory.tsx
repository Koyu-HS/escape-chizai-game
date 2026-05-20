import { useState } from "react";
import { useGame } from "@/store/gameStore";
import { ITEMS } from "@/data/items";
import { motion, AnimatePresence } from "framer-motion";
import { Package, X, Lightbulb, Gavel } from "lucide-react";

export function Inventory() {
  const { state, useHint, addNotification } = useGame();
  const [activeItem, setActiveItem] = useState<string | null>(null);

  function handleItemTap(id: string) {
    setActiveItem(prev => prev === id ? null : id);
  }

  function handleUseTablet() {
    if (!state.inventory.includes('tablet')) return;
    useHint();
    addNotification({
      type: 'info',
      title: '学習タブレット使用',
      message: 'ヒントを表示しました (-50pts)',
    });
    setActiveItem(null);
  }

  const activeItemData = activeItem ? ITEMS[activeItem as keyof typeof ITEMS] : null;

  return (
    <>
      {/* Item popup */}
      <AnimatePresence>
        {activeItem && activeItemData && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setActiveItem(null)}
            />
            {/* Popup */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="fixed bottom-16 left-4 right-4 z-50 max-w-sm mx-auto"
            >
              <div className="bg-gray-900 border border-blue-700/60 rounded-2xl p-4 shadow-xl shadow-blue-900/20">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{activeItemData.icon}</span>
                    <div>
                      <p className="font-mono font-bold text-white text-sm">{activeItemData.name}</p>
                      <p className="text-xs font-mono text-blue-400">{activeItemData.effect}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveItem(null)}
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed mb-3">
                  {activeItemData.description}
                </p>

                {/* Usage hint */}
                <div className="bg-black/40 rounded-lg px-3 py-2 flex items-center gap-2">
                  {activeItem === 'tablet' ? (
                    <>
                      <Lightbulb className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                      <p className="text-xs text-yellow-300 font-mono flex-1">右下の💡ボタンでヒントに使用 (-50pts)</p>
                      <button
                        onClick={handleUseTablet}
                        className="text-xs bg-yellow-700 hover:bg-yellow-600 text-white font-mono font-bold px-3 py-1 rounded-lg transition-all flex-shrink-0"
                        data-testid="inventory-use-tablet"
                      >
                        使う
                      </button>
                    </>
                  ) : (
                    <>
                      <Gavel className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                      <p className="text-xs text-purple-300 font-mono">最終法廷で証拠として提出する</p>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-t border-blue-900/50"
        data-testid="inventory-bar"
      >
        <div className="max-w-4xl mx-auto px-3 py-2 flex items-center gap-3">
          <div className="flex items-center gap-1 text-gray-500 flex-shrink-0">
            <Package className="w-3 h-3" />
            <span className="text-xs font-mono">アイテム</span>
          </div>

          <div className="flex gap-2 flex-wrap flex-1">
            <AnimatePresence>
              {state.inventory.map((id) => {
                const item = ITEMS[id];
                const isActive = activeItem === id;
                return (
                  <motion.button
                    key={id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    onClick={() => handleItemTap(id)}
                    className={`flex items-center gap-1.5 border rounded px-2 py-1 transition-all ${
                      isActive
                        ? 'bg-blue-700/60 border-blue-400 ring-1 ring-blue-400/50'
                        : 'bg-blue-950/60 border-blue-700/50 hover:border-blue-500'
                    }`}
                    title={`${item.name} — タップして詳細を見る`}
                    data-testid={`inventory-item-${id}`}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-xs font-mono text-blue-300 hidden sm:block">{item.name}</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
            {state.inventory.length === 0 && (
              <span className="text-xs text-gray-600 font-mono">まだアイテムがありません</span>
            )}
          </div>

          <div className="text-xs font-mono text-gray-600 flex-shrink-0">{state.inventory.length}/7</div>
        </div>
      </div>
    </>
  );
}
