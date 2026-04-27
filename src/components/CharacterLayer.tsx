import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import type { CharPosition } from '../engine/types';

const POS_STYLES: Record<CharPosition, string> = {
  left: 'left-[10%]',
  center: 'left-1/2 -translate-x-1/2',
  right: 'right-[10%]',
};

export function CharacterLayer() {
  const chars = useGameStore(s => s.stage.chars);
  const activeSpeaker = useGameStore(s => s.stage.currentLine?.charaId);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {Object.entries(chars).map(([id, { pose, pos }]) => {
        const isActive = activeSpeaker === id;
        return (
          <motion.img
            key={id}
            src={`/assets/chara/${id}/${pose}.svg`}
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: isActive ? 1.02 : 1,
              filter: isActive || !activeSpeaker ? 'brightness(1)' : 'brightness(0.6)',
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`absolute bottom-0 h-[85%] ${POS_STYLES[pos]}`}
            draggable={false}
          />
        );
      })}
    </div>
  );
}
