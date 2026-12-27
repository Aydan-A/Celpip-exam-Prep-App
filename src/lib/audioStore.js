// Saved speaking recordings. IndexedDB keeps a local copy (too large for
// localStorage), keyed by the saved answer's id; the private Supabase bucket
// "recordings" keeps the real copy at <user id>/<answer id>.
import { supabase } from './supabase.js';

const DB = 'celpip_audio';
const STORE = 'recordings';
const BUCKET = 'recordings';

let cloudUserId = null;

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function run(mode, fn) {
  return open().then((db) => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req && req.result);
    tx.onerror = () => reject(tx.error);
  }));
}

const localPut = (id, blob) => run('readwrite', (s) => s.put(blob, id));
const localGet = (id) => run('readonly', (s) => s.get(id));
const localDelete = (id) => run('readwrite', (s) => s.delete(id));
const cloudPath = (id) => `${cloudUserId}/${id}`;

async function cloudPut(id, blob) {
  if (!cloudUserId) return;
  const { error } = await supabase.storage.from(BUCKET).upload(cloudPath(id), blob, { upsert: true, contentType: blob.type || 'audio/webm' });
  if (error) console.warn('Recording upload failed', error.message);
}

export async function putAudio(id, blob) {
  await localPut(id, blob).catch(() => {});
  await cloudPut(id, blob);
}

export async function getAudio(id) {
  const local = await localGet(id).catch(() => null);
  if (local || !cloudUserId) return local;
  const { data, error } = await supabase.storage.from(BUCKET).download(cloudPath(id));
  if (error || !data) return null;
  localPut(id, data).catch(() => {});
  return data;
}

export async function deleteAudio(id) {
  await localDelete(id).catch(() => {});
  if (cloudUserId) await supabase.storage.from(BUCKET).remove([cloudPath(id)]);
}

// Called after sign-in with the user's saved answer ids: recordings that exist
// only in this browser (from before accounts were real) are uploaded.
export async function syncAudio(userId, answerIds) {
  cloudUserId = userId;
  if (!answerIds.length) return;
  const { data: listed, error } = await supabase.storage.from(BUCKET).list(userId, { limit: 1000 });
  if (error) return;
  const inCloud = new Set(listed.map((f) => f.name));
  for (const id of answerIds) {
    if (inCloud.has(id)) continue;
    const blob = await localGet(id).catch(() => null);
    if (blob) await cloudPut(id, blob);
  }
}

export function stopAudioSync() {
  cloudUserId = null;
}
