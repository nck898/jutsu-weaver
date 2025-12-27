import type { HandFeatures } from "./handFeatures";

/**
 * Calculates a similarity score between two hand poses.
 * Lower score means more similar.
 * 0 = Identical.
 */
export function calculateHandSimilarity(a: HandFeatures, b: HandFeatures): number {
    let score = 0;

    // 1. Compare Finger Curl Angles (Most important)
    // Range 0-180.
    // Weight: High.
    const fingerWeight = 1.0;

    score += Math.abs(a.fingers.thumb.curlAngle - b.fingers.thumb.curlAngle) * fingerWeight;
    score += Math.abs(a.fingers.index.curlAngle - b.fingers.index.curlAngle) * fingerWeight;
    score += Math.abs(a.fingers.middle.curlAngle - b.fingers.middle.curlAngle) * fingerWeight;
    score += Math.abs(a.fingers.ring.curlAngle - b.fingers.ring.curlAngle) * fingerWeight;
    score += Math.abs(a.fingers.pinky.curlAngle - b.fingers.pinky.curlAngle) * fingerWeight;

    // 2. Compare Orientation
    // Compare basic vectors?
    // Let's use the explicit generic orientation string as a hard penalty?
    // Or just soft vector distance.
    // Let's use soft vector distance to allow for slight variations.
    const orientationWeight = 20.0; // Angle differences are large integers, vector diffs are small decimals (0-1). Need to scale up.

    // Simple Euclidean distance of orientation vectors (x,y only as Z is unreliable?)
    // No, HandFeatures.orientation is x,y,z difference between Wrist and MiddleMCP.
    // It's effectively a direction vector.
    const ax = a.orientation.x;
    const ay = a.orientation.y;
    // const az = a.orientation.z;

    const bx = b.orientation.x;
    const by = b.orientation.y;
    // const bz = b.orientation.z;

    const orientDiff = Math.sqrt(Math.pow(ax - bx, 2) + Math.pow(ay - by, 2));
    score += orientDiff * orientationWeight;

    // 3. Thumb Specifics (OnTop / Outside)
    // These are booleans. Penalty for mismatch.
    const booleanPenalty = 30; // Equivalent to 30 degrees of curl error
    if (a.thumb.isOnTop !== b.thumb.isOnTop) score += booleanPenalty;
    if (a.thumb.isOutside !== b.thumb.isOutside) score += booleanPenalty;

    return score;
}

export function findBestMatch(
    left: HandFeatures,
    right: HandFeatures,
    references: Record<string, { left: HandFeatures; right: HandFeatures }>
): { seal: string; score: number } | null {
    let bestSeal = null;
    let bestScore = Infinity;

    for (const [sealName, ref] of Object.entries(references)) {
        // Calculate scores for both hands
        const leftScore = calculateHandSimilarity(left, ref.left);
        const rightScore = calculateHandSimilarity(right, ref.right);

        // Total score is sum
        const totalScore = leftScore + rightScore;

        if (totalScore < bestScore) {
            bestScore = totalScore;
            bestSeal = sealName;
        }
    }

    // Threshold? 
    // Average curl error of 30deg per finger = 5 * 30 * 2hands = 300
    // Orientation error ~0.5 * 20 * 2 = 20
    // Total ~320.
    // Let's settle on a loose threshold first.

    return { seal: bestSeal!, score: bestScore };
}
