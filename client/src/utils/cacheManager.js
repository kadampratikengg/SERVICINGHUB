// client/src/utils/cacheManager.js

export const APP_CACHE_VERSION = '2026.12.03';
const VERSION_KEY = 'app_cache_version';

/**
 * Clears browser Cache Storage API entries and unregisters any stale service workers.
 * Preserves user authentication and CMS data unless clearLocalData is true.
 */
export const clearClientCaches = async ({ clearLocalData = false } = {}) => {
  const cleared = [];

  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const keys = await window.caches.keys();
      await Promise.all(keys.map((k) => window.caches.delete(k)));
      if (keys.length > 0) cleared.push(`${keys.length} cache storage bucket(s)`);
    } catch (e) {
      // ignore cache API errors in restricted contexts
    }
  }

  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
      if (regs.length > 0) cleared.push(`${regs.length} service worker(s)`);
    } catch (e) {
      // ignore
    }
  }

  if (clearLocalData && typeof localStorage !== 'undefined') {
    ['admin_blogs', 'admin_services', 'admin_contact_details'].forEach((k) =>
      localStorage.removeItem(k)
    );
    cleared.push('CMS local cache');
  }

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(VERSION_KEY, APP_CACHE_VERSION);
  }

  return cleared;
};

/**
 * Automatically purges stale browser Cache Storage when the deployed app version changes.
 */
export const syncCacheVersion = () => {
  if (typeof localStorage === 'undefined') return;
  const saved = localStorage.getItem(VERSION_KEY);
  if (saved !== APP_CACHE_VERSION) {
    clearClientCaches().catch(() => {});
    localStorage.setItem(VERSION_KEY, APP_CACHE_VERSION);
  }
};
