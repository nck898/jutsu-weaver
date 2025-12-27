export class TemporalFilter {
    private history: string[] = [];
    private readonly windowSize: number;
    private readonly detectionThreshold: number;
    private lastConfirmed: string = "Unknown";
    private lastConfirmedTime: number = 0;
    // private cooldown: boolean = false;

    constructor(windowSize: number = 10, detectionThreshold: number = 0.8) {
        this.windowSize = windowSize;
        this.detectionThreshold = detectionThreshold;
    }

    addFrame(prediction: string): string {
        this.history.push(prediction);
        if (this.history.length > this.windowSize) {
            this.history.shift();
        }

        // Simple majority vote
        const counts: Record<string, number> = {};
        this.history.forEach((p) => {
            counts[p] = (counts[p] || 0) + 1;
        });

        let bestCandidate = "Unknown";
        let maxCount = 0;

        for (const [key, count] of Object.entries(counts)) {
            if (count > maxCount) {
                maxCount = count;
                bestCandidate = key;
            }
        }

        const confidence = maxCount / this.history.length;

        const now = Date.now();

        // Debounce logic
        // If we differ from lastConfirmed, we need high confidence
        if (bestCandidate !== this.lastConfirmed) {
            if (confidence >= this.detectionThreshold) {
                // Also ensure we hold it for a moment? 
                // The windowSize effectively does this (needs to be consistent for N frames)

                // Prevent rapid switching?
                if (now - this.lastConfirmedTime > 300) {
                    this.lastConfirmed = bestCandidate;
                    this.lastConfirmedTime = now;
                }
            }
        } else {
            // If same as last confirmed, just update time?
            // No, keep it stable.
        }

        return this.lastConfirmed;
    }

    reset() {
        this.history = [];
        this.lastConfirmed = "Unknown";
    }
}
