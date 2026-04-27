import { useGameStore } from '../store/gameStore';
import { loadAuto } from '../engine/save';
import { chapterOrder } from '../data/scripts';

export function TitleScreen({ onStart }: { onStart: () => void }) {
  const startChapter = useGameStore(s => s.startChapter);
  const loadAutoSave = useGameStore(s => s.loadAutoSave);
  const hasAutoSave = !!loadAuto();

  return (
    <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center">
      <div className="absolute inset-0 opacity-20"
        style={{
          background: 'radial-gradient(ellipse at 50% 80%, #1a3c34 0%, #0a0806 70%)',
        }}
      />
      <div className="relative text-center space-y-6">
        <div className="mb-2">
          <div className="text-sm tracking-[0.5em] text-[#8B7355]/70 mb-4">ABYSS ECHO</div>
          <h1 className="text-7xl text-[#e0d8cc] font-bold tracking-widest drop-shadow-2xl"
            style={{ fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif' }}
          >
            渊 响
          </h1>
          <div className="w-32 h-px bg-[#8B7355]/40 mx-auto mt-4" />
        </div>
        <div className="flex flex-col gap-3 mt-16">
          <TitleBtn onClick={() => { startChapter(chapterOrder[0]); onStart(); }}>
            开始游戏
          </TitleBtn>
          {hasAutoSave && (
            <TitleBtn onClick={() => { loadAutoSave(); onStart(); }}>
              继续游戏
            </TitleBtn>
          )}
        </div>
        <p className="text-[#8B7355]/40 text-xs mt-12 tracking-wider">
          "所有的沉默都有回声"
        </p>
      </div>
    </div>
  );
}

function TitleBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="px-14 py-3 text-[#e0d8cc] text-base rounded-sm transition-all duration-200 tracking-wider"
      style={{
        background: 'rgba(139,115,85,0.08)',
        border: '1px solid rgba(139,115,85,0.3)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(139,115,85,0.2)';
        e.currentTarget.style.borderColor = 'rgba(139,115,85,0.6)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(139,115,85,0.08)';
        e.currentTarget.style.borderColor = 'rgba(139,115,85,0.3)';
      }}
    >
      {children}
    </button>
  );
}
