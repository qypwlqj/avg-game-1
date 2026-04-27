import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { achievements } from '../data/achievements';

export function AchievementToast() {
  const popup = useGameStore(s => s.achievementPopup);
  const dismiss = useGameStore(s => s.dismissAchievement);

  useEffect(() => {
    if (!popup) return;
    const t = setTimeout(dismiss, 3000);
    return () => clearTimeout(t);
  }, [popup, dismiss]);

  const meta = popup ? achievements[popup.id as keyof typeof achievements] : null;

  return (
    <AnimatePresence>
      {popup && meta && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="absolute top-16 right-4 z-70 px-6 py-4 rounded-sm shadow-xl"
          style={{
            background: 'rgba(139,115,85,0.15)',
            border: '1px solid rgba(139,115,85,0.5)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div className="text-[#8B7355] text-xs tracking-wider">成就解锁</div>
          <div className="text-[#e0d8cc] text-lg font-bold mt-1">{meta.name}</div>
          <div className="text-[#e0d8cc]/60 text-sm mt-1">{meta.desc}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
