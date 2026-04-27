import { useSettings } from '../store/settingsStore';

export function Settings({ onClose }: { onClose: () => void }) {
  const s = useSettings();

  return (
    <div
      className="absolute inset-0 z-60 p-8"
      style={{ background: 'rgba(5,3,2,0.92)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="max-w-xl mx-auto space-y-6 p-8 rounded-sm"
        style={{ background: 'rgba(10,8,6,0.8)', border: '1px solid rgba(139,115,85,0.2)' }}
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-[#8B7355] text-xl mb-4 tracking-wider">设置</h2>

        <Slider label="文字速度（毫秒/字，0 = 瞬显）"
          min={0} max={100} step={5}
          value={s.textSpeed} onChange={s.setTextSpeed} />

        <Slider label="自动播放间隔（秒）"
          min={1} max={6} step={0.5}
          value={s.autoDelay} onChange={s.setAutoDelay} />

        <Slider label="BGM 音量"
          min={0} max={1} step={0.05}
          value={s.bgmVolume} onChange={s.setBgmVolume} />

        <Slider label="SE 音量"
          min={0} max={1} step={0.05}
          value={s.seVolume} onChange={s.setSeVolume} />

        <Slider label="语音音量"
          min={0} max={1} step={0.05}
          value={s.voiceVolume} onChange={s.setVoiceVolume} />

        <div>
          <label className="text-[#e0d8cc]/80 block mb-2 text-sm">跳过模式</label>
          <div className="flex gap-2">
            <ModeBtn active={s.skipMode === 'read-only'} onClick={() => s.setSkipMode('read-only')}>
              只跳已读
            </ModeBtn>
            <ModeBtn active={s.skipMode === 'all'} onClick={() => s.setSkipMode('all')}>
              全部跳过
            </ModeBtn>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <button onClick={s.reset}
            className="px-4 py-2 text-[#8B7355] rounded-sm text-sm"
            style={{ background: 'rgba(139,115,85,0.1)', border: '1px solid rgba(139,115,85,0.2)' }}
          >
            重置
          </button>
          <button onClick={onClose}
            className="px-4 py-2 text-[#e0d8cc] rounded-sm text-sm ml-auto"
            style={{ background: 'rgba(139,115,85,0.2)', border: '1px solid rgba(139,115,85,0.3)' }}
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label, value, min, max, step, onChange,
}: {
  label: string;
  value: number;
  min: number; max: number; step: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <label className="text-[#e0d8cc]/80 block mb-2 text-sm">
        {label} <span className="opacity-50">{value}</span>
      </label>
      <input
        type="range"
        min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        className="w-full"
      />
    </div>
  );
}

function ModeBtn({ active, onClick, children }: {
  active: boolean; onClick: () => void; children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-sm text-sm transition-colors"
      style={{
        background: active ? 'rgba(139,115,85,0.25)' : 'rgba(139,115,85,0.06)',
        color: active ? '#e0d8cc' : 'rgba(224,216,204,0.4)',
        border: `1px solid ${active ? 'rgba(139,115,85,0.5)' : 'rgba(139,115,85,0.15)'}`,
      }}
    >
      {children}
    </button>
  );
}
