import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

export interface FingerState {
    isExtended: boolean;
    curlAngle: number; // 0 = straight, 180 = closed
}

export interface HandFeatures {
    fingers: {
        thumb: FingerState;
        index: FingerState;
        middle: FingerState;
        ring: FingerState;
        pinky: FingerState;
    };
    thumb: {
        isExtended: boolean;
        isOnTop: boolean; // Z-axis check relative to palm? Or Y-axis "on top" of fist?
        isOutside: boolean; // X-axis check relative to index/fist
    };
    orientation: {
        x: number;
        y: number;
        z: number;
        general: "vertical" | "horizontal" | "unknown";
    };
    wrist: {
        isFlexed: boolean;
    }
    // Distances between key points (normalized 0-1)
    distances: {
        thumbToIndex: number;
        thumbToPinky: number;
        indexToMiddle: number;
        middleToRing: number;
        ringToPinky: number;
        wristToIndexTip: number;
    };
}

const FINGER_INDICES = {
    thumb: [1, 2, 3, 4],
    index: [5, 6, 7, 8],
    middle: [9, 10, 11, 12],
    ring: [13, 14, 15, 16],
    pinky: [17, 18, 19, 20],
};

function calculateDistance(
    p1: NormalizedLandmark,
    p2: NormalizedLandmark
): number {
    return Math.sqrt(
        Math.pow(p1.x - p2.x, 2) +
        Math.pow(p1.y - p2.y, 2) +
        Math.pow(p1.z - p2.z, 2)
    );
}

// Vector from p1 to p2
function vector(p1: NormalizedLandmark, p2: NormalizedLandmark) {
    return {
        x: p2.x - p1.x,
        y: p2.y - p1.y,
        z: p2.z - p1.z
    };
}

function dot(v1: { x: number, y: number, z: number }, v2: { x: number, y: number, z: number }) {
    return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
}

function norm(v: { x: number, y: number, z: number }) {
    return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

function calculateAngle(
    a: NormalizedLandmark,
    b: NormalizedLandmark,
    c: NormalizedLandmark
): number {
    const v1 = vector(b, a);
    const v2 = vector(b, c);
    const cosTheta = dot(v1, v2) / (norm(v1) * norm(v2));
    const clampedCos = Math.max(-1, Math.min(1, cosTheta));
    return Math.acos(clampedCos) * (180 / Math.PI);
}


function isFingerExtended(
    landmarks: NormalizedLandmark[],
    indices: number[]
): FingerState {
    const mcp = landmarks[indices[0]];
    const pip = landmarks[indices[1]];
    const dip = landmarks[indices[2]]; // For thumb, this is TIP

    let angle = 0;

    if (indices === FINGER_INDICES.thumb) {
        // Thumb: CMC(1), MCP(2), IP(3), TIP(4). Using 2-3-4
        angle = calculateAngle(landmarks[indices[1]], landmarks[indices[2]], landmarks[indices[3]]);
    } else {
        // Normal finger: MCP-PIP-DIP
        angle = calculateAngle(mcp, pip, dip);
    }

    const isExtended = angle > 130;
    const curlAngle = 180 - angle;

    return { isExtended, curlAngle };
}


export function extractHandFeatures(landmarks: NormalizedLandmark[]): HandFeatures {
    // 1. Basic Finger States
    const fingers = {
        thumb: isFingerExtended(landmarks, FINGER_INDICES.thumb),
        index: isFingerExtended(landmarks, FINGER_INDICES.index),
        middle: isFingerExtended(landmarks, FINGER_INDICES.middle),
        ring: isFingerExtended(landmarks, FINGER_INDICES.ring),
        pinky: isFingerExtended(landmarks, FINGER_INDICES.pinky),
    };

    // 2. Orientation Vectors (Wrist -> Middle MCP)
    const wrist = landmarks[0];
    const middleMCP = landmarks[9];
    const dx = middleMCP.x - wrist.x;
    const dy = middleMCP.y - wrist.y;
    const dz = middleMCP.z - wrist.z;

    // "Vertical" if Y difference is significant relative to X.
    // Note: Y increases downwards in MediaPipe/Canvas.
    // Upright hand: Wrist (high Y) -> Fingers (low Y). So dy is NEGATIVE.
    // Horizontal hand: Wrist approx same Y as Fingers. dy small.
    let generalOrientation: "vertical" | "horizontal" | "unknown" = "unknown";
    if (Math.abs(dy) > Math.abs(dx) * 1.5) {
        generalOrientation = "vertical";
    } else if (Math.abs(dx) > Math.abs(dy) * 1.5) {
        generalOrientation = "horizontal";
    }

    // 3. Thumb Specifics
    // "isOnTop": Is thumb tip "higher" (lower Y) than index MCP? 
    // Or implies covering the fist?
    // Let's assume user context: "Rat" or "Tiger" where thumb placement matters.
    // "On Top" usually means Z-index (closer to camera) or literally above others.
    // Simple Heuristic: Thumb Tip Y < Index MCP Y (Higher on screen)
    const thumbTip = landmarks[4];
    const indexMCP = landmarks[5];
    const indexTip = landmarks[8];
    const middleTip = landmarks[12];

    // "Is Outside": Thumb is not tucked under fingers. 
    // Usually means Thumb Tip X is further out than Index MCP relative to wrist?
    // Or simply distance from palm center?
    // Let's use distance check: Thumb Tip distance to Index MCP > threshold?
    // const distThumbIndex = calculateDistance(thumbTip, indexMCP); // Unused for now
    // If thumb is tucked, it's close to Index/Middle bases.
    // If clearly extended/outside, it's far or sticking out.
    // Also "isExtended" covers "sticking out straight".
    // "IsOutside" might mean lateral extension.

    // Heurisitc: Check if Thumb X is between Index and Pinky? (Tucked)
    // Or Outside Index?
    // Let's use a rough geometric check relative to the hand box.
    const isOutside = Math.abs(thumbTip.x - indexMCP.x) > 0.05; // Arbitrary 5% width threshold

    // "IsOnTop": Often means resting on top of the curled fingers (like a fist).
    // If thumb z is less than (closer than) index/middle z?
    const isOnTop = thumbTip.z < indexMCP.z;

    // 4. Wrist Flexion
    // "Flexed" implies bent downwards or inwards heavily.
    // Assuming arm comes from bottom, if Fingers are below Wrist (dy > 0), the hand is bent down.
    // Standard "Paper" / Upright: dy is negative (Wrist at bottom, Fingers at top).
    // Boar: Knuckles touching, wrists flexed, fingers pointing down.
    const isFlexed = dy > 0.1; // Threshold for clearly pointing down

    return {
        fingers,
        thumb: {
            isExtended: fingers.thumb.isExtended,
            isOnTop,
            isOutside
        },
        orientation: {
            x: dx,
            y: dy,
            z: dz,
            general: generalOrientation
        },
        wrist: {
            isFlexed
        },
        distances: {
            thumbToIndex: calculateDistance(thumbTip, indexTip),
            thumbToPinky: calculateDistance(thumbTip, landmarks[20]),
            indexToMiddle: calculateDistance(indexTip, middleTip),
            middleToRing: calculateDistance(middleTip, landmarks[16]),
            ringToPinky: calculateDistance(landmarks[16], landmarks[20]),
            wristToIndexTip: calculateDistance(wrist, indexTip),
        }
    };
}
