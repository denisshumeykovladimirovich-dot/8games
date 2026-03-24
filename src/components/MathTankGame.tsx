import { useState, useRef, useEffect, useCallback } from "react";
import tankImg from "@/assets/math-tank/tank.png";
import zombieImg from "@/assets/math-tank/zombie.png";
import bulletImg from "@/assets/math-tank/bullet.png";
import explosionImg from "@/assets/math-tank/explosion.png";
import backgroundImg from "@/assets/math-tank/background.png";
import { getNextTask, checkAnswer, type Task, type EduConfig, getGameById } from "@/lib/edu-platform";
import SubjectSelector from "./games/SubjectSelector";
import { trackTelemetry } from "@/lib/analytics/telemetry";

interface Zombie {
  id: number;
  x: number;
}

interface Explosion {
  id: number;
  x: number;
}

interface BulletState {
  id: number;
  x: number;
}

const GAME_WIDTH = 900;
const GAME_HEIGHT = 500;
const TANK_LEFT = 60;
const ZOMBIE_WIDTH = 70;
const TANK_ZONE = 200;

type Screen = "menu" | "setup" | "game" | "win" | "lose";

const GameStyles = () => (
  <style>{`
    @keyframes zombie-walk {
      0%, 100% { transform: rotate(-3deg) translateY(0); }
      25% { transform: rotate(3deg) translateY(-4px); }
      50% { transform: rotate(-3deg) translateY(0); }
      75% { transform: rotate(2deg) translateY(-2px); }
    }
    @keyframes tank-idle {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-3px); }
    }
    @keyframes bg-scroll {
      0% { background-position: 0% center; }
      100% { background-position: 100% center; }
    }
    @keyframes explosion-pop {
      0% { transform: scale(0.25); opacity: 1; }
      50% { transform: scale(1.5); opacity: 1; }
      100% { transform: scale(1); opacity: 0; }
    }
    .zombie-animated {
      animation: zombie-walk 0.4s ease-in-out infinite;
      transform-origin: bottom center;
    }
    .tank-animated {
      animation: tank-idle 1.2s ease-in-out infinite;
    }
    .bg-scrolling {
      animation: bg-scroll 60s linear infinite;
      background-size: auto 100% !important;
      background-repeat: repeat-x !important;
    }
    .zombie-flip {
      transform: scaleX(-1);
    }
  `}</style>
);

