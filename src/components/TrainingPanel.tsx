import { useState, useEffect } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import type { TrainedSealsMap } from '../hooks/useSealTrainer';
import type { Seal } from '../cv/sealClassifier';

interface TrainingPanelProps {
    trainedSeals: TrainedSealsMap;
    onCapture: (seal: string) => void;
    onDelete: (seal: string) => void;
    currentSeal: string;
}

const ALL_SEALS: Seal[] = [
    "Rat", "Ox", "Tiger", "Hare", "Dragon", "Serpent",
    "Horse", "Ram", "Monkey", "Bird", "Dog", "Boar"
];

export function TrainingPanel({ trainedSeals, onCapture, onDelete, currentSeal }: TrainingPanelProps) {
    const [targetSeal, setTargetSeal] = useState<string | null>(null);
    const [countdown, setCountdown] = useState<number | null>(null);

    // Countdown Logic
    useEffect(() => {
        if (countdown === null) return;

        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            // Trigger capture
            if (targetSeal) {
                onCapture(targetSeal);
                setCountdown(null);
                setTargetSeal(null);
            }
        }
    }, [countdown, targetSeal, onCapture]);

    const startCapture = (seal: string) => {
        setTargetSeal(seal);
        setCountdown(3);
    };

    return (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 w-full flex flex-col gap-4">
            <h2 className="text-xl font-bold font-ninja text-neutral-200 border-b border-neutral-800 pb-2">
                Jutsu Training Dojo
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {ALL_SEALS.map(seal => {
                    const isTrained = !!trainedSeals[seal];
                    const isTarget = targetSeal === seal;
                    const isActive = currentSeal === seal;

                    return (
                        <div
                            key={seal}
                            className={`
                                relative p-3 rounded-lg border transition-all
                                ${isTrained ? 'bg-neutral-800 border-green-900/50' : 'bg-black/40 border-neutral-800'}
                                ${isActive ? 'ring-2 ring-yellow-500' : ''}
                            `}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className={`font-bold ${isTrained ? 'text-green-400' : 'text-neutral-500'}`}>
                                    {seal}
                                </span>
                                {isTrained && (
                                    <button
                                        onClick={() => onDelete(seal)}
                                        className="text-neutral-600 hover:text-red-500 transition-colors"
                                        title="Clear Training"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                )}
                            </div>

                            <button
                                onClick={() => startCapture(seal)}
                                disabled={!!countdown}
                                className={`
                                    w-full py-2 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2
                                    ${isTarget
                                        ? 'bg-yellow-500 text-black'
                                        : isTrained
                                            ? 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                                            : 'bg-red-900/30 text-red-400 hover:bg-red-900/50'
                                    }
                                `}
                            >
                                {isTarget ? `Get Ready...` : isTrained ? 'Recalibrate' : 'Train'}
                                {!isTarget && <Camera size={12} />}
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Global Countdown Overlay */}
            {countdown !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="flex flex-col items-center animate-in zoom-in duration-300">
                        <div className="text-[12rem] font-black text-white font-ninja drop-shadow-[0_0_30px_rgba(239,68,68,0.8)]">
                            {countdown === 0 ? "POSE!" : countdown}
                        </div>
                        <div className="text-2xl text-yellow-400 font-bold uppercase tracking-widest mt-4">
                            Hold {targetSeal}...
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
