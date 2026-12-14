import type { OfflinePackStatus } from '../types';

const CACHE_NAME = 'valuation-studio-offline-v2';

export async function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
    return reg;
  } catch {
    return null;
  }
}

export function collectAppAssetUrls(): string[] {
  const urls = new Set<string>();
  const base = new URL('./', window.location.href).href;
  urls.add(base);
  urls.add(new URL('./index.html', base).href);
  urls.add(new URL('./manifest.webmanifest', base).href);
  urls.add(new URL('./apple-touch-icon.png', base).href);
  urls.add(new URL('./icon-192.png', base).href);
  urls.add(new URL('./icon.svg', base).href);

  document.querySelectorAll('script[src]').forEach((el) => {
    const src = el.getAttribute('src');
    if (src) {
      const abs = new URL(src, window.location.href);
      if (abs.origin === window.location.origin) urls.add(abs.href);
    }
  });

  document.querySelectorAll('link[rel="stylesheet"][href], link[rel="modulepreload"][href]').forEach((el) => {
    const href = el.getAttribute('href');
    if (href) {
      const abs = new URL(href, window.location.href);
      if (abs.origin === window.location.origin) urls.add(abs.href);
    }
  });

  return Array.from(urls);
}

/**
 * Explicitly saves the full app shell + bundled curriculum into Cache Storage
 * and verifies every response before reporting ready.
 */
export async function saveOfflineTravelPack(
  curriculumVersion: string
): Promise<OfflinePackStatus> {
  const urls = collectAppAssetUrls();

  if (!navigator.onLine) {
    return {
      status: 'interrupted',
      cachedCount: 0,
      totalCount: urls.length,
      error:
        'Device is currently offline. Connect briefly to download the full text course and exercise pack for subway travel.',
    };
  }

  if (!('caches' in window)) {
    return {
      status: 'interrupted',
      cachedCount: 0,
      totalCount: urls.length,
      error:
        'Browser Cache Storage is unavailable in this context (use HTTPS or localhost).',
    };
  }

  try {
    // Prefer Service Worker coordination when active; fall back to direct Cache Storage
    const reg = await registerServiceWorker();
    const activeSw = reg?.active || navigator.serviceWorker?.controller;

    if (activeSw) {
      const result = await new Promise<{
        ok: boolean;
        cachedCount: number;
        totalCount: number;
        error?: string;
      }>((resolve) => {
        const channel = new MessageChannel();
        const timeout = window.setTimeout(() => {
          resolve({
            ok: false,
            cachedCount: 0,
            totalCount: urls.length,
            error: 'Offline save timed out before completing. Retry while online.',
          });
        }, 12000);

        channel.port1.onmessage = (ev) => {
          window.clearTimeout(timeout);
          resolve(ev.data);
        };
        activeSw.postMessage({ type: 'CACHE_OFFLINE_PACK', urls }, [channel.port2]);
      });

      if (result.ok) {
        return {
          status: 'ready',
          cachedCount: result.cachedCount,
          totalCount: result.totalCount,
          savedAt: new Date().toISOString(),
          curriculumVersion,
        };
      }
      return {
        status: 'interrupted',
        cachedCount: result.cachedCount,
        totalCount: result.totalCount,
        error: result.error,
      };
    }

    // Direct Cache Storage verification when SW is still activating on first load
    const cache = await caches.open(CACHE_NAME);
    let cachedCount = 0;
    for (const u of urls) {
      const res = await fetch(u, { cache: 'reload' });
      if (!res.ok) {
        return {
          status: 'interrupted',
          cachedCount,
          totalCount: urls.length,
          error: `Interrupted while caching ${u} (HTTP ${res.status}). Retry while online.`,
        };
      }
      await cache.put(u, res.clone());
      cachedCount += 1;
    }

    return {
      status: 'ready',
      cachedCount,
      totalCount: urls.length,
      savedAt: new Date().toISOString(),
      curriculumVersion,
    };
  } catch (err) {
    return {
      status: 'interrupted',
      cachedCount: 0,
      totalCount: urls.length,
      error: `Offline save interrupted (${err instanceof Error ? err.message : 'network error'}). Existing progress was preserved.`,
    };
  }
}

export async function verifyOfflinePackCached(): Promise<{
  cachedCount: number;
  verified: boolean;
}> {
  if (!('caches' in window)) return { cachedCount: 0, verified: false };
  try {
    const cache = await caches.open(CACHE_NAME);
    const keys = await cache.keys();
    return { cachedCount: keys.length, verified: keys.length >= 2 };
  } catch {
    return { cachedCount: 0, verified: false };
  }
}
