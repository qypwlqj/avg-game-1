import { useState } from 'react';
import { Backlog } from './Backlog';
import { SaveMenu } from './SaveMenu';
import { Settings } from './Settings';

type Panel = 'backlog' | 'save' | 'load' | 'settings' | null;

export function UIOverlay() {
  const [panel, setPanel] = useState<Panel>(null);

  return (
    <>
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <Btn onClick={() => setPanel('backlog')}>历史</Btn>
        <Btn onClick={() => setPanel('save')}>存档</Btn>
        <Btn onClick={() => setPanel('load')}>读档</Btn>
        <Btn onClick={() => setPanel('settings')}>设置</Btn>
      </div>

      {panel === 'backlog' && <Backlog onClose={() => setPanel(null)} />}
      {panel === 'save' && <SaveMenu mode="save" onClose={() => setPanel(null)} />}
      {panel === 'load' && <SaveMenu mode="load" onClose={() => setPanel(null)} />}
      {panel === 'settings' && <Settings onClose={() => setPanel(null)} />}
    </>
  );
}

function Btn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1 text-[#e0d8cc]/70 hover:text-[#e0d8cc] hover:bg-[#8B7355]/20 rounded text-sm transition-colors"
      style={{ background: 'rgba(0,0,0,0.5)' }}
    >
      {children}
    </button>
  );
}
