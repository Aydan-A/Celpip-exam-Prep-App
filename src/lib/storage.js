// Per-user data. localStorage is a fast local copy (keys celpip_<kind>_<email>);
// the real copy lives in Supabase (table user_data, one row per kind), so it
// follows the user to any device. Every save writes locally at once and is sent
// to the cloud shortly after.
import { supabase } from './supabase.js';

const KINDS = ['scores', 'answers', 'vocab', 'exams', 'profile'];
const EMPTY = { scores: {}, answers: [], vocab: [], exams: [], profile: {} };

let cloudUserId = null;
const pending = {}; // kind -> latest data waiting to be sent
let flushTimer = null;

function localKey(kind, email) {
  return `celpip_${kind}_${email}`;
}

function readLocal(kind, email) {
  try {
    const raw = localStorage.getItem(localKey(kind, email));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeLocal(kind, email, data) {
  try {
    localStorage.setItem(localKey(kind, email), JSON.stringify(data));
  } catch {
    /* storage full or blocked — the cloud copy still gets it */
  }
}

function hasContent(data) {
  if (!data) return false;
  return Array.isArray(data) ? data.length > 0 : Object.keys(data).length > 0;
}

function queueCloud(kind, data) {
  if (!cloudUserId || !supabase) return;
  pending[kind] = data;
  clearTimeout(flushTimer);
  flushTimer = setTimeout(flushCloud, 800);
}

export async function flushCloud() {
  clearTimeout(flushTimer);
  const kinds = Object.keys(pending);
  if (!kinds.length || !cloudUserId) return;
  const rows = kinds.map((kind) => ({ user_id: cloudUserId, kind, data: pending[kind], updated_at: new Date().toISOString() }));
  kinds.forEach((k) => delete pending[k]);
  const { error } = await supabase.from('user_data').upsert(rows);
  if (error) {
    // Keep what failed so the next save retries it (unless newer data replaced it).
    rows.forEach((r) => { if (!(r.kind in pending)) pending[r.kind] = r.data; });
    console.warn('Cloud save failed', error.message);
  }
}

// Sends anything still waiting when the tab is hidden or closed.
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushCloud();
  });
}

// Called after sign-in. Pulls the user's cloud rows into the local copy. Data
// that exists only in this browser (from before accounts were real) is uploaded
// instead, so nothing kept locally is lost.
export async function syncFromCloud(userId, email) {
  cloudUserId = userId;
  const { data: rows, error } = await supabase.from('user_data').select('kind, data').eq('user_id', userId);
  if (error) throw error;
  const cloud = Object.fromEntries(rows.map((r) => [r.kind, r.data]));
  for (const kind of KINDS) {
    if (kind in cloud) {
      writeLocal(kind, email, cloud[kind]);
      continue;
    }
    const local = kind === 'vocab' ? loadVocab(email) : readLocal(kind, email);
    if (hasContent(local)) pending[kind] = local;
  }
  await flushCloud();
}

export function stopCloud() {
  flushCloud();
  cloudUserId = null;
}

function load(kind, email) {
  const data = readLocal(kind, email);
  return data ?? EMPTY[kind];
}

function save(kind, email, data) {
  if (!email) return;
  writeLocal(kind, email, data);
  queueCloud(kind, data);
}

export const loadScores = (email) => load('scores', email);
export const saveScores = (email, scores) => save('scores', email, scores);

// Saved writing / speaking responses: [{ id, taskId, itemId, choice, text, words, date }], newest first.
export const loadAnswers = (email) => load('answers', email);
export const saveAnswers = (email, answers) => save('answers', email, answers);

// Finished mock runs: [{ id, scope, startedAt, date, results }], newest first.
export const loadExams = (email) => load('exams', email);
export const saveExams = (email, exams) => save('exams', email, exams);

// Profile details the user sets themselves: { name, target, testDate }.
export const loadProfile = (email) => load('profile', email);
export const saveProfile = (email, profile) => save('profile', email, profile);

// The user's vocabulary collection: [{ id, word, taskId, itemId, date }],
// newest first. An older version stored the sticky note as one free-text
// string; each line of it becomes a word.
export function loadVocab(email) {
  try {
    const raw = localStorage.getItem(localKey('vocab', email));
    if (!raw) return [];
    if (raw.trim().startsWith('[')) return JSON.parse(raw);
    const date = new Date().toISOString();
    return raw.split('\n').map((w) => w.trim()).filter(Boolean).map((word, i) => ({ id: `voc-${Date.now()}-${i}`, word, date }));
  } catch {
    return [];
  }
}
export const saveVocab = (email, vocab) => save('vocab', email, vocab);
