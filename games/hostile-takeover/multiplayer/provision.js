// Trusted provisioning job only. This module is intentionally absent from the
// browser entry point and the player-facing HTTP handler.
import { createWorld } from '../engine.js';

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export async function provisionWorld(service, {
  name, members, ai, seed = crypto.getRandomValues(new Uint32Array(1))[0],
  size = 12, capital = 10000, pauseWhenEmpty = true
} = {}) {
  if (typeof name !== 'string' || !name.trim() || name.length > 64 || /[<>\u0000-\u001f]/.test(name)) {
    throw Error('Choose a staging world name of 1–64 characters.');
  }
  if (!Array.isArray(members) || members.length < 2 || members.length > 20
    || typeof pauseWhenEmpty !== 'boolean') throw Error('Supply 2–20 account profiles and a valid pause setting.');
  const users = [];
  const humans = Array.from(members, (member, i) => {
    const { userId, name = 'Founder ' + (i + 1), logo = 'F', color = '#32dba0' } = member || {};
    if (typeof userId !== 'string' || !uuid.test(userId) || users.includes(userId.toLowerCase())) {
      throw Error('Each member needs a distinct Supabase Auth user ID.');
    }
    users.push(userId.toLowerCase());
    // Only the fictional profile goes into the shared snapshot.
    return { name, logo, color };
  });
  const state = createWorld({ humans, ai: ai ?? Math.min(8, 20 - humans.length), seed, size, capital });
  const { data, error } = await service.rpc('ht_provision', {
    p_name: name.trim(), p_users: users, p_state: state, p_pause_when_empty: pauseWhenEmpty
  });
  if (error || typeof data !== 'string' || !uuid.test(data)) {
    throw Error('World creation failed. Check the staging database and account IDs.');
  }
  return data;
}
