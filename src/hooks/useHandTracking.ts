import { useEffect, useRef, useState, useCallback } from "react";
import {
    FilesetResolver,
    HandLandmarker,
    type HandLandmarkerResult,
} from "@mediapipe/tasks-vision";
import { extractHandFeatures } from "../cv/handFeatures";
import { classifySeal } from "../cv/sealClassifier";
import { TemporalFilter } from "../cv/temporalFilter";
import { drawHand } from "../cv/drawing";

import type { HandFeatures } from "../cv/handFeatures";
import type { TrainedSealsMap } from "../hooks/useSealTrainer";

export function useHandTracking(
    videoRef: React.RefObject<HTMLVideoElement>,
    canvasRef: React.RefObject<HTMLCanvasElement>,
    customReferences?: TrainedSealsMap
) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [currentSeal, setCurrentSeal] = useState<string>("Unknown");
    const landmarkerRef = useRef<HandLandmarker | null>(null);
    const requestRef = useRef<number>(0);
    const temporalFilter = useRef(new TemporalFilter(10, 0.7)); // 10 frames window, 70% confidence

    // 1. Load MediaPipe Model
    const loadMediaPipe = useCallback(async () => {
        const vision = await FilesetResolver.forVisionTasks(
            "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
        );

        landmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
            baseOptions: {
                modelAssetPath:
                    "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
                delegate: "GPU",
            },
            numHands: 2,
            runningMode: "VIDEO",
        });

        setIsLoaded(true);
    }, []);

    // 2. Start Webcam Stream
    const startWebcam = useCallback(async () => {
        if (!videoRef.current) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: 1280,
                    height: 720,
                    facingMode: "user"
                }
            });
            videoRef.current.srcObject = stream;
            await videoRef.current.play();
        } catch (err) {
            console.error("Error accessing webcam:", err);
            // Handle permission error via UI if needed
        }
    }, [videoRef]);

    // 3. Prediction Loop
    const predictWebcam = useCallback(() => {
        if (!landmarkerRef.current || !videoRef.current || !canvasRef.current) return;

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        if (video.videoWidth === 0 || video.videoHeight === 0) {
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }

        // Match canvas size to video
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
        }

        let result: HandLandmarkerResult;
        try {
            result = landmarkerRef.current.detectForVideo(video, performance.now());
        } catch (e) {
            // Sometimes detectForVideo fails if timestamps are weird, retry next frame
            requestRef.current = requestAnimationFrame(predictWebcam);
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let leftHand = null;
        let rightHand = null;

        if (result.landmarks.length > 0) {
            result.handedness.forEach((h, index) => {
                const label = h[0].displayName;
                const landmarks = result.landmarks[index];

                if (label === "Left") {
                    leftHand = extractHandFeatures(landmarks);
                } else {
                    rightHand = extractHandFeatures(landmarks);
                }

                // Draw Hand Skeletons
                drawHand(ctx, landmarks, label === "Left" ? "blue" : "orange");
            });
        }

        // Expose raw hands for training mode
        // Note: This causes rerenders every frame if we expose it directly to state every frame.
        // Optimization: utilize a ref for 'currentHands' if possible, or only update if 'Training Mode' is active?
        // For MVP, we'll use a Ref exposed via return, OR just update state (performance hit risk).
        // Let's us a ref for external access if needed, but for "Capture" we need the data.

        // Let's store latest result in a Ref, and provide a 'capture' function? 
        // Or just update state. Let's try state.
        if (customReferences) {
            // Training mode active? Or just inference?
            // If we are strictly TRAINING (capturing), we want the data.
        }

        // We will store the latest hands in a ref to avoid re-rendering every 16ms
        latestHandsRef.current = { left: leftHand, right: rightHand };

        const rawSeal = classifySeal(leftHand, rightHand, customReferences);
        const stableSeal = temporalFilter.current.addFrame(rawSeal);

        setCurrentSeal(prev => prev !== stableSeal ? stableSeal : prev);

        requestRef.current = requestAnimationFrame(predictWebcam);
    }, [videoRef, canvasRef, customReferences]); // Dependency on customReferences to update logic immediately

    const latestHandsRef = useRef<{ left: HandFeatures | null, right: HandFeatures | null }>({ left: null, right: null });

    const getLatestHands = useCallback(() => {
        return latestHandsRef.current;
    }, []);

    // Initialize: Load Model -> Start Webcam -> Start Loop
    useEffect(() => {
        loadMediaPipe().then(() => {
            startWebcam();
        });
    }, [loadMediaPipe, startWebcam]);

    // Start Loop when video is ready
    useEffect(() => {
        if (isLoaded && videoRef.current) {
            const checkVideo = () => {
                if (videoRef.current && videoRef.current.readyState >= 2) {
                    predictWebcam();
                } else {
                    requestAnimationFrame(checkVideo);
                }
            };
            checkVideo();
        }
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isLoaded, predictWebcam, videoRef]);


    return { isLoaded, currentSeal, getLatestHands };
}
