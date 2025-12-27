import type { Seal } from "../cv/sealClassifier";
import { cn } from "@/lib/utils";

interface SealTimelineProps {
    sequence: Seal[];
}

export function SealTimeline({ sequence }: SealTimelineProps) {
    return (
        <div className="flex gap-2 p-4 bg-secondary/50 rounded-lg min-h-[80px] items-center overflow-x-auto border border-border">
            {sequence.length === 0 && (
                <span className="text-muted-foreground italic text-sm w-full text-center">Perform manual seals...</span>
            )}

            {sequence.map((seal, i) => (
                <div key={i} className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-md",
                        "bg-primary text-primary-foreground border-2 border-primary-foreground/20"
                    )}>
                        {seal[0]} {/* First letter */}
                    </div>
                    <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">{seal}</span>
                </div>
            ))}
        </div>
    );
}
