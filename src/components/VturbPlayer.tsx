"use client";

import {
  createElement,
  useEffect,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  VTURB_PLAYER_ID,
  VTURB_SCRIPT_ID,
  VTURB_SCRIPT_SRC,
} from "@/lib/vturb";

function PlayerShell({ children }: { children?: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-xl bg-black">
      {children}
    </div>
  );
}

/**
 * Embed oficial VTurb — só monta o web component e injeta o script uma vez.
 * Não contém lógica de progresso (ver useVturbWatchProgress).
 */
export default function VturbPlayer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    let cancelled = false;

    const timer = window.setTimeout(() => {
      if (cancelled) return;

      const playerElement = document.getElementById(VTURB_PLAYER_ID);
      if (!playerElement) return;

      // Evita reinjetar o script (Strict Mode / remount)
      if (
        document.getElementById(VTURB_SCRIPT_ID) ||
        document.querySelector(`script[src="${VTURB_SCRIPT_SRC}"]`) ||
        window.__vturbPlayerLoaded
      ) {
        return;
      }

      window.__vturbPlayerLoaded = true;

      const script = document.createElement("script");
      script.id = VTURB_SCRIPT_ID;
      script.src = VTURB_SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [mounted]);

  if (!mounted) {
    return (
      <PlayerShell>
        <div className="w-full" style={{ aspectRatio: "9 / 16" }} />
      </PlayerShell>
    );
  }

  const playerStyle: CSSProperties = {
    display: "block",
    margin: "0 auto",
    width: "100%",
    maxWidth: "400px",
  };

  const placeholderStyle: CSSProperties = {
    position: "relative",
    width: "100%",
    padding: "177.77777777777777% 0 0",
    zIndex: 0,
    backgroundColor: "black",
  };

  return (
    <PlayerShell>
      {createElement(
        "vturb-smartplayer",
        { id: VTURB_PLAYER_ID, style: playerStyle },
        createElement("div", {
          className: "vturb-player-placeholder",
          style: placeholderStyle,
        })
      )}
    </PlayerShell>
  );
}
