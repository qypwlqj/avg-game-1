import { useEffect, useState } from 'react';
import { SAVE_SLOTS, listSaves } from '../engine/save';
import { useGameStore } from '../store/gameStore';
import type { SaveData } from '../engine/types';

interface Props {
  mode: 'save' | 'load';
  onClose: () => void;
}

export function SaveMenu({ mode, onClose }: Props) {
  const [slots, setSlots] = useState<Array<SaveData | null>>(listSaves());
  const saveToSlotAction = useGameStore(s => s.saveToSlotAction);
  const loadFromSlot = useGameStore(s => s.loadFromSlot);

  useEffect(() => setSlots(listSaves()), []);

  const handleClick = (i: number) => {
    if (mode === 'save') {
      if (slots[i] && !confirm('覆盖这个存档？')) return;
      saveToSlotAction(i);
      setSlots(listSaves());
    } else {
      if (!slots[i]) return;
      if (!confirm('读取这个存档？当前进度将丢失。')) return;
      loadFromSlot(i);
      onClose();
    }
  };

  return (
    <div
      className="absolute inset-0 z-60 p-8 overflow-y-auto"
      style={{ background: 'rgba(5,3,2,0.92)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div className="max-w-5xl mx-auto" onClick={e => e.stopPropagation()}>
        <h2 className="text-[#8B7355] text-xl mb-6 tracking-wider">{mode === 'save' ? '存档' : '读档'}</h2>
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: SAVE_SLOTS }).map((_, i) => {
            const slot = slots[i];
            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className="aspect-video rounded-sm overflow-hidden relative text-left transition-all duration-200"
                style={{
                  background: 'rgba(139,115,85,0.06)',
                  border: '1px solid rgba(139,115,85,0.2)',
                }}
              >
                {slot ? (
                  <>
                    {slot.thumbnail && (
                      <img src={slot.thumbnail} className="w-full h-full object-cover opacity-60" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2 text-[#e0d8cc] text-sm">
                      <div className="font-bold">{slot.chapterTitle}</div>
                      <div className="text-xs opacity-50">
                        {new Date(slot.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#8B7355]/30 text-sm">
                    {mode === 'save' ? '[ 空 — 点击存档 ]' : '[ 空 ]'}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 text-[#8B7355] rounded-sm text-sm"
          style={{ background: 'rgba(139,115,85,0.15)', border: '1px solid rgba(139,115,85,0.3)' }}
        >
          关闭
        </button>
      </div>
    </div>
  );
}
