import { useGameStore } from '../store/gameStore';
import { characters } from '../data/characters';
import type { CharacterId } from '../data/characters';

export function Backlog({ onClose }: { onClose: () => void }) {
  const history = useGameStore(s => s.history);

  return (
    <div
      className="absolute inset-0 z-60 p-8 overflow-y-auto"
      style={{ background: 'rgba(5,3,2,0.92)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div className="max-w-3xl mx-auto space-y-4" onClick={e => e.stopPropagation()}>
        <h2 className="text-[#8B7355] text-xl mb-4 tracking-wider">历史对话</h2>
        {[...history].reverse().map((h, i) => {
          const meta = h.charaId ? characters[h.charaId as CharacterId] : null;
          return (
            <div key={i} className="pb-3 border-b border-[#8B7355]/15">
              {meta && (
                <div className="font-bold mb-1 text-sm" style={{ color: meta.nameColor }}>
                  {meta.name}
                </div>
              )}
              <p className="text-[#e0d8cc]/90 text-sm">{h.text}</p>
            </div>
          );
        })}
        <button
          onClick={onClose}
          className="mt-4 px-4 py-2 text-[#8B7355] rounded-sm text-sm"
          style={{ background: 'rgba(139,115,85,0.15)', border: '1px solid rgba(139,115,85,0.3)' }}
        >
          关闭
        </button>
      </div>
    </div>
  );
}
