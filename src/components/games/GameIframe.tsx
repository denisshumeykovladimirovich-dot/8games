import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Maximize2, Minimize2, Play } from 'lucide-react';
import { useState, useRef, useEffect, useCallback } from 'react';
import { getGameById, type EduConfig, type Task, engine } from '@/lib/edu-platform';
import SubjectSelector from './SubjectSelector';

/**
 * GameIframe — обёртка для оригинальных HTML-игр в едином стиле сайта.
 */
export default function GameIframe() {
    const location = useLocation();
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);
    const [config, setConfig] = useState<EduConfig | null>(null);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [isBridgeReady, setIsBridgeReady] = useState(false);

    const ROUTE_MAP: Record<string, { id: string; file: string; title: string; emoji: string }> = {
        '/games/math-burnout': { id: 'math-burnout', file: 'Math Burnout Game.html', title: 'Math Burnout', emoji: '🏎️' },
        '/games/math-fighter': { id: 'math-fighter', file: 'Math Fighter Game.html', title: 'Math Fighter', emoji: '⚔️' },
        '/games/math-racer': { id: 'math-racer', file: 'MathRacer Game Perplexity.html', title: 'Math Racer', emoji: '🏁' },
        '/games/math-warriors': { id: 'math-warriors', file: 'MathWarriors Game Perplexity.html', title: 'Math Warriors', emoji: '⚔️' },
        '/games/math-ori': { id: 'math-ori', file: 'MathOri Game Perplexity.html', title: 'MathOri', emoji: '🎮' },
        '/games/math-wings': { id: 'math-wings', file: 'MathWings Combat.html', title: 'MathWings Combat', emoji: '✈️' },
        '/games/puzzle': { id: 'puzzle', file: 'Puzzle1.html', title: 'Math Puzzle', emoji: '🧩' },
        '/games/screw-out': { id: 'screw-out', file: 'wood_puzle_mathbolts_game.html', title: 'ScrewOut Math', emoji: '🔩' },
        '/games/math-tower-defense': { id: 'math-tower-defense', file: 'MathTowerDefense.html', title: 'Math Tower Defense', emoji: '🏰' },
        '/games/math-snake': { id: 'math-snake', file: 'MathSnake.html', title: 'Math Snake', emoji: '🐍' },
        '/games/math-tetris': { id: 'math-tetris', file: 'MathTetris.html', title: 'Math Tetris', emoji: '🧱' },
        '/games/math-archery': { id: 'math-archery', file: 'MathArchery.html', title: 'Math Archery', emoji: '🎯' },
        '/games/math-runner': { id: 'math-runner', file: 'MathRunner.html', title: 'Math Runner', emoji: '🏃' },
    };

    const gameEntry = ROUTE_MAP[location.pathname];

    const sendTasksToIframe = useCallback((tasks: Task[]) => {
        const targetWindow = iframeRef.current?.contentWindow;
        if (!targetWindow) {
            console.warn('Platform: Cannot send tasks, iframe not ready');
            return;
        }

        console.log('Platform: Sending tasks to iframe', tasks);
        targetWindow.postMessage(
            {
                type: 'CODEX_TASKS',
                tasks,
            },
            window.location.origin,
        );
    }, []);

    const configRef = useRef<EduConfig | null>(null);
    useEffect(() => {
        console.log('Platform: Config updated', config);
        configRef.current = config;
    }, [config]);

    useEffect(() => {
        console.log('Platform: Message listener MOUNTED');

        const handleMessage = (event: MessageEvent) => {
            console.log('Platform: [INCOMING MESSAGE]', {
                origin: event.origin,
                type: event.data?.type,
                hasPayload: !!event.data?.payload,
                gameStarted,
            });

            const iframeWindow = iframeRef.current?.contentWindow;
            const isAuthorized =
                event.origin === window.location.origin &&
                !!iframeWindow &&
                event.source === iframeWindow;

            if (!isAuthorized) {
                console.warn('Platform: Message source rejected:', event.origin);
                return;
            }

            const { type, payload } = event.data;
            const currentConfig = configRef.current;

            if (type === 'EDU_BRIDGE_READY') {
                console.log('Platform: Handshake EDU_BRIDGE_READY received. Bridge is active.');
                setIsBridgeReady(true);

                if (currentConfig) {
                    console.log('Platform: Sending initial tasks batch to iframe');
                    const initialTasks = Array.from({ length: 5 }, () => {
                        const t = engine.getNextTask(currentConfig);
                        if (t) return { ...t, question: `CORE: ${t.question}` };
                        return null;
                    }).filter(Boolean) as Task[];
                    sendTasksToIframe(initialTasks);

                    console.log('Platform: Sending START_GAME signal');
                    iframeRef.current?.contentWindow?.postMessage({ type: 'CODEX_START_GAME' }, window.location.origin);
                } else {
                    console.warn('Platform: Config is missing, cannot send tasks yet.');
                }
            }

            if (type === 'CODEX_TASK_RESULT') {
                console.log('Platform: Task result verified:', payload);
            }

            if (type === 'CODEX_TASK_REQUEST') {
                console.log('Platform: Task request received from game');
                if (currentConfig) {
                    const moreTasks = Array.from({ length: 3 }, () => {
                        const t = engine.getNextTask(currentConfig);
                        if (t) return { ...t, question: `CORE: ${t.question}` };
                        return null;
                    }).filter(Boolean) as Task[];
                    sendTasksToIframe(moreTasks);
                    setIsBridgeReady(true);
                }
            }
        };

        window.addEventListener('message', handleMessage);
        return () => {
            console.log('Platform: Message listener UNMOUNTED');
            window.removeEventListener('message', handleMessage);
        };
    }, [sendTasksToIframe, gameStarted]);

    if (!gameEntry) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center text-foreground">
                <p>Игра не найдена</p>
            </div>
        );
    }

    const gameInfo = getGameById(gameEntry.id);

    const handleStart = (eduConfig: EduConfig) => {
        setConfig(eduConfig);
        setGameStarted(true);
    };

    const params = config ? `?subject=${config.subject}&mode=${config.mode}&level=${config.level}` : '';
    const src = `/games/originals/${encodeURIComponent(gameEntry.file)}${params}`;

    if (isFullscreen) {
        return (
            <div className="fixed inset-0 z-50 bg-black flex flex-col">
                <button
                    onClick={() => setIsFullscreen(false)}
                    className="absolute top-3 right-3 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-lg transition"
                    title="Выйти из полноэкранного"
                >
                    <Minimize2 size={20} />
                </button>
                <iframe
                    ref={iframeRef}
                    src={src}
                    title={gameEntry.title}
                    className="flex-1 w-full border-none"
                    sandbox="allow-scripts allow-same-origin"
                    allow="fullscreen"
                />
            </div>
        );
    }

    return (
        <div className="w-full h-full bg-background flex flex-col">
            <div className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition font-medium"
                        >
                            <ArrowLeft size={16} />
                            Игры
                        </Link>
                        <span className="text-border">/</span>
                        <span className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                            <span>{gameEntry.emoji}</span>
                            {gameEntry.title}
                        </span>
                    </div>
                    {gameStarted && (
                        <div className="flex items-center gap-4">
                            {isBridgeReady ? (
                                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Bridge Active</span>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full">
                                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                                    <span className="text-[10px] text-yellow-500 font-bold uppercase tracking-wider">Connecting...</span>
                                </div>
                            )}
                            <button
                                onClick={() => setIsFullscreen(true)}
                                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition"
                                title="На весь экран"
                            >
                                <Maximize2 size={16} />
                                <span className="hidden sm:inline">Полный экран</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className={`flex-1 ${gameStarted ? 'bg-black' : 'bg-background flex items-center justify-center p-4'}`}>
                {!gameStarted ? (
                    <div className="max-w-4xl w-full">
                        {gameInfo ? (
                            <div className="bg-card rounded-2xl border border-border shadow-2xl relative overflow-hidden">
                                <SubjectSelector game={gameInfo} onStart={handleStart} />
                            </div>
                        ) : (
                            <div className="text-center p-12 bg-card rounded-2xl border border-border">
                                <h2 className="text-2xl font-bold mb-4">{gameEntry.title}</h2>
                                <button
                                    onClick={() => setGameStarted(true)}
                                    className="flex items-center gap-2 mx-auto px-8 py-3 bg-accent text-accent-foreground rounded-xl font-bold hover:scale-105 transition-all"
                                >
                                    <Play size={20} /> ИГРАТЬ
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <iframe
                        ref={iframeRef}
                        src={src}
                        title={gameEntry.title}
                        className="w-full h-full border-none"
                        sandbox="allow-scripts allow-same-origin"
                        allow="fullscreen"
                    />
                )}
            </div>
        </div>
    );
}