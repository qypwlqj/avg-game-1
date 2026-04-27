import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';

export function Choices() {
  const choice = useGameStore(s => s.stage.pendingChoice);
  const choose = useGameStore(s => s.choose);
  const flags = useGameStore(s => s.flags);

  if (!choice) return null;

  const visible = choice.options.filter(o => !o.ifFlag || !!flags[o.ifFlag]);

  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-black/70 backdrop-blur-sm">
      {visible.map((opt, i) => (
        <motion.button
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          onClick={() => choose(i)}
          className="min-w-[55%] max-w-[75%] px-8 py-4 text-left text-[#e0d8cc] text-lg rounded-sm transition-all duration-200"
          style={{
            background: 'rgba(139,115,85,0.12)',
            border: '1px solid rgba(139,115,85,0.4)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(139,115,85,0.25)';
            e.currentTarget.style.borderColor = 'rgba(139,115,85,0.7)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(139,115,85,0.12)';
            e.currentTarget.style.borderColor = 'rgba(139,115,85,0.4)';
          }}
        >
          {opt.text}
        </motion.button>
      ))}
    </div>
  );
}
