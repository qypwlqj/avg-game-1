import { useState, useEffect } from 'react';
import { Stage } from './components/Stage';
import { TitleScreen } from './components/TitleScreen';
import { useGameStore } from './store/gameStore';

export default function App() {
  const [started, setStarted] = useState(false);
  const advance = useGameStore(s => s.advance);
  const pendingChoice = useGameStore(s => s.stage.pendingChoice);

  useEffect(() => {
    if (!started) return;
    const onKey = (e: KeyboardEvent) => {
      if (pendingChoice) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [started, pendingChoice, advance]);

  if (!started) return <TitleScreen onStart={() => setStarted(true)} />;
  return <Stage />;
}
