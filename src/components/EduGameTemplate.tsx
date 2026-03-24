import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, RefreshCw, Trophy, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Header from "@/components/Header";
import { trackTelemetry } from "@/lib/analytics/telemetry";

export interface GameItem {
  id: string;
  display: React.ReactNode;
  label: string;
  data?: unknown;
}

export interface EduGameTemplateProps {
  gameId: string;
  title: string;
  subtitle: string;
  learnInstruction: string;
  playInstruction: string;
  learnItems: GameItem[];
  generateLevel: () => { target: GameItem; options: GameItem[] };
  onCorrect?: () => void;
  bgClass?: string;
  accentColor?: string;
}

const ROUND_TARGET_STEPS = 5;

const EduGameTemplate: React.FC<EduGameTemplateProps> = ({
  gameId,
  title,
  subtitle,
  learnInstruction,
  playInstruction,
  learnItems,
  generateLevel,
  onCorrect,
  bgClass = "bg-[#fdfcf0]",
  accentColor = "text-accent",
}) => {
  const [mode, setMode] = useState<"learn" | "play" | "complete">("learn");
  const [target, setTarget] = useState<GameItem | null>(null);
  const [options, setOptions] = useState<GameItem[]>([]);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  const nextLevel = useCallback(() => {
    const { target, options } = generateLevel();
    setTarget(target);
    setOptions(options);
    setCelebrating(false);
  }, [generateLevel]);

  useEffect(() => {
    if (mode === "play") {
      nextLevel();
    }
  }, [mode, nextLevel]);

  const handleChoice = (choice: GameItem) => {
    if (!target) return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (choice.id === target.id) {
      setScore((s) => s + 1);
      setCelebrating(true);
      if (onCorrect) onCorrect();
      toast.success("Молодец", {
        description: `Верно: ${target.label}`,
        duration: 1000,
      });
    } else {
      toast.error("Попробуй еще раз", {
        description: `Ищем: ${target.label}`,
        duration: 800,
      });
    }

    if (nextAttempts >= ROUND_TARGET_STEPS) {
      trackTelemetry("game_complete", gameId);
      setMode("complete");
      return;
    }

    setTimeout(nextLevel, 700);
  };

  const startSession = () => {
    trackTelemetry("session_start", gameId);
    setScore(0);
    setAttempts(0);
    setMode("play");
  };

  const restartSession = () => {
    trackTelemetry("game_restart", gameId);
    setScore(0);
    setAttempts(0);
    setMode("play");
    nextLevel();
  };

  return (
    <div className={`min-h-screen ${bgClass}`}>
      <Header />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-primary hover:text-accent font-medium mb-8 bg-white px-4 py-2 rounded-full shadow-sm"
          >
            <ArrowLeft size={18} /> Назад к играм
          </Link>

          <AnimatePresence mode="wait">
            {mode === "learn" ? (
              <motion.div
                key="learn"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[2rem] border-4 border-orange-200 p-8 shadow-xl text-center"
              >
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{title}</h1>
                <p className="text-lg text-slate-600 mb-2">{subtitle}</p>
                <p className="text-base text-slate-500 mb-10">{learnInstruction}</p>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                  {learnItems.map((item) => (
                    <div key={item.id} className="flex flex-col items-center gap-4 bg-slate-50 p-6 rounded-3xl border-2 border-slate-100 italic transition-transform hover:scale-105">
                      <div className="text-6xl">{item.display}</div>
                      <span className="font-bold text-xl text-slate-700">{item.label}</span>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  data-testid={`${gameId}-start-btn`}
                  onClick={startSession}
                  className="rounded-full px-12 py-8 text-2xl font-black bg-accent hover:bg-accent/90 shadow-lg hover:scale-105 transition-all"
                >
                  Начать игру
                </Button>
              </motion.div>
            ) : mode === "complete" ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[2rem] border-4 border-emerald-200 p-8 shadow-xl text-center"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Раунд завершен</h2>
                <p className="text-lg text-slate-600 mb-3">Шагов: {attempts}/{ROUND_TARGET_STEPS}</p>
                <p className="text-base text-slate-500 mb-8">Правильных ответов: {score}</p>
                <Button
                  size="lg"
                  data-testid={`${gameId}-restart-btn`}
                  onClick={restartSession}
                  className="rounded-full px-12 py-8 text-2xl font-black bg-accent hover:bg-accent/90 shadow-lg hover:scale-105 transition-all"
                >
                  Играть снова
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="play"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[2rem] border-4 border-primary/20 p-8 shadow-xl text-center relative overflow-hidden"
              >
                {celebrating && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center text-8xl"
                  >
                    ?????
                  </motion.div>
                )}

                <div className="flex justify-between items-center mb-10 text-slate-400">
                  <Button
                    variant="ghost"
                    onClick={() => setMode("learn")}
                    className="rounded-full gap-2 hover:text-primary"
                  >
                    <Info size={18} /> Учиться
                  </Button>
                  <div className="flex items-center gap-2 bg-primary/10 text-primary px-6 py-2 rounded-full font-bold text-xl">
                    <Trophy size={20} /> {score}
                  </div>
                  <div className="w-20" />
                </div>

                {target && (
                  <motion.div key={target.id} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-700 mb-6">
                      Найди: <span className={`${accentColor} underline underline-offset-8`}>{target.label}</span>
                    </h2>
                    <div className="text-9xl mb-12 animate-bounce">{target.display}</div>
                  </motion.div>
                )}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {options.map((option, idx) => (
                    <motion.button
                      key={`${option.id}-${idx}`}
                      data-testid={`${gameId}-option-btn`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleChoice(option)}
                      className="aspect-square bg-slate-50 border-2 border-slate-100 rounded-3xl flex items-center justify-center text-6xl hover:bg-white hover:border-accent hover:shadow-lg transition-all"
                    >
                      {option.display}
                    </motion.button>
                  ))}
                </div>

                <div className="mt-12">
                  <Button
                    variant="outline"
                    onClick={() => {
                      trackTelemetry("game_restart", gameId);
                      nextLevel();
                    }}
                    className="rounded-full gap-2 opacity-50 hover:opacity-100"
                  >
                    <RefreshCw size={18} /> Другие варианты
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default EduGameTemplate;

