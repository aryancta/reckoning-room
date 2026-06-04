"use client";

import * as React from "react";

export const STORAGE_KEY = "reckoning_room_api_keys";

export type ApiKeys = {
  gemini: string;
  anthropic: string;
};

const EMPTY: ApiKeys = { gemini: "", anthropic: "" };

export function readKeys(): ApiKeys {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ApiKeys>;
    return {
      gemini: typeof parsed.gemini === "string" ? parsed.gemini : "",
      anthropic: typeof parsed.anthropic === "string" ? parsed.anthropic : "",
    };
  } catch {
    return EMPTY;
  }
}

export function writeKeys(keys: ApiKeys) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
  window.dispatchEvent(new Event("reckoning-keys-changed"));
}

export function clearKeys() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("reckoning-keys-changed"));
}

// React hook that stays in sync across tabs and components.
export function useApiKeys() {
  const [keys, setKeys] = React.useState<ApiKeys>(EMPTY);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setKeys(readKeys());
    setHydrated(true);
    function sync() {
      setKeys(readKeys());
    }
    window.addEventListener("reckoning-keys-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("reckoning-keys-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { keys, hydrated };
}

export function keyHeaders(keys: ApiKeys): Record<string, string> {
  const headers: Record<string, string> = {};
  if (keys.gemini.trim()) headers["x-user-gemini-key"] = keys.gemini.trim();
  if (keys.anthropic.trim())
    headers["x-user-anthropic-key"] = keys.anthropic.trim();
  return headers;
}
