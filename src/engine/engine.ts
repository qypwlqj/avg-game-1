import type {
  Chapter, HistoryEntry, Instruction, SaveData, StageState,
} from './types';
import { evalExpr } from './flags';

export interface EngineHooks {
  onCheckpoint?: (snapshot: SaveData) => void;
  onUnlockCg?: (id: string) => void;
  onUnlockAchievement?: (id: string) => void;
  onBgm?: (track: string | 'stop', fade?: number) => void;
  onSe?: (track: string) => void;
  onEnd?: (nextChapter?: string) => void;
}

export class Engine {
  private chapter: Chapter;
  private cursor = 0;
  private flags: Record<string, any> = {};
  private stage: StageState = {
    chars: {},
    currentLine: null,
    pendingChoice: null,
  };
  private history: HistoryEntry[] = [];
  private hooks: EngineHooks;

  constructor(chapter: Chapter, save?: SaveData, hooks: EngineHooks = {}) {
    this.chapter = chapter;
    this.hooks = hooks;
    if (save) {
      this.cursor = save.cursor;
      this.flags = { ...save.flags };
      this.stage = { ...save.stageSnapshot };
      this.history = [...save.history];
    }
  }

  advance(): StageState {
    this.stage = { ...this.stage, currentLine: null };

    while (this.cursor < this.chapter.instructions.length) {
      const ins = this.chapter.instructions[this.cursor];
      this.cursor++;

      if (this.execute(ins)) {
        return this.stage;
      }
    }
    return this.stage;
  }

  choose(index: number): StageState {
    const choice = this.stage.pendingChoice;
    if (!choice) return this.stage;
    const visibleOptions = choice.options.filter(
      o => !o.ifFlag || !!this.flags[o.ifFlag],
    );
    const opt = visibleOptions[index];
    if (!opt) return this.stage;
    this.stage = { ...this.stage, pendingChoice: null };
    this.cursor = this.chapter.scenes[opt.target] ?? this.cursor;
    return this.advance();
  }

  private execute(ins: Instruction): boolean {
    switch (ins.kind) {
      case 'bg':
        this.stage = { ...this.stage, bg: ins.image };
        return false;
      case 'bgm':
        this.stage = { ...this.stage, bgm: ins.track === 'stop' ? undefined : ins.track };
        this.hooks.onBgm?.(ins.track, ins.fade);
        return false;
      case 'se':
        this.hooks.onSe?.(ins.track);
        return false;
      case 'show': {
        const prev = this.stage.chars[ins.charaId];
        this.stage = {
          ...this.stage,
          chars: {
            ...this.stage.chars,
            [ins.charaId]: {
              pose: ins.pose ?? prev?.pose ?? 'default',
              pos: ins.pos ?? prev?.pos ?? 'center',
            },
          },
        };
        return false;
      }
      case 'hide': {
        if (ins.charaId === 'all') {
          this.stage = { ...this.stage, chars: {} };
        } else {
          const { [ins.charaId]: _, ...rest } = this.stage.chars;
          this.stage = { ...this.stage, chars: rest };
        }
        return false;
      }
      case 'cg':
        this.stage = { ...this.stage, cg: ins.image === 'hide' ? undefined : ins.image };
        return false;
      case 'say': {
        if (ins.charaId && ins.pose) {
          const prev = this.stage.chars[ins.charaId];
          if (prev) {
            this.stage = {
              ...this.stage,
              chars: { ...this.stage.chars, [ins.charaId]: { ...prev, pose: ins.pose } },
            };
          }
        }
        this.stage = {
          ...this.stage,
          currentLine: {
            charaId: ins.charaId,
            text: ins.text,
            inner: ins.inner ?? false,
          },
        };
        this.history.push({ charaId: ins.charaId, text: ins.text });
        return true;
      }
      case 'choice':
        this.stage = { ...this.stage, pendingChoice: ins };
        return true;
      case 'jump':
        this.cursor = this.chapter.scenes[ins.target] ?? this.cursor;
        return false;
      case 'set':
        this.applySet(ins);
        return false;
      case 'if': {
        const result = evalExpr(ins.expr, this.flags);
        const shouldJump = ins.negate ? !result : result;
        if (shouldJump) {
          this.cursor = this.chapter.scenes[ins.target] ?? this.cursor;
        }
        return false;
      }
      case 'unlockCg': {
        const list: string[] = this.flags.__unlockedCgs ?? [];
        if (!list.includes(ins.id)) {
          this.flags = { ...this.flags, __unlockedCgs: [...list, ins.id] };
        }
        this.hooks.onUnlockCg?.(ins.id);
        return false;
      }
      case 'unlockAchievement':
        this.hooks.onUnlockAchievement?.(ins.id);
        return false;
      case 'checkpoint':
        this.hooks.onCheckpoint?.(this.snapshot());
        return false;
      case 'end':
        this.hooks.onEnd?.(ins.nextChapter);
        this.stage = {
          ...this.stage,
          currentLine: { charaId: null, text: '[END]', inner: false },
        };
        return true;
    }
  }

  private applySet(ins: Instruction & { kind: 'set' }) {
    const cur = this.flags[ins.name];
    if (ins.op === '=') {
      this.flags = { ...this.flags, [ins.name]: ins.value };
    } else if (ins.op === '+=') {
      const next = (Number(cur) || 0) + Number(ins.value);
      this.flags = { ...this.flags, [ins.name]: next };
    } else if (ins.op === '-=') {
      const next = (Number(cur) || 0) - Number(ins.value);
      this.flags = { ...this.flags, [ins.name]: next };
    }
  }

  getStage(): StageState { return this.stage; }
  getFlags(): Record<string, any> { return this.flags; }
  getHistory(): HistoryEntry[] { return this.history; }
  getCursor(): number { return this.cursor; }
  getChapterId(): string { return this.chapter.id; }

  snapshot(): SaveData {
    return {
      chapterId: this.chapter.id,
      cursor: this.cursor,
      flags: { ...this.flags },
      stageSnapshot: { ...this.stage },
      history: [...this.history],
      timestamp: Date.now(),
      chapterTitle: this.chapter.title ?? this.chapter.id,
    };
  }
}
