import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { setVolumes } from '../engine/audio';

export type SkipMode = 'read-only' | 'all';

interface Settings {
  textSpeed: number;
  autoDelay: number;
  bgmVolume: number;
  seVolume: number;
  voiceVolume: number;
  skipMode: SkipMode;

  setTextSpeed: (n: number) => void;
  setAutoDelay: (n: number) => void;
  setBgmVolume: (n: number) => void;
  setSeVolume: (n: number) => void;
  setVoiceVolume: (n: number) => void;
  setSkipMode: (m: SkipMode) => void;
  reset: () => void;
}

const defaults = {
  textSpeed: 40,
  autoDelay: 3,
  bgmVolume: 0.7,
  seVolume: 0.8,
  voiceVolume: 1.0,
  skipMode: 'read-only' as SkipMode,
};

export const useSettings = create<Settings>()(persist(
  (set) => ({
    ...defaults,
    setTextSpeed: (n) => set({ textSpeed: n }),
    setAutoDelay: (n) => set({ autoDelay: n }),
    setBgmVolume: (n) => {
      set({ bgmVolume: n });
      setVolumes({ bgm: n });
    },
    setSeVolume: (n) => {
      set({ seVolume: n });
      setVolumes({ se: n });
    },
    setVoiceVolume: (n) => {
      set({ voiceVolume: n });
      setVolumes({ voice: n });
    },
    setSkipMode: (m) => set({ skipMode: m }),
    reset: () => set({ ...defaults }),
  }),
  {
    name: 'abyss-echo:settings:v1',
    onRehydrateStorage: () => (state) => {
      if (state) {
        setVolumes({
          bgm: state.bgmVolume,
          se: state.seVolume,
          voice: state.voiceVolume,
        });
      }
    },
  },
));
