export type Quality = 'baja' | 'media' | 'alta';

export interface Profile {
  v: number;
  playerName: string;
  level: number;
  xp: number;
  rankPoints: number;
  wins: number;
  matches: number;
  kills: number;
  bestKills: number;
  character: string;
  dropZone: string;
  mode: 'br' | 'tdm';
  squad: boolean;
  sensitivity: number;
  volume: number;
  muted: boolean;
  quality: Quality;
  autoLoot: boolean;
  touchUI: boolean | null;
  aimAssist: boolean;
  botDifficulty: 'facil' | 'normal' | 'dificil';
}

const KEY = 'fuego-libre-profile-v1';

const DEFAULTS: Profile = {
  v: 1,
  playerName: 'JUGADOR-FF',
  level: 1,
  xp: 0,
  rankPoints: 1120,
  wins: 0,
  matches: 0,
  kills: 0,
  bestKills: 0,
  character: 'alok',
  dropZone: 'peak',
  mode: 'br',
  squad: true,
  sensitivity: 3,
  volume: 0.8,
  muted: false,
  quality: 'media',
  autoLoot: true,
  touchUI: null,
  aimAssist: true,
  botDifficulty: 'normal',
};

export function loadProfile(): Profile {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw || typeof raw !== 'object') return { ...DEFAULTS };
    const p: Profile = { ...DEFAULTS, ...raw, v: 1 };
    p.sensitivity = clampNum(p.sensitivity, 0.5, 6, 3);
    p.volume = clampNum(p.volume, 0, 1, 0.8);
    p.rankPoints = Math.max(0, Math.floor(Number(p.rankPoints) || 0));
    p.level = Math.max(1, Math.floor(Number(p.level) || 1));
    if (!['baja', 'media', 'alta'].includes(p.quality)) p.quality = 'media';
    if (!['br', 'tdm'].includes(p.mode)) p.mode = 'br';
    if (!['facil', 'normal', 'dificil'].includes(p.botDifficulty)) p.botDifficulty = 'normal';
    return p;
  } catch {
    return { ...DEFAULTS };
  }
}

function clampNum(n: any, min: number, max: number, fallback: number) {
  const v = Number(n);
  return Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
}

export function saveProfile(p: Profile) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage disabled */ }
}

export function rankInfo(points: number) {
  const tiers = [
    { name: 'BRONCE', color: '#d28b52', min: 0, next: 1000 },
    { name: 'PLATA', color: '#cfd8e3', min: 1000, next: 1150 },
    { name: 'ORO', color: '#ffcb3d', min: 1150, next: 1350 },
    { name: 'PLATINO', color: '#48e5c2', min: 1350, next: 1600 },
    { name: 'DIAMANTE', color: '#44b8ff', min: 1600, next: 1900 },
    { name: 'MAESTRO', color: '#b26bff', min: 1900, next: 2300 },
    { name: 'GRAN MAESTRO', color: '#ff4f6d', min: 2300, next: 2700 },
    { name: 'HÉROE', color: '#ff7a1a', min: 2700, next: 3200 },
  ];
  let t = tiers[0];
  for (const tier of tiers) if (points >= tier.min) t = tier;
  const pct = Math.max(0, Math.min(100, ((points - t.min) / (t.next - t.min)) * 100));
  return { ...t, pct };
}

export function recordMatch(p: Profile, won: boolean, kills: number, placement: number, survivalSec: number) {
  p.matches += 1;
  if (won) p.wins += 1;
  p.kills += kills;
  p.bestKills = Math.max(p.bestKills, kills);
  const xpGain = kills * 45 + Math.round(survivalSec * 0.6) + (won ? 300 : 0);
  p.xp += xpGain;
  while (p.xp >= p.level * 600) {
    p.xp -= p.level * 600;
    p.level += 1;
  }
  const rpDelta = (won ? 42 : 0) + kills * 6 + Math.max(0, 10 - Math.min(10, placement)) - (won ? 0 : 8);
  p.rankPoints = Math.max(0, p.rankPoints + rpDelta);
  saveProfile(p);
  return { xpGain, rpDelta };
}
