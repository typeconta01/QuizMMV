"use client";

/**
 * Estrutura real do VTurb SmartPlayer v4 (confirmada em runtime):
 *
 * window.smartplayer.instances[0] = {
 *   instance: <vturb-smartplayer>  // HTMLElement com .duration, .play, .pause, addEventListener
 *   video: { currentTime }         // facade — NÃO é HTMLVideoElement completo
 *   analytics: ...
 * }
 *
 * - duration vive em instance.duration (não em video.duration)
 * - currentTime vive em video.currentTime
 * - instance.on("timeupdate") pode NÃO existir; preferir addEventListener + leitura ao vivo
 */

export const VTURB_PLAYER_ID = "vid-6a6e2f45d0c58d8796a9cc64";
export const VTURB_SCRIPT_ID = "vturb-player-script-6a6e2f45d0c58d8796a9cc64";
export const VTURB_SCRIPT_SRC =
  "https://scripts.converteai.net/1802eeca-9052-45c6-a497-ca8a9efbe07b/players/6a6e2f45d0c58d8796a9cc64/v4/player.js";

export type VturbEntry = {
  instance?: VturbHost;
  video?: { currentTime?: number; duration?: number; ended?: boolean };
  analytics?: unknown;
};

export type VturbHost = HTMLElement & {
  duration?: number;
  play?: () => void;
  pause?: () => void;
  on?: (event: string, cb: (...args: unknown[]) => void) => void;
  off?: (event: string, cb: (...args: unknown[]) => void) => void;
  __originalId?: string;
  __config?: { id?: string; video?: { id?: string } };
  video?: { currentTime?: number; duration?: number; ended?: boolean };
};

export type ResolvedVturb = {
  entry: VturbEntry;
  host: VturbHost;
  getCurrentTime: () => number;
  getDuration: () => number;
  isEnded: () => boolean;
};

declare global {
  interface Window {
    __vturbPlayerLoaded?: boolean;
    smartplayer?: {
      instances?: VturbEntry[];
    };
  }
}

function bareId(playerId: string) {
  return playerId.startsWith("vid-") ? playerId.slice(4) : playerId;
}

function entryMatches(entry: VturbEntry, playerId: string) {
  const bare = bareId(playerId);
  const host = entry.instance;
  const candidates = [
    host?.id,
    host?.__originalId,
    host?.__config?.id,
    entry.video && "id" in entry.video
      ? String((entry.video as { id?: string }).id)
      : undefined,
  ];
  return candidates.some(
    (id) => id === playerId || id === bare || `vid-${id}` === playerId
  );
}

export function findVturbEntry(playerId: string): VturbEntry | null {
  const instances = window.smartplayer?.instances;
  if (!instances?.length) return null;

  const matched = instances.find((entry) => entryMatches(entry, playerId));
  if (matched?.instance) return matched;

  // Uma única instância + elemento do quiz presente
  if (instances.length === 1 && document.getElementById(playerId) && instances[0]?.instance) {
    return instances[0];
  }

  return null;
}

export function resolveVturb(playerId: string): ResolvedVturb | null {
  const entry = findVturbEntry(playerId);
  const host = entry?.instance;
  if (!entry || !host) return null;

  return {
    entry,
    host,
    getCurrentTime: () => {
      const live = findVturbEntry(playerId);
      const value = Number(
        live?.video?.currentTime ?? live?.instance?.video?.currentTime ?? 0
      );
      return Number.isFinite(value) ? value : 0;
    },
    getDuration: () => {
      const live = findVturbEntry(playerId);
      const value = Number(
        live?.instance?.duration ??
          live?.video?.duration ??
          live?.instance?.video?.duration ??
          0
      );
      return Number.isFinite(value) && value > 0 ? value : 0;
    },
    isEnded: () => {
      const live = findVturbEntry(playerId);
      return live?.video?.ended === true || live?.instance?.video?.ended === true;
    },
  };
}

export function isPlaybackFinished(resolved: ResolvedVturb): boolean {
  if (resolved.isEnded()) return true;
  const currentTime = resolved.getCurrentTime();
  const duration = resolved.getDuration();
  if (!(duration > 0)) return false;
  return currentTime >= duration - 0.5;
}
