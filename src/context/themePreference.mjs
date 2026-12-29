export const THEME_KEY = 'crypticx.theme.v1';
export const THEME_TTL_MS = 90 * 24 * 60 * 60 * 1000;

const validTheme = (theme) => theme === 'light' || theme === 'dark';

export function loadThemePreference(storage, now = Date.now()) {
  // Remove the previous unconditional persistence key, not unrelated site data.
  storage.removeItem('theme');
  const raw = storage.getItem(THEME_KEY);
  if (!raw) return null;
  let record;
  try { record = JSON.parse(raw); } catch { record = null; }
  if (!record || record.version !== 1 || !validTheme(record.theme) ||
      !Number.isFinite(record.expiresAt) || record.expiresAt <= now ||
      record.expiresAt > now + THEME_TTL_MS) {
    storage.removeItem(THEME_KEY);
    return null;
  }
  return record;
}

export function rememberTheme(storage, theme, now = Date.now()) {
  if (!validTheme(theme)) throw new TypeError('Invalid theme');
  const record = { version: 1, theme, expiresAt: now + THEME_TTL_MS };
  storage.setItem(THEME_KEY, JSON.stringify(record));
  return record;
}

export function updateRememberedTheme(storage, theme, now = Date.now()) {
  if (!validTheme(theme)) throw new TypeError('Invalid theme');
  // Do not recreate a revoked or expired preference or extend its original expiry.
  const record = loadThemePreference(storage, now);
  if (!record) return null;
  const updated = { ...record, theme };
  storage.setItem(THEME_KEY, JSON.stringify(updated));
  return updated;
}

export function forgetTheme(storage) {
  storage.removeItem(THEME_KEY);
  storage.removeItem('theme');
}
