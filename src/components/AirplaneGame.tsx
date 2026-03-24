import { useEffect, useRef, useState, useCallback } from "react";
import airplaneImg from "@/assets/airplane-alphabet/airplane.png";
import cloudImg from "@/assets/airplane-alphabet/cloud.png";
import mountainsImg from "@/assets/airplane-alphabet/mountains.png";
import { getNextTask, checkAnswer, type Task, type EduConfig, getGameById } from "@/lib/edu-platform";
import SubjectSelector from "./games/SubjectSelector";
import { trackTelemetry } from "@/lib/analytics/telemetry";

const norm = (s: string) => s.trim().toUpperCase().replace(/Ё/g, "Е");

interface CloudObj {
  id: number;
  x: number;
  y: number;
  speed: number;
  scale: number;
}

type Screen = "menu" | "setup" | "game" | "overlay";

const AirplaneGame = () => {
  const playfieldRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef(0);
  const lastCloudSpawnRef = useRef(0);
  const cloudIdRef = useRef(0);

  const [screen, setScreen] = useState<Screen>("menu");
  const [eduConfig, setEduConfig] = useState<EduConfig | null>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [inputVal, setInputVal] = useState("");
  const [paused, setPaused] = useState(true);
  const [overlayInfo, setOverlayInfo] = useState<{ title: string; text: string } | null>(null);
  const [shaking, setShaking] = useState(false);

  const planeYRef = useRef(240);
  const velocityRef = useRef(0);
  const livesRef = useRef(3);
  const pausedRef = useRef(true);
  const cloudsRef = useRef<CloudObj[]>([]);
  const [planeY, setPlaneY] = useState(240);
  const [clouds, setClouds] = useState<CloudObj[]>([]);

  const typedProgressRef = useRef(0);
  const currentTaskRef = useRef<Task | null>(null);
  const scoreRef = useRef(0);

  const gameInfo = getGameById('airplane-alphabet')!;

  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { livesRef.current = lives; }, [lives]);
  useEffect(() => { currentTaskRef.current = currentTask; }, [currentTask]);
  useEffect(() => { scoreRef.current = score; }, [score]);

  const spawnTask = useCallback(() => {
    if (!eduConfig) return;
    const task = getNextTask(eduConfig);
    if (task) {
      setCurrentTask(task);
      currentTaskRef.current = task;
      typedProgressRef.current = 0;
      setInputVal("");
    }
  }, [eduConfig]);

  const startGame = useCallback((config: EduConfig) => {
    setEduConfig(config);
    setScore(0); scoreRef.current = 0;
    setLives(3); livesRef.current = 3;
    setInputVal("");
    typedProgressRef.current = 0;
    setOverlayInfo(null);
    setPaused(false); pausedRef.current = false;
    setScreen("game");

    cloudsRef.current = [];
    setClouds([]);

    const h = playfieldRef.current?.clientHeight || 600;
    planeYRef.current = h * 0.4;
    velocityRef.current = 0;
    setPlaneY(planeYRef.current);

    setTimeout(() => spawnTask(), 100);
  }, [spawnTask]);

  useEffect(() => {
    const loop = (t: number) => {
      const dt = lastTimeRef.current ? (t - lastTimeRef.current) / 16 : 1;
      lastTimeRef.current = t;

      if (!pausedRef.current && screenRef.current === "game") {
        velocityRef.current += 0.0085;
        planeYRef.current += velocityRef.current;

        const fieldH = playfieldRef.current?.clientHeight || 600;
        if (planeYRef.current > fieldH - 120) {
          livesRef.current -= 1;
          if (livesRef.current <= 0) {
            setLives(0);
            setOverlayInfo({ title: "Игра окончена", text: `Ваш результат: ${scoreRef.current}` });
            pausedRef.current = true;
            setPaused(true);
            setScreen("overlay");
            trackTelemetry("game_complete", "airplane-alphabet");
          } else {
            setLives(livesRef.current);
          }
          planeYRef.current = fieldH * 0.25;
          velocityRef.current = 0;
        }
        if (planeYRef.current < 0) { planeYRef.current = 0; velocityRef.current = 0; }

        setPlaneY(planeYRef.current);

        const updated = cloudsRef.current.map(c => ({ ...c, x: c.x - c.speed * dt * 60 })).filter(c => c.x > -200);
        if (t - lastCloudSpawnRef.current > 5000 && updated.length < 3) {
          const top = Math.random() * 120 + 10;
          const scale = 0.7 + Math.random();
          const base = 0.03;
          const hBoost = (140 - Math.min(top, 140)) / 140;
          const speed = Math.max(0.02, base + 0.08 * hBoost + Math.random() * 0.02);
          updated.push({ id: cloudIdRef.current++, x: 520, y: top, speed, scale });
          lastCloudSpawnRef.current = t;
        }
        cloudsRef.current = updated;
        setClouds([...updated]);
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const screenRef = useRef(screen);
  useEffect(() => { screenRef.current = screen; }, [screen]);

  const handleInput = (val: string) => {
    if (pausedRef.current) return;
    setInputVal(val);

    const typed = norm(val);
    const target = norm(String(currentTaskRef.current?.correctAnswer || ""));

    if (!target.startsWith(typed)) {
      setShaking(true);
      setTimeout(() => setShaking(false), 300);
      setInputVal(String(currentTaskRef.current?.correctAnswer || "").slice(0, typedProgressRef.current));
      return;
    }

    const newlyCorrect = typed.length - typedProgressRef.current;
    if (newlyCorrect > 0) {
      velocityRef.current += -1.0 * newlyCorrect;
      typedProgressRef.current = typed.length;
    }

    if (typed.length === target.length && target.length > 0) {
      const newScore = scoreRef.current + 10;
      setScore(newScore);
      scoreRef.current = newScore;

      // Используем checkAnswer для логирования прогресса
      checkAnswer(currentTaskRef.current?.correctAnswer, currentTaskRef.current!);

      setTimeout(() => spawnTask(), 100);
    }
  };

  const currentQuestionText = currentTask?.question || "";

  // MENU
  if (screen === "menu") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] p-6 bg-card rounded-2xl border border-border shadow-xl">
        <h1 className="text-4xl font-bold text-foreground mb-4">Airplane Alphabet</h1>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          Лети на самолёте и собирай ответы! Вводи текст, чтобы самолёт поднимался ввысь.
        </p>
        <button
          data-testid="airplane-menu-play-btn"
          onClick={() => setScreen("setup")}
          className="px-8 py-3 bg-accent text-accent-foreground rounded-xl font-bold text-lg hover:scale-105 transition-transform"
        >
          ИГРАТЬ
        </button>
        <div className="mt-12 opacity-50 grayscale flex gap-8">
          <img src={airplaneImg} alt="" className="w-32" />
        </div>
      </div>
    );
  }

  // SETUP
  if (screen === "setup") {
    return (
      <div className="bg-card rounded-2xl border border-border shadow-xl">
        <SubjectSelector game={gameInfo} onStart={startGame} />
        <button
          onClick={() => setScreen("menu")}
          className="absolute top-4 left-4 text-muted-foreground hover:text-foreground text-sm"
        >
          ← Назад
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        {/* Game Center */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-2 font-bold text-foreground text-lg w-full">
            <span>Очки: {score} | Жизни: {lives}</span>
            <div className="flex-1" />
            <button onClick={() => setPaused(!paused)} className="px-4 py-1.5 rounded-lg bg-accent text-accent-foreground font-bold text-sm">
              {paused ? "Продолжить" : "Пауза"}
            </button>
          </div>

          <div
            ref={playfieldRef}
            className={`relative w-[340px] sm:w-[500px] h-[450px] sm:h-[600px] rounded-xl border-2 border-border overflow-hidden select-none ${shaking ? "animate-shake" : ""}`}
            style={{ background: "linear-gradient(#8fd3ff, #d7f0ff)" }}
          >
            <div
              className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none"
              style={{ top: planeY, height: "15%" }}
            >
              <img src={airplaneImg} alt="Самолёт" className="h-full w-auto" style={{ imageRendering: "pixelated" }} />
            </div>

            {clouds.map(c => (
              <div key={c.id} className="absolute z-[4]" style={{ left: c.x, top: c.y, transform: `scale(${c.scale})` }}>
                <img src={cloudImg} alt="" className="w-[90px]" style={{ imageRendering: "pixelated" }} />
              </div>
            ))}

            <div
              className="absolute bottom-0 left-0 w-[200%] h-[55%] z-[1]"
              style={{
                backgroundImage: `url(${mountainsImg})`,
                backgroundRepeat: "repeat-x",
                backgroundPosition: "bottom",
                backgroundSize: "auto 100%",
                animation: (paused || screen !== "game") ? "none" : "scroll-mountains 60s linear infinite",
              }}
            />

            <form
              className="absolute bottom-0 w-full p-2 flex flex-col gap-2 z-10"
              style={{ background: "rgba(255,255,255,0.85)", borderTop: "1px solid #c3d8e6" }}
              onSubmit={e => { e.preventDefault(); handleInput(inputVal); }}
            >
              <div className="bg-white border border-border rounded-md px-3 py-2 text-xl font-bold text-center">
                {currentQuestionText}
              </div>
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  disabled={paused || screen !== "game"}
                  placeholder="Введите ответ"
                  className="flex-1 text-lg px-3 py-1.5 rounded-md border border-border bg-white text-foreground"
                  onChange={e => handleInput(e.target.value)}
                  autoComplete="off"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={paused || screen !== "game"}
                  className="bg-accent text-accent-foreground font-bold px-4 py-1.5 rounded-md disabled:opacity-50"
                >
                  OK
                </button>
              </div>
            </form>

            {(screen === "overlay" || overlayInfo) && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                <div className="bg-card rounded-xl p-8 text-center w-80 shadow-2xl transition-all scale-110">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{overlayInfo?.title}</h3>
                  <p className="text-muted-foreground mb-6">{overlayInfo?.text}</p>
                  <div className="flex flex-col gap-2">
                    <button
                      data-testid="airplane-restart-btn"
                      onClick={() => {
                        trackTelemetry("game_restart", "airplane-alphabet");
                        startGame(eduConfig!);
                      }}
                      className="bg-accent text-accent-foreground font-bold px-5 py-3 rounded-xl shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
                    >
                      Играть снова
                    </button>
                    <button
                      onClick={() => setScreen("menu")}
                      className="text-muted-foreground hover:text-foreground text-sm font-medium mt-2"
                    >
                      В меню
                    </button>
                  </div>
                </div>
              </div>
            )}

            {paused && screen === "game" && !overlayInfo && (
              <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] z-[15] pointer-events-none flex items-center justify-center">
                <div className="bg-white/90 px-6 py-2 rounded-full text-black font-bold shadow-lg">ПАУЗА</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-mountains {
          from { background-position: 0 bottom; }
          to { background-position: -1000px bottom; }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        @keyframes shake {
          0% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-3px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </>
  );
};

export default AirplaneGame;


