import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface JutsuResultProps {
    jutsuName: string | null;
}

export function JutsuResult({ jutsuName }: JutsuResultProps) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (jutsuName) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 3000); // Hide after 3s? Or keep?
            return () => clearTimeout(timer);
        } else {
            setVisible(false);
        }
    }, [jutsuName]);

    if (!jutsuName && !visible) return null;

    return (
        <div className={cn(
            "fixed inset-0 flex items-center justify-center z-50 pointer-events-none transition-all duration-500",
            visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
        )}>
            <div className="bg-destructive text-destructive-foreground px-12 py-8 rounded-3xl shadow-2xl border-4 border-yellow-400 rotate-[-2deg] transform">
                <h1 className="text-6xl font-black uppercase tracking-tighter drop-shadow-lg font-ninja text-yellow-50">
                    {jutsuName}
                </h1>
                <div className="text-center mt-2 text-yellow-300 font-bold font-ninja text-xl tracking-widest">
                    JUTSU ACTIVATED
                </div>
            </div>
        </div>
    );
}
