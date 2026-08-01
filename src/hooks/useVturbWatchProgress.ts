"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  VTURB_PLAYER_ID,
  isPlaybackFinished,
  resolveVturb,
  type ResolvedVturb,
} from "@/lib/vturb";

const VIDEO_COMPLETED_KEY = `mmv-video-completed-${VTURB_PLAYER_ID}`;
const MIN_WATCHABLE_DURATION = 10;

type UseVturbWatchProgressResult = {
  videoCompleted: boolean;
  playerReady: boolean;
};

function readSessionCompleted() {
  try {
    return sessionStorage.getItem(VIDEO_COMPLETED_KEY) === "true";
  } catch {
    return false;
  }
}

function persistCompleted() {
  try {
    sessionStorage.setItem(VIDEO_COMPLETED_KEY, "true");
  } catch {
    // ignore
  }
}

/**
 * Fluxo:
 * 1) player:ready no <vturb-smartplayer>
 * 2) resolve window.smartplayer.instances (forma v4: { instance, video })
 * 3) acompanha currentTime (video) vs duration (instance.duration)
 * 4) libera ao chegar no fim
 */
export function useVturbWatchProgress(): UseVturbWatchProgressResult {
  const [videoCompleted, setVideoCompleted] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const watchedRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const attachedRef = useRef(false);
  const resolvedRef = useRef<ResolvedVturb | null>(null);
  const rafRef = useRef<number | null>(null);

  const markWatched = useCallback(() => {
    if (watchedRef.current) return;
    watchedRef.current = true;
    persistCompleted();
    setVideoCompleted(true);

    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (readSessionCompleted()) {
      watchedRef.current = true;
      setVideoCompleted(true);
      return;
    }

    let cancelled = false;
    let waitTimer: ReturnType<typeof setTimeout> | undefined;
    let elementWaitAttempts = 0;

    const checkProgress = () => {
      if (cancelled || watchedRef.current) return;
      const resolved = resolvedRef.current;
      if (!resolved) return;

      const currentTime = resolved.getCurrentTime();
      if (currentTime > 0.5) {
        hasPlayedRef.current = true;
      }

      if (!hasPlayedRef.current) return;

      const duration = resolved.getDuration();
      if (duration < MIN_WATCHABLE_DURATION) return;

      if (isPlaybackFinished(resolved)) {
        markWatched();
      }
    };

    const startProgressLoop = () => {
      const tick = () => {
        if (cancelled || watchedRef.current) return;
        checkProgress();
        rafRef.current = requestAnimationFrame(tick);
      };
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const attachResolved = (resolved: ResolvedVturb) => {
      if (cancelled || attachedRef.current || watchedRef.current) return;

      resolvedRef.current = resolved;
      attachedRef.current = true;
      setPlayerReady(true);

      if (typeof resolved.host.on === "function") {
        resolved.host.on("timeupdate", checkProgress);
        try {
          resolved.host.on("ended", () => {
            if (hasPlayedRef.current) markWatched();
          });
        } catch {
          // ignore
        }
      }

      resolved.host.addEventListener("video:play", () => {
        hasPlayedRef.current = true;
        startProgressLoop();
        checkProgress();
      });
      resolved.host.addEventListener("video:pause", checkProgress);
      resolved.host.addEventListener("timeupdate", checkProgress);

      startProgressLoop();
      checkProgress();
    };

    const tryAttach = () => {
      const resolved = resolveVturb(VTURB_PLAYER_ID);
      if (!resolved) return false;
      attachResolved(resolved);
      return true;
    };

    const onPlayerReady = () => {
      if (cancelled || attachedRef.current) return;
      if (tryAttach()) return;

      let retries = 0;
      const retry = () => {
        if (cancelled || attachedRef.current || watchedRef.current) return;
        if (tryAttach()) return;
        retries += 1;
        if (retries <= 40) {
          waitTimer = setTimeout(retry, 300);
        }
      };
      waitTimer = setTimeout(retry, 150);
    };

    const bindElementListener = (): boolean => {
      const el = document.getElementById(VTURB_PLAYER_ID);
      if (!el) return false;
      el.addEventListener("player:ready", onPlayerReady);
      tryAttach();
      return true;
    };

    const waitForElement = () => {
      if (cancelled) return;
      if (bindElementListener()) return;
      elementWaitAttempts += 1;
      if (elementWaitAttempts <= 40) {
        waitTimer = setTimeout(waitForElement, 250);
      }
    };

    waitForElement();

    return () => {
      cancelled = true;
      if (waitTimer) clearTimeout(waitTimer);
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      const el = document.getElementById(VTURB_PLAYER_ID);
      el?.removeEventListener("player:ready", onPlayerReady);
      attachedRef.current = false;
      resolvedRef.current = null;
    };
  }, [markWatched]);

  return { videoCompleted, playerReady };
}
