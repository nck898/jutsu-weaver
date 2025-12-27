import type { HandFeatures } from "./handFeatures";

export type Seal =
    | "Rat" | "Ox" | "Tiger" | "Hare" | "Dragon" | "Serpent"
    | "Horse" | "Ram" | "Monkey" | "Bird" | "Dog" | "Boar"
    | "Unknown";

// Count extended non-thumb fingers
function countExtended(hand: HandFeatures): number {
    return [
        hand.fingers.index.isExtended,
        hand.fingers.middle.isExtended,
        hand.fingers.ring.isExtended,
        hand.fingers.pinky.isExtended
    ].filter(Boolean).length;
}

import { findBestMatch } from "./similarity";
import { PERMANENT_SEALS } from "./permanentSeals";

export function classifySeal(
    left: HandFeatures | null,
    right: HandFeatures | null,
    customReferences?: Record<string, { left: HandFeatures; right: HandFeatures }>
): Seal {
    if (!left || !right) return "Unknown";

    // Combine Permanent Seals (baked-in) with Custom References (localStorage)
    // Custom references take precedence if the same key exists
    const allReferences = { ...PERMANENT_SEALS, ...customReferences };

    // Priority: Custom/Permanent References > Hardcoded Rules.
    if (Object.keys(allReferences).length > 0) {
        const match = findBestMatch(left, right, allReferences);
        // If excellent match, return it.
        // Threshold can be tuned. 
        // 50 per hand = 100 total?
        if (match && match.score < 150) {
            return match.seal as Seal;
        }
    }

    const l = left.fingers;
    const r = right.fingers;

    const lExt = countExtended(left);
    const rExt = countExtended(right);

    const bothHandsOpen = lExt === 4 && rExt === 4;
    const bothHandsClosed = lExt === 0 && rExt === 0;

    const oneOpenOneClosed =
        (lExt === 4 && rExt === 0) ||
        (lExt === 0 && rExt === 4);

    // ---------------------------------------------------------
    // RAT (Ne)
    // Two hands clasped vertically, fingers curled, thumb on outside
    // Distinguish from Snake by thumb orientation
    // ---------------------------------------------------------
    if (
        lExt === 0 && rExt === 0 &&
        (left.thumb.isOutside || right.thumb.isOutside)
    ) {
        return "Rat";
    }

    // ---------------------------------------------------------
    // DRAGON (Tatsu)
    // Interlaced hands, all fingers curled, left thumb on top
    // ---------------------------------------------------------
    if (
        bothHandsClosed &&
        left.thumb.isOnTop
    ) {
        return "Dragon";
    }

    // ---------------------------------------------------------
    // SERPENT / SNAKE (Mi)
    // Clasped hands, fingers curled, thumb outside but lateral
    // ---------------------------------------------------------
    if (
        bothHandsClosed &&
        (left.thumb.isOutside || right.thumb.isOutside) &&
        !left.thumb.isOnTop
    ) {
        return "Serpent";
    }

    // ---------------------------------------------------------
    // TIGER (Tora)
    // Palms together, all fingers extended, thumbs vertical and parallel
    // ---------------------------------------------------------
    if (
        bothHandsOpen &&
        left.thumb.isExtended &&
        right.thumb.isExtended &&
        !left.thumb.isOnTop &&
        !right.thumb.isOnTop
    ) {
        return "Tiger";
    }

    // ---------------------------------------------------------
    // RAM (Hitsuji)
    // Similar to Tiger but left thumb crosses over right
    // ---------------------------------------------------------
    if (
        bothHandsOpen &&
        left.thumb.isOnTop
    ) {
        return "Ram";
    }

    // ---------------------------------------------------------
    // HORSE (Uma)
    // Index fingers only, triangle shape
    // ---------------------------------------------------------
    if (
        l.index.isExtended &&
        !l.middle.isExtended &&
        !l.ring.isExtended &&
        !l.pinky.isExtended &&
        r.index.isExtended &&
        !r.middle.isExtended &&
        !r.ring.isExtended &&
        !r.pinky.isExtended
    ) {
        return "Horse";
    }

    // ---------------------------------------------------------
    // BIRD (Tori)
    // Index fingers touching, others curled
    // ---------------------------------------------------------
    if (
        l.index.isExtended &&
        !l.middle.isExtended &&
        !l.ring.isExtended &&
        !l.pinky.isExtended &&
        r.index.isExtended &&
        !r.middle.isExtended &&
        !r.ring.isExtended &&
        !r.pinky.isExtended &&
        left.thumb.isExtended &&
        right.thumb.isExtended
    ) {
        return "Bird";
    }

    // ---------------------------------------------------------
    // OX (Ushi)
    // One hand vertical, one horizontal, index+middle extended
    // ---------------------------------------------------------
    if (
        l.index.isExtended &&
        l.middle.isExtended &&
        !l.ring.isExtended &&
        !l.pinky.isExtended &&
        r.index.isExtended &&
        r.middle.isExtended &&
        !r.ring.isExtended &&
        !r.pinky.isExtended &&
        left.orientation.general !== right.orientation.general
    ) {
        return "Ox";
    }

    // ---------------------------------------------------------
    // MONKEY (Saru)
    // Both hands flat, horizontal, thumbs folded onto pinkies
    // ---------------------------------------------------------
    if (
        bothHandsOpen &&
        left.orientation.general === "horizontal" &&
        right.orientation.general === "horizontal" &&
        !left.thumb.isExtended &&
        !right.thumb.isExtended
    ) {
        return "Monkey";
    }

    // ---------------------------------------------------------
    // DOG (Inu)
    // One hand fist, other hand flat on top
    // ---------------------------------------------------------
    if (oneOpenOneClosed) {
        return "Dog";
    }

    // ---------------------------------------------------------
    // HARE (U)
    // One hand gun shape, index extended, pinky slightly extended
    // ---------------------------------------------------------
    if (
        (l.index.isExtended && l.pinky.isExtended && lExt === 2) ||
        (r.index.isExtended && r.pinky.isExtended && rExt === 2)
    ) {
        return "Hare";
    }

    // ---------------------------------------------------------
    // BOAR (I)
    // Both hands clenched, wrists flexed
    // ---------------------------------------------------------
    if (
        bothHandsClosed &&
        left.wrist.isFlexed &&
        right.wrist.isFlexed
    ) {
        return "Boar";
    }

    return "Unknown";
}