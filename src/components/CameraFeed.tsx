import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CameraFeedProps {
    className?: string;
    videoRef: React.RefObject<HTMLVideoElement>;
    canvasRef: React.RefObject<HTMLCanvasElement>;
}

export const CameraFeed = forwardRef<HTMLDivElement, CameraFeedProps>(({ className, videoRef, canvasRef }, ref) => {
    return (
        <div ref={ref} className={cn("relative rounded-xl overflow-hidden shadow-2xl border-2 border-primary/20 bg-black aspect-video", className)}>
            <video
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover mirror-x"
                // mirror-x class needs to be added to index.css or tailwind utilities
                // scale-x-[-1]
                style={{ transform: "scaleX(-1)" }}
                autoPlay
                playsInline
                muted
            />
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ transform: "scaleX(-1)" }}
            />

            <div className="absolute bottom-4 left-4 text-xs text-white/50 font-mono">
                Live Feed • MediaPipe
            </div>
        </div>
    );
});

CameraFeed.displayName = "CameraFeed";
