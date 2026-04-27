import type { SaveData } from './types';

const SAVE_KEY = 'abyss-echo:saves:v1';
const AUTO_KEY = 'abyss-echo:autosave:v1';
const GLOBAL_KEY = 'abyss-echo:global:v1';

export const SAVE_SLOTS = 9;

export interface GlobalData {
  achievements: string[];
  readLines: string[];
}

export function listSaves(): Array<SaveData | null> {
  const raw = localStorage.getItem(SAVE_KEY);
  const arr: Array<SaveData | null> = raw ? JSON.parse(raw) : [];
  while (arr.length < SAVE_SLOTS) arr.push(null);
  return arr;
}

export function saveToSlot(slot: number, data: SaveData): void {
  const arr = listSaves();
  arr[slot] = data;
  localStorage.setItem(SAVE_KEY, JSON.stringify(arr));
}

export function loadSlot(slot: number): SaveData | null {
  return listSaves()[slot] ?? null;
}

export function deleteSlot(slot: number): void {
  const arr = listSaves();
  arr[slot] = null;
  localStorage.setItem(SAVE_KEY, JSON.stringify(arr));
}

export function autoSave(data: SaveData): void {
  localStorage.setItem(AUTO_KEY, JSON.stringify(data));
}

export function loadAuto(): SaveData | null {
  const raw = localStorage.getItem(AUTO_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function loadGlobal(): GlobalData {
  const raw = localStorage.getItem(GLOBAL_KEY);
  return raw ? JSON.parse(raw) : { achievements: [], readLines: [] };
}

export function saveGlobal(data: GlobalData): void {
  localStorage.setItem(GLOBAL_KEY, JSON.stringify(data));
}

export function unlockAchievement(id: string): boolean {
  const g = loadGlobal();
  if (g.achievements.includes(id)) return false;
  g.achievements.push(id);
  saveGlobal(g);
  return true;
}

export function markLineRead(chapterId: string, cursor: number): void {
  const g = loadGlobal();
  const key = `${chapterId}:${cursor}`;
  if (!g.readLines.includes(key)) {
    g.readLines.push(key);
    saveGlobal(g);
  }
}

export function isLineRead(chapterId: string, cursor: number): boolean {
  return loadGlobal().readLines.includes(`${chapterId}:${cursor}`);
}
