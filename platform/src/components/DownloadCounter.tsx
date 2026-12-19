"use client";

import { useEffect, useState } from "react";
import { APP_VERSION } from "@/lib/site";

// Real download count from the public GitHub Releases API — the same
// release the download button points to. No keys, no invented numbers:
// if the fetch fails, is rate-limited, or the count is zero, nothing
// renders at all. Cached per tab session for an hour to stay well
// inside GitHub's unauthenticated rate limit.
const CACHE_KEY = "wasl-download-count";
const CACHE_TTL_MS = 60 * 60 * 1000;
const RELEASE_API = `https://api.github.com/repos/CTO-DRS/waslchat/releases/tags/v${encodeURIComponent(APP_VERSION)}`;

type Cached = { count: number; at: number };

function readCache(): number | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Cached;
    if (typeof parsed.count !== "number" || Date.now() - parsed.at > CACHE_TTL_MS) return null;
    return parsed.count;
  } catch {
    return null;
  }
}

export default function DownloadCounter({ ar }: { ar: boolean }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const cached = readCache();
    if (cached !== null) {
      setCount(cached);
      return;
    }
    let cancelled = false;
    fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || !Array.isArray(data.assets)) return;
        const asset = data.assets.find(
          (a: { name?: string; download_count?: number }) => a.name === "wasl_chat.apk",
        );
        const value = asset?.download_count;
        if (typeof value !== "number") return;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ count: value, at: Date.now() } satisfies Cached));
        } catch {
          // Cache is best-effort only.
        }
        setCount(value);
      })
      .catch(() => {
        // Honest silence: no fake number when GitHub cannot be reached.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null || count <= 0) return null;

  const formatted = new Intl.NumberFormat(ar ? "ar" : "en").format(count);
  return (
    <p className="mt-2 text-xs font-medium text-teal-600 dark:text-teal-400" aria-live="polite">
      {ar ? `⬇ ${formatted} تحميل للإصدار الحالي` : `⬇ ${formatted} downloads of the current release`}
    </p>
  );
}
