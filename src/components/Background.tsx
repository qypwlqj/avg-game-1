import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { bgImageUrlCandidates } from '../engine/bgAssets';

export function Background() {
  const bg = useGameStore(s => s.stage.bg);
  const candidates = useMemo(
    () => (bg ? bgImageUrlCandidates(bg) : []),
    [bg],
  );
  const [cIdx, setCIdx] = useState(0);

  useEffect(() => {
    setCIdx(0);
  }, [bg]);

  const src = candidates[cIdx] ?? '';

  return (
    <div className="absolute inset-0 z-0">
      <AnimatePresence>
        {bg && (
          <motion.img
            key={bg}
            src={src}
            onError={() => {
              setCIdx((i) => (i + 1 < candidates.length ? i + 1 : i));
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none" style={{
        boxShadow: 'inset 0 0 150px rgba(0,0,0,0.5)',
      }} />
    </div>
  );
}
