import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';

export function CG() {
  const cg = useGameStore(s => s.stage.cg);
  return (
    <AnimatePresence>
      {cg && (
        <motion.img
          key={cg}
          src={`/assets/cg/${cg}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 z-20 w-full h-full object-contain bg-black"
          draggable={false}
        />
      )}
    </AnimatePresence>
  );
}