const MathTankGame = () => {
  const [screen, setScreen] = useState<Screen>("menu");
  const [eduConfig, setEduConfig] = useState<EduConfig | null>(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(240);
  const [question, setQuestion] = useState({ text: "", answer: "" as string | number });
  const [options, setOptions] = useState<(string | number)[]>([]);
  const currentTaskRef = useRef<Task | null>(null);
  const [zombies, setZombies] = useState<Zombie[]>([]);
  const [bullets, setBullets] = useState<BulletState[]>([]);
  const [explosions, setExplosions] = useState<Explosion[]>([]);

  const gameInfo = getGameById('math-tank')!;
  const targetScore = (eduConfig?.level || 1) * 10;
  const speed = 0.3 + (eduConfig?.level || 1) * 0.04;

  const livesRef = useRef(lives);
  const scoreRef = useRef(score);
  const zombiesRef = useRef(zombies);
  const bulletsRef = useRef(bullets);
  const screenRef = useRef(screen);
  const speedRef = useRef(speed);
  const nextId = useRef(0);
  const completionTrackedRef = useRef(false);

  useEffect(() => { livesRef.current = lives; }, [lives]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { zombiesRef.current = zombies; }, [zombies]);
  useEffect(() => { bulletsRef.current = bullets; }, [bullets]);
  useEffect(() => { screenRef.current = screen; }, [screen]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  const spawnQuestion = useCallback(() => {
    if (!eduConfig) return;
    const task = getNextTask(eduConfig);
    if (task) {
      currentTaskRef.current = task;
      setQuestion({ text: task.question, answer: task.correctAnswer });
      setOptions(task.options || [task.correctAnswer]);
    }
    setZombies([{ id: nextId.current++, x: GAME_WIDTH - ZOMBIE_WIDTH - 10 }]);
  }, [eduConfig]);

  const startGame = useCallback((config: EduConfig) => {
    setEduConfig(config);
    setScreen("game");
    setLives(3);
    setScore(0);
    setTime(240);
    setZombies([]);
    setBullets([]);
    setExplosions([]);
    completionTrackedRef.current = false;
    // Небольшая задержка, чтобы стейт eduConfig успел обновиться
    setTimeout(() => spawnQuestion(), 100);
  }, [spawnQuestion]);

  useEffect(() => {
    if ((screen === "win" || screen === "lose") && !completionTrackedRef.current) {
      trackTelemetry("game_complete", "math-tank");
      completionTrackedRef.current = true;
    }
  }, [screen]);

  // Специфический эффект для первого вопроса после установки конфига
  useEffect(() => {
    if (screen === "game" && eduConfig && !currentTaskRef.current) {
      spawnQuestion();
    }
  }, [screen, eduConfig, spawnQuestion]);

  // Timer
  useEffect(() => {
    if (screen !== "game") return;
    const interval = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          setScreen("lose");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [screen]);

  // Game loop: move zombies & bullets
  useEffect(() => {
    if (screen !== "game") return;
    const interval = setInterval(() => {
      // Move zombies
      setZombies((prev) => {
        const updated = prev.map((z) => ({ ...z, x: z.x - speedRef.current }));
        const reached = updated.filter((z) => z.x < TANK_ZONE);
        if (reached.length > 0) {
          const newLives = livesRef.current - 1;
          setLives(newLives);
          if (newLives <= 0) {
            setScreen("lose");
            return [];
          }
          // Remove reached zombies, spawn new question
          const remaining = updated.filter((z) => z.x >= TANK_ZONE);
          setTimeout(() => {
            if (screenRef.current === "game") spawnQuestion();
          }, 300);
          return remaining;
        }
        return updated;
      });

      // Move bullets
      setBullets((prev) => {
        const updated = prev.map((b) => ({ ...b, x: b.x + 12 }));
        const active: BulletState[] = [];
        const hitPositions: number[] = [];

        updated.forEach((b) => {
          // Check collision with any zombie
          const hitZombie = zombiesRef.current.find(
            (z) => b.x + 30 >= z.x && b.x < z.x + ZOMBIE_WIDTH
          );
          if (hitZombie) {
            hitPositions.push(hitZombie.x);
          } else if (b.x < GAME_WIDTH) {
            active.push(b);
          }
        });

        if (hitPositions.length > 0) {
          // Create explosions
          setExplosions((prev) => [
            ...prev,
            ...hitPositions.map((x) => ({ id: nextId.current++, x })),
          ]);
          // Remove hit zombies
          setZombies([]);

          const newScore = scoreRef.current + 1;
          setScore(newScore);

          if (newScore >= targetScore) {
            setTimeout(() => setScreen("win"), 500);
          } else {
            setTimeout(() => {
              if (screenRef.current === "game") spawnQuestion();
            }, 700);
          }
        }

        return active;
      });

      // Clean up explosions
      setExplosions((prev) => prev); // explosions cleaned by timeout
    }, 16);
    return () => clearInterval(interval);
  }, [screen, spawnQuestion, targetScore]);

  // Explosion cleanup
  useEffect(() => {
    if (explosions.length === 0) return;
    const timeout = setTimeout(() => setExplosions([]), 400);
    return () => clearTimeout(timeout);
  }, [explosions]);

  const handleAnswer = (answer: string | number) => {
    const task = currentTaskRef.current;
    const isCorrect = task ? checkAnswer(answer, task).correct : answer === question.answer;
    if (isCorrect) {
      // Shoot!
      setBullets((prev) => [...prev, { id: nextId.current++, x: TANK_LEFT + 200 }]);
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives <= 0) setScreen("lose");
    }
  };

  // MENU
  if (screen === "menu") {
    return (
      <div
        className="relative w-full rounded-2xl overflow-hidden border border-border shadow-2xl"
        style={{
          aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}`,
          maxWidth: GAME_WIDTH,
          margin: "0 auto",
          backgroundImage: `url(${backgroundImg})`,
          backgroundSize: "auto 100%",
          backgroundPosition: "left center",
          backgroundRepeat: "repeat-x",
        }}
      >
        <GameStyles />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center gap-5 p-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">MATH TANK</h2>
          <p className="text-white/70 max-w-md text-center">Обороняйте планету от зомби! Правильные ответы дают танку энергию для выстрела.</p>

          <button
            data-testid="math-tank-menu-play-btn"
            onClick={() => setScreen("setup")}
            className="px-10 py-3 bg-green-700 hover:bg-green-600 text-white text-xl font-bold rounded-xl transition-all shadow-xl hover:scale-105"
          >
            ИГРАТЬ
          </button>

          <img src={tankImg} alt="tank" className="absolute bottom-2 left-8 w-40 md:w-52 drop-shadow-lg tank-animated" style={{ imageRendering: "pixelated" }} />
          <img src={zombieImg} alt="zombie" className="absolute bottom-2 right-8 w-14 md:w-20 drop-shadow-lg zombie-animated" style={{ imageRendering: "pixelated" }} />
        </div>
      </div>
    );
  }

  // SETUP
  if (screen === "setup") {
    return (
      <div
        className="relative w-full rounded-2xl overflow-hidden border border-border shadow-2xl bg-card"
        style={{
          minHeight: GAME_HEIGHT,
          maxWidth: GAME_WIDTH,
          margin: "0 auto",
        }}
      >
        <SubjectSelector game={gameInfo} onStart={startGame} />
        <button
          onClick={() => setScreen("menu")}
          className="absolute top-4 left-4 text-muted-foreground hover:text-foreground text-sm flex items-center gap-1"
        >
          ← Назад
        </button>
      </div>
    );
  }

  // WIN / LOSE
  if (screen === "win" || screen === "lose") {
    return (
      <div
        className="relative w-full rounded-2xl overflow-hidden border border-border shadow-2xl"
        style={{
          aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}`,
          maxWidth: GAME_WIDTH,
          margin: "0 auto",
          backgroundImage: `url(${backgroundImg})`,
          backgroundSize: "auto 100%",
          backgroundPosition: "left center",
          backgroundRepeat: "repeat-x",
        }}
      >
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-6 p-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            {screen === "win" ? "🎉 Уровень пройден!" : "💀 Игра окончена"}
          </h2>
          <p className="text-white/80 text-lg">
            {screen === "win"
              ? `Вы решили ${targetScore} примеров!`
              : `Вы решили ${score} из ${targetScore} примеров`}
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setScreen("menu")}
              className="px-6 py-3 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-all"
            >
              Меню
            </button>
            <button
              data-testid="math-tank-restart-btn"
              onClick={() => {
                trackTelemetry("game_restart", "math-tank");
                startGame(eduConfig!);
              }}
              className="px-6 py-3 bg-green-700 text-white font-bold rounded-xl hover:bg-green-600 transition-all"
            >
              Играть снова
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GAME
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden border border-border shadow-2xl select-none bg-scrolling"
      style={{
        aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}`,
        maxWidth: GAME_WIDTH,
        margin: "0 auto",
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "auto 100%",
        backgroundPosition: "0% center",
        backgroundRepeat: "repeat-x",
      }}
    >
      <GameStyles />
      {/* HUD */}
      <div className="absolute top-3 left-4 flex items-center gap-4 text-white text-lg md:text-xl font-bold z-10 drop-shadow-lg">
        <span>{"❤️".repeat(lives)}</span>
        <span>⏱ {time}</span>
        <span>🧟 {score}/{targetScore}</span>
      </div>

      <button
        onClick={() => setScreen("menu")}
        className="absolute top-3 right-4 px-3 py-1.5 bg-black/50 border border-white/30 text-white text-sm rounded-lg hover:bg-black/70 transition-all z-10"
      >
        Меню
      </button>

      {/* Question */}
      <div className="absolute top-16 md:top-20 w-full text-center z-10">
        <div className="inline-flex items-center gap-3 md:gap-5 px-6 py-3 md:px-8 md:py-4 border-2 border-white/50 rounded-2xl bg-black/60 backdrop-blur-sm">
          <span className="text-white text-2xl md:text-4xl font-bold max-w-[300px] break-words">{question.text}</span>
          <div className="flex gap-2">
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className="min-w-[48px] h-12 md:min-w-[56px] md:h-14 px-3 text-lg md:text-xl font-bold rounded-lg bg-white/90 text-gray-900 hover:bg-green-400 hover:text-white transition-all active:scale-90 shadow-md flex items-center justify-center"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tank */}
      <img
        src={tankImg}
        alt="tank"
        className="absolute bottom-2 w-44 md:w-56 drop-shadow-lg tank-animated"
        style={{ left: TANK_LEFT, imageRendering: "pixelated" }}
      />

      {/* Zombies */}
      {zombies.map((z) => (
        <img
          key={z.id}
          src={zombieImg}
          alt="zombie"
          className="absolute bottom-[36px] w-20 md:w-[105px] drop-shadow-lg zombie-animated"
          style={{ left: z.x, imageRendering: "pixelated" }}
        />
      ))}

      {/* Bullets */}
      {bullets.map((b) => (
        <img
          key={b.id}
          src={bulletImg}
          alt="bullet"
          className="absolute bottom-16 w-8 md:w-10"
          style={{ left: b.x }}
        />
      ))}

      {/* Explosions */}
      {explosions.map((e) => (
        <img
          key={e.id}
          src={explosionImg}
          alt="explosion"
          className="absolute bottom-2 w-20 md:w-28"
          style={{ left: e.x, animation: 'explosion-pop 0.5s ease-out forwards' }}
        />
      ))}
    </div>
  );
};

export default MathTankGame;
