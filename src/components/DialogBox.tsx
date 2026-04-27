import { useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { useSettings } from '../store/settingsStore';
import { characters } from '../data/characters';

export function DialogBox() {
  const line = useGameStore(s => s.stage.currentLine);
  const pendingChoice = useGameStore(s => s.stage.pendingChoice);
  const advance = useGameStore(s => s.advance);
  const speed = useSettings(s => s.textSpeed);

  const [shown, setShown] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!line) return;
    if (speed === 0) {
      setShown(line.text);
      setDone(true);
      return;
    }
    setShown('');
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setShown(line.text.slice(0, i));
      if (i >= line.text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [line, speed]);

  if (!line || pendingChoice) return null;

  const onClick = () => {
    if (!done) {
      setShown(line.text);
      setDone(true);
    } else {
      advance();
    }
  };

  const charaMeta = line.charaId ? characters[line.charaId as keyof typeof characters] : null;

  return (
    <div
      onClick={onClick}
      className="absolute bottom-0 left-0 right-0 z-30 min-h-[26%] cursor-pointer"
    >
      <div className="mx-auto max-w-5xl px-10 py-6 pb-8"
        style={{
          background: 'linear-gradient(to top, rgba(10,8,6,0.92) 60%, rgba(10,8,6,0.75) 85%, transparent)',
          backdropFilter: 'blur(4px)',
        }}
      >
        {charaMeta && (
          <div
            className="inline-block text-base font-bold mb-2 px-4 py-1 rounded-sm"
            style={{
              color: charaMeta.nameColor,
              background: 'rgba(0,0,0,0.6)',
              borderLeft: `3px solid ${charaMeta.nameColor}`,
            }}
          >
            {charaMeta.name}
          </div>
        )}
        <p className={`text-lg leading-relaxed tracking-wide ${
          line.inner ? 'italic text-neutral-400' : 'text-[#e0d8cc]'
        }`}>
          {line.inner && '（'}
          {shown}
          {line.inner && done && '）'}
        </p>
        {done && (
          <span className="absolute bottom-4 right-8 text-[#8B7355]/60 text-sm animate-pulse">
            ▼
          </span>
        )}
      </div>
    </div>
  );
}
