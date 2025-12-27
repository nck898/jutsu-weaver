import { useState, useEffect } from 'react';
import type { HandFeatures } from '../cv/handFeatures';

export interface TrainedSeal {
    left: HandFeatures;
    right: HandFeatures;
    timestamp: number;
}

export type TrainedSealsMap = Record<string, TrainedSeal>;

const STORAGE_KEY = 'naruto_seal_training_data_v1';

export function useSealTrainer() {
    const [trainedSeals, setTrainedSeals] = useState<TrainedSealsMap>({});

    // Load from storage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                setTrainedSeals(JSON.parse(saved));
            }
        } catch (e) {
            console.error("Failed to load trained seals", e);
        }
    }, []);

    const saveSeal = (name: string, left: HandFeatures, right: HandFeatures) => {
        setTrainedSeals(prev => {
            const next = {
                ...prev,
                [name]: {
                    left,
                    right,
                    timestamp: Date.now()
                }
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    };

    const deleteSeal = (name: string) => {
        setTrainedSeals(prev => {
            const next = { ...prev };
            delete next[name];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    };

    const clearAll = () => {
        setTrainedSeals({});
        localStorage.removeItem(STORAGE_KEY);
    };

    return {
        trainedSeals,
        saveSeal,
        deleteSeal,
        clearAll
    };
}
