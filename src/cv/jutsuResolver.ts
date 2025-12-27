import type { Seal } from "./sealClassifier";

export interface Jutsu {
    name: string;
    seals: Seal[];
}

export const JUTSUS: Jutsu[] = [
    {
        name: "Fireball Jutsu",
        // Sequence: Serpent -> Ram -> Monkey -> Boar -> Horse -> Tiger
        // We have implementation for most. Monkey is tricky (mapped to Serpent or Unknown? We didn't impl explicit Monkey yet, skipped in logic).
        // Let's use implemented ones: Serpent -> Ram -> Boar -> Horse -> Tiger
        seals: ["Serpent", "Ram", "Boar", "Horse", "Tiger"]
    },
    {
        name: "Shadow Clone",
        // Clone seal is usually just "Tiger" variants or specific Cross (Ram-like).
        // Commonly just "Tiger" or "Plus" sign (Ram-like).
        // Let's use Tiger->Boar->Tiger for fun sequence
        seals: ["Tiger", "Boar", "Tiger"]
    },
    {
        name: "Chidori",
        // Serpent -> Horse -> Ram (Monkey?)
        // Let's use Serpent -> Horse -> Ram
        seals: ["Serpent", "Horse", "Ram"]
    },
    {
        name: "Water Dragon",
        // Dragon -> Hare -> Tiger
        seals: ["Dragon", "Hare", "Tiger"]
    },
    {
        name: "Summoning Jutsu",
        // Boar -> Dog -> Bird -> Monkey -> Ram
        // Let's do: Boar -> Dog -> Bird -> Ram (Skip Monkey for now if detection hard)
        seals: ["Boar", "Dog", "Bird", "Ram"]
    }
];

export function resolveJutsu(currentSequence: Seal[]): string | null {
    for (const jutsu of JUTSUS) {
        if (jutsu.seals.length > currentSequence.length) continue;
        const relevantSequence = currentSequence.slice(-jutsu.seals.length);

        let match = true;
        for (let i = 0; i < jutsu.seals.length; i++) {
            if (relevantSequence[i] !== jutsu.seals[i]) {
                // Fuzzy match? No, strict for now.
                match = false;
                break;
            }
        }
        if (match) return jutsu.name;
    }
    return null;
}
