import { type ReactNode, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { inferGameIdFromPath, trackTelemetry } from "@/lib/analytics/telemetry";

interface GameViewportProps {
  children: ReactNode;
}

export default function GameViewport({ children }: GameViewportProps) {
  const location = useLocation();

  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  useEffect(() => {
    const gameId = inferGameIdFromPath(location.pathname);
    if (gameId) {
      trackTelemetry("game_open", gameId);
    }
  }, [location.pathname]);

  return (
    <div className="fixed inset-0 z-40 grid place-items-center overflow-hidden bg-[#FFFDF7]">
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-amber-200/10 rounded-full blur-[120px] pointer-events-none" />
      <div
        data-testid="game-viewport-square"
        className="relative shrink-0 overflow-hidden w-full h-full"
      >
        <div className="w-full h-full overflow-auto">{children}</div>
      </div>
    </div>
  );
}
