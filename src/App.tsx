import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const GamesPage = lazy(() => import("./pages/GamesPage"));
const AIRepetitor = lazy(() => import("./pages/AIRepetitor"));
const AirplaneAlphabet = lazy(() => import("./pages/AirplaneAlphabet"));
const CatchTheGopher = lazy(() => import("./pages/CatchTheGopher"));
const GameIframe = lazy(() => import("./components/games/GameIframe"));
const GameViewport = lazy(() => import("./components/games/GameViewport"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF7] text-stone-600 font-semibold">
      Загрузка...
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/ai-repetitor" element={<AIRepetitor />} />

            {/* Игры */}
            <Route
              path="/games/airplane-alphabet"
              element={
                <GameViewport>
                  <AirplaneAlphabet />
                </GameViewport>
              }
            />
            <Route
              path="/games/catch-the-gopher"
              element={
                <GameViewport>
                  <CatchTheGopher />
                </GameViewport>
              }
            />

            {/* Iframe игры */}
            <Route
              path="/games/math-racer"
              element={
                <GameViewport>
                  <GameIframe />
                </GameViewport>
              }
            />
            <Route
              path="/games/math-wings"
              element={
                <GameViewport>
                  <GameIframe />
                </GameViewport>
              }
            />
            <Route
              path="/games/math-warriors"
              element={
                <GameViewport>
                  <GameIframe />
                </GameViewport>
              }
            />
            <Route
              path="/games/math-snake"
              element={
                <GameViewport>
                  <GameIframe />
                </GameViewport>
              }
            />
            <Route
              path="/games/math-tetris"
              element={
                <GameViewport>
                  <GameIframe />
                </GameViewport>
              }
            />
            <Route
              path="/games/math-archery"
              element={
                <GameViewport>
                  <GameIframe />
                </GameViewport>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;