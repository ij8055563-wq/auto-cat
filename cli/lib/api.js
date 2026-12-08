// Thin wrappers over the three free, public, key-less APIs the scan uses.
// Node 18+ built-in fetch only — no dependencies.

const USER_AGENT = 'autocat-scan/1.0 (+https://autocatsol.com/ai.html)';

export const ENDPOINTS = {
  jupiterSearch: 'https://lite-api.jup.ag/tokens/v2/search?query=',
  dexToken: 'https://api.dexscreener.com/latest/dex/tokens/',
  dexSearch: 'https://api.dexscreener.com/latest/dex/search?q=',
  rugReport: 'https://api.rugcheck.xyz/v1/tokens/',
};

export class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function getJson(url, { timeout = 12000, retries = 1 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { accept: 'application/json', 'user-agent': USER_AGENT },
      });
      if (!res.ok) {
        throw new HttpError(`HTTP ${res.status} for ${url}`, res.status);
      }
      return await res.json();
    } catch (error) {
      lastError = error;
      const retryable =
        error.name === 'AbortError' ||
        error.status === 429 ||
        (error.status >= 500 && error.status < 600);
      if (!retryable || attempt === retries) throw normalize(error, url);
      await sleep(600 + attempt * 400);
    } finally {
      clearTimeout(timer);
    }
  }
  throw normalize(lastError, url);
}

function normalize(error, url) {
  if (error instanceof HttpError) return error;
  if (error.name === 'AbortError') return new HttpError(`Timed out after 12s: ${url}`, null);
  return new HttpError(`${error.message} (${url})`, null);
}

/** Jupiter token search — the ticker → mint resolver. */
export async function jupiterSearch(query) {
  const data = await getJson(ENDPOINTS.jupiterSearch + encodeURIComponent(query));
  return Array.isArray(data) ? data : [];
}

/** DexScreener — every pair a mint trades in, across DEXes. */
export async function dexTokenPairs(mint) {
  const data = await getJson(ENDPOINTS.dexToken + encodeURIComponent(mint));
  return Array.isArray(data?.pairs) ? data.pairs : [];
}

/** DexScreener free-text search — fallback resolver. */
export async function dexSearchPairs(query) {
  const data = await getJson(ENDPOINTS.dexSearch + encodeURIComponent(query));
  return Array.isArray(data?.pairs) ? data.pairs : [];
}

/** RugCheck full report — authorities, risk score, holders, LP. */
export async function rugReport(mint) {
  return getJson(ENDPOINTS.rugReport + encodeURIComponent(mint) + '/report');
}
