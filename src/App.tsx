import { useRef, useState, useEffect } from 'react';
import { CameraFeed } from './components/CameraFeed';
import { SealTimeline } from './components/SealTimeline';
import { JutsuResult } from './components/JutsuResult';
import { useHandTracking } from './hooks/useHandTracking';
import type { Seal } from './cv/sealClassifier';
import { resolveJutsu } from './cv/jutsuResolver';
import { Hand, Dumbbell } from 'lucide-react';
import { useSealTrainer } from './hooks/useSealTrainer';
import { TrainingPanel } from './components/TrainingPanel';

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [jutsu, setJutsu] = useState<string | null>(null);
  const [debugMode, setDebugMode] = useState(true);
  const [showReference, setShowReference] = useState(false);
  const [trainingMode, setTrainingMode] = useState(false);

  const { trainedSeals, saveSeal, deleteSeal } = useSealTrainer();

  // Cast refs to required type since we know they are attached to DOM elements
  const { isLoaded, currentSeal, getLatestHands } = useHandTracking(
    videoRef as React.RefObject<HTMLVideoElement>,
    canvasRef as React.RefObject<HTMLCanvasElement>,
    trainedSeals // Pass custom data to hook for classification
  );

  const [sequence, setSequence] = useState<Seal[]>([]);

  const handleCapture = (seal: string) => {
    const hands = getLatestHands();
    if (hands.left && hands.right) {
      saveSeal(seal, hands.left, hands.right);
    } else {
      alert("Hands not detected! Make sure both hands are visible."); // Simple feedback
    }
  };

  // Initialize MediaPipe handled in hook

  // Handle Seal Updates
  useEffect(() => {
    if (currentSeal === "Unknown") return;

    setSequence(prev => {
      const last = prev[prev.length - 1];
      if (last === currentSeal) return prev;

      const newSeq = [...prev, currentSeal as Seal];

      // Check Jutsu
      const resolvedJutsu = resolveJutsu(newSeq);
      if (resolvedJutsu) {
        setJutsu(resolvedJutsu);
      }

      return newSeq;
    });

  }, [currentSeal]);

  // Auto-clear sequence handling
  const unknownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (currentSeal === "Unknown") {
      unknownTimerRef.current = setTimeout(() => {
        setSequence([]);
        setJutsu(null);
      }, 1000);
    } else {
      if (unknownTimerRef.current) clearTimeout(unknownTimerRef.current);
    }
    return () => {
      if (unknownTimerRef.current) clearTimeout(unknownTimerRef.current);
    };
  }, [currentSeal]);

  // Lock input logic (Jutsu cooldown)
  useEffect(() => {
    if (jutsu) {
      const t = setTimeout(() => {
        setJutsu(null);
        setSequence([]); // Clear sequence after successfully casting?
      }, 3000); // 3 seconds display
      return () => clearTimeout(t);
    }
  }, [jutsu]);


  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center py-8 font-sans">

      {/* Header */}
      <header className="mb-8 text-center space-y-2">
        <div className="inline-flex items-center justify-center p-3 bg-red-600 rounded-full mb-2 shadow-lg shadow-red-900/50">
          <Hand className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 font-ninja">
          Naruto Seal Detector
        </h1>
        <p className="text-neutral-400 text-sm font-ninja tracking-widest">Perform hand seals to activate jutsu</p>

        <div className="flex gap-2 justify-center mt-4">
          <button
            onClick={() => setShowReference(!showReference)}
            className="text-xs bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-4 py-1.5 rounded-full transition-colors border border-neutral-700"
          >
            {showReference ? "Hide Reference" : "Show Hand Seals"}
          </button>
          <button
            onClick={() => setTrainingMode(!trainingMode)}
            className={`text-xs px-4 py-1.5 rounded-full transition-colors border flex items-center gap-2 ${trainingMode
              ? "bg-yellow-500 text-black border-yellow-600 hover:bg-yellow-400"
              : "bg-neutral-800 text-neutral-300 border-neutral-700 hover:bg-neutral-700"
              }`}
          >
            <Dumbbell size={14} />
            {trainingMode ? "Exit Dojo" : "Enter Dojo"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={`w-full ${showReference || trainingMode ? 'max-w-7xl' : 'max-w-4xl'} px-4 flex flex-col gap-6 transition-all duration-500`}>

        {/* Camera Section + Side Panel */}
        <div className="flex flex-col lg:flex-row gap-4 items-start justify-center">

          {/* Main Video Area */}
          <div className="relative group w-full lg:flex-1">
            <CameraFeed
              ref={null}
              videoRef={videoRef as React.RefObject<HTMLVideoElement>}
              canvasRef={canvasRef as React.RefObject<HTMLCanvasElement>}
            />

            {/* Overlay for Loading */}
            {!isLoaded && (
              <div className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-xl z-20">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-red-500 font-bold tracking-widest text-xs uppercase">Loading Vision Models...</span>
                </div>
              </div>
            )}

            {/* Current Seal Badge */}
            <div className="absolute top-4 right-4 z-10 transition-all duration-300">
              {currentSeal !== "Unknown" && (
                <div className="bg-white text-black px-6 py-2 rounded-full font-black text-xl uppercase tracking-widest shadow-xl border-4 border-red-500 animate-in zoom-in slide-in-from-top-4">
                  {currentSeal}
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Reference Image OR Training Panel */}
          {(showReference || trainingMode) && (
            <div className="w-full lg:w-[400px] shrink-0 animate-in slide-in-from-right-4 fade-in duration-300 flex flex-col gap-4">

              {trainingMode && (
                <TrainingPanel
                  trainedSeals={trainedSeals}
                  onCapture={handleCapture}
                  onDelete={deleteSeal}
                  currentSeal={currentSeal}
                />
              )}

              {showReference && (
                <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-2 shadow-2xl">
                  <img
                    src="/hand-seals-reference.jpg"
                    alt="Hand Seal Reference"
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="text-center text-xs text-neutral-500 mt-2 font-mono">
                    OFFICIAL SEAL GUIDANCE
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Timeline */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-widest">Seal Sequence</h3>
            <button
              onClick={() => setSequence([])}
              className="text-xs bg-neutral-800 hover:bg-neutral-700 px-3 py-1 rounded text-neutral-300 transition-colors"
            >
              RESET
            </button>
          </div>
          <SealTimeline sequence={sequence} />
        </div>

        <div className="flex justify-center mt-4">
          <label className="flex items-center gap-2 text-xs text-neutral-600 cursor-pointer">
            <input
              type="checkbox"
              checked={debugMode}
              onChange={e => setDebugMode(e.target.checked)}
              className="rounded border-neutral-700 bg-neutral-800 text-red-600 focus:ring-red-900"
            />
            Debug Overlay (Skeleton)
          </label>
        </div>
      </main>

      {/* Global Results */}
      <JutsuResult jutsuName={jutsu} />

    </div>
  )
}

export default App
