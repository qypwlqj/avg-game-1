export type CharPosition = 'left' | 'center' | 'right';

export type Instruction =
  | { kind: 'bg'; image: string; fade?: number }
  | { kind: 'bgm'; track: string | 'stop'; fade?: number }
  | { kind: 'se'; track: string }
  | { kind: 'show'; charaId: string; pose?: string; pos?: CharPosition; fade?: number }
  | { kind: 'hide'; charaId: string | 'all'; fade?: number }
  | { kind: 'cg'; image: string | 'hide' }
  | { kind: 'say'; charaId: string | null; pose?: string; text: string; inner?: boolean }
  | { kind: 'choice'; options: ChoiceOption[] }
  | { kind: 'jump'; target: string }
  | { kind: 'set'; name: string; op: '=' | '+=' | '-='; value: string | number | boolean }
  | { kind: 'if'; expr: string; target: string; negate?: boolean }
  | { kind: 'unlockCg'; id: string }
  | { kind: 'unlockAchievement'; id: string }
  | { kind: 'checkpoint' }
  | { kind: 'end'; nextChapter?: string };

export interface ChoiceOption {
  text: string;
  target: string;
  ifFlag?: string;
}

export interface Chapter {
  id: string;
  title?: string;
  instructions: Instruction[];
  scenes: Record<string, number>;
}

export interface StageState {
  bg?: string;
  bgm?: string;
  cg?: string;
  chars: Record<string, { pose: string; pos: CharPosition }>;
  currentLine: { charaId: string | null; text: string; inner: boolean } | null;
  pendingChoice: (Instruction & { kind: 'choice' }) | null;
}

export interface SaveData {
  chapterId: string;
  cursor: number;
  flags: Record<string, any>;
  stageSnapshot: StageState;
  history: Array<{ charaId: string | null; text: string }>;
  timestamp: number;
  chapterTitle: string;
  thumbnail?: string;
}

export interface HistoryEntry {
  charaId: string | null;
  text: string;
}
