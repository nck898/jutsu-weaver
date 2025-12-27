import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

export const drawHand = (
    ctx: CanvasRenderingContext2D,
    landmarks: NormalizedLandmark[],
    color: string
) => {
    const connections = [
        [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
        [0, 5], [5, 6], [6, 7], [7, 8], // Index
        [0, 9], [9, 10], [10, 11], [11, 12], // Middle
        [0, 13], [13, 14], [14, 15], [15, 16], // Ring
        [0, 17], [17, 18], [18, 19], [19, 20], // Pinky
        [5, 9], [9, 13], [13, 17], [0, 5], [0, 17] // Palm
    ];

    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Draw connections (bones)
    connections.forEach(([start, end]) => {
        const p1 = landmarks[start];
        const p2 = landmarks[end];

        // Gradient or bright color
        ctx.strokeStyle = color === "blue" ? "rgba(0, 255, 255, 0.8)" : "rgba(255, 165, 0, 0.8)";
        ctx.beginPath();
        ctx.moveTo(p1.x * ctx.canvas.width, p1.y * ctx.canvas.height);
        ctx.lineTo(p2.x * ctx.canvas.width, p2.y * ctx.canvas.height);
        ctx.stroke();
    });

    // Draw ALL 21 landmarks (joints)
    landmarks.forEach((p, index) => {
        ctx.beginPath();
        const x = p.x * ctx.canvas.width;
        const y = p.y * ctx.canvas.height;

        // Outer glow
        ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
        ctx.arc(x, y, 6, 0, 2 * Math.PI);
        ctx.fill();

        // Inner core
        ctx.beginPath();
        ctx.fillStyle = index === 0 ? "yellow" : "white"; // Wrist is yellow
        // Tips are distinct
        if ([4, 8, 12, 16, 20].includes(index)) {
            ctx.fillStyle = "red";
        }
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
    });
};
