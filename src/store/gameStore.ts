import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Engine } from '../engine/engine';
import { parse } from '../engine/parser';
import { preloadNext } from '../engine/preload';
import { playBgm, stopBgm, playSe } from '../engine/audio';
import {
  autoSave, loadAuto, saveToSlot, loadSlot,
  unlockAchievement as persistAchievement,
  markLineRead,
} from '../engine/save';
import type { Chapter, SaveData, StageState, HistoryEntry } from '../engine/types';
import { scripts } from '../data/scripts';

let engineRef: Engine | null = null;
let chapterRef: Chapter | null = null;

interface GameState {
  stage: StageState;
  history: HistoryEntry[];
  flags: Record<string, any>;
  achievementPopup: { id: string; name: string } | null;

  startChapter: (chapterId: string, save?: SaveData) => void;
  advance: () => void;
  choose: (index: number) => void;
  loadFromSlot: (slot: number) => void;
  saveToSlotAction: (slot: number, thumbnail?: string) => void;
  loadAutoSave: () => boolean;
  dismissAchievement: () => void;
}

function syncToStore(set: (fn: (s: GameState) => void) => void) {
  if (!engineRef) return;
  const stage = engineRef.getStage();
  const history = engineRef.getHistory().map(h => ({ ...h }));
  const flags = { ...engineRef.getFlags() };
  set(s => {
    s.stage = stage;
    s.history = history;
    s.flags = flags;
  });
}

export const useGameStore = create<GameState>()(immer((set, get) => ({
  stage: { chars: {}, currentLine: null, pendingChoice: null },
  history: [],
  flags: {},
  achievementPopup: null,

  startChapter(chapterId, save) {
    const source = scripts[chapterId];
    if (!source) throw new Error(`Unknown chapter: ${chapterId}`);
    const chapter = parse(source, chapterId);

    const engine = new Engine(chapter, save, {
      onCheckpoint: (snap) => autoSave(snap),
      onBgm: (track, fade) => {
        if (track === 'stop') stopBgm(fade);
        else playBgm(track, fade);
      },
      onSe: (track) => playSe(track),
      onUnlockAchievement: (id) => {
        if (persistAchievement(id)) {
          set(s => { s.achievementPopup = { id, name: id }; });
        }
      },
      onEnd: (next) => {
        if (next) get().startChapter(next);
      },
    });

    engineRef = engine;
    chapterRef = chapter;

    engine.advance();
    if (chapterRef) {
      preloadNext(chapterRef, engine.getCursor());
      markLineRead(chapterRef.id, engine.getCursor());
    }
    syncToStore(set);
  },

  advance() {
    if (!engineRef || !chapterRef) return;
    engineRef.advance();
    preloadNext(chapterRef, engineRef.getCursor());
    markLineRead(chapterRef.id, engineRef.getCursor());
    syncToStore(set);
  },

  choose(index) {
    if (!engineRef) return;
    engineRef.choose(index);
    syncToStore(set);
  },

  loadFromSlot(slot) {
    const data = loadSlot(slot);
    if (!data) return;
    get().startChapter(data.chapterId, data);
  },

  saveToSlotAction(slot, thumbnail) {
    if (!engineRef) return;
    const snap = engineRef.snapshot();
    if (thumbnail) snap.thumbnail = thumbnail;
    saveToSlot(slot, snap);
  },

  loadAutoSave() {
    const data = loadAuto();
    if (!data) return false;
    get().startChapter(data.chapterId, data);
    return true;
  },

  dismissAchievement() {
    set(s => { s.achievementPopup = null; });
  },
})));
