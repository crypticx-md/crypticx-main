import test from 'node:test';
import assert from 'node:assert/strict';
import { THEME_KEY, THEME_TTL_MS, loadThemePreference, rememberTheme, updateRememberedTheme, forgetTheme } from '../src/context/themePreference.mjs';

function storage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return { getItem: k => map.get(k) ?? null, setItem: (k,v) => map.set(k,v), removeItem: k => map.delete(k), map };
}
const now = 1000000;
test('first visit does not save a preference', () => {
  const s = storage();
  assert.equal(loadThemePreference(s, now), null);
  assert.equal(s.map.size, 0);
});
test('legacy preference is discarded without touching other data', () => {
  const s = storage({theme:'dark', other:'preserve'});
  assert.equal(loadThemePreference(s, now), null);
  assert.equal(s.getItem('theme'), null);
  assert.equal(s.getItem('other'), 'preserve');
});
test('explicit opt-in saves valid theme and fixed 90-day expiry', () => {
  const s = storage();
  const p = rememberTheme(s, 'dark', now);
  assert.equal(p.expiresAt, now + THEME_TTL_MS);
  assert.deepEqual(loadThemePreference(s, now+1), p);
  assert.equal(updateRememberedTheme(s, 'light', now+5).expiresAt, p.expiresAt);
  assert.equal(loadThemePreference(s, now+6).theme, 'light');
});
test('withdrawal removes preference and cannot be undone by theme change', () => {
  const s = storage({other:'keep'});
  rememberTheme(s, 'dark', now);
  forgetTheme(s);
  assert.equal(updateRememberedTheme(s, 'light', now+1), null);
  assert.equal(s.getItem(THEME_KEY), null);
  assert.equal(s.getItem('other'), 'keep');
});
test('expired preference is removed and not revived', () => {
  const s = storage(); rememberTheme(s, 'dark', now);
  assert.equal(updateRememberedTheme(s, 'light', now+THEME_TTL_MS), null);
  assert.equal(s.getItem(THEME_KEY), null);
});
test('corrupt and unknown-version records are discarded', () => {
  for (const raw of ['bad JSON', '{"version":2,"theme":"dark","expiresAt":1000010}', '{"version":1,"theme":"pink","expiresAt":1000010}']) {
    const s = storage({[THEME_KEY]:raw});
    assert.equal(loadThemePreference(s, now), null);
    assert.equal(s.getItem(THEME_KEY), null);
  }
});
test('reject invalid theme', () => {
  assert.throws(() => rememberTheme(storage(), 'sepia', now), TypeError);
});
