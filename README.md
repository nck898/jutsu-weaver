# Naruto Seal Detector

A high-performance client-side web application that detects Naruto hand seals in real-time using MediaPipe Hands and resolves them into Jutsu sequences.

## Features
- **Real-time Hand Tracking**: Uses MediaPipe to track hands at 30+ FPS directly in the browser.
- **Seal Detection**: Recognizes seals like Tiger, Ram, Snake, Horse, and Boar (approximated).
- **Jutsu Sequencing**: Chain seals together to activate visual Jutsu effects (e.g., Fireball Jutsu).
- **Client-Side Only**: No backend required, runs entirely in the browser.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Allow Camera Access**
   The app requires top-level camera permissions to function.

## How to Use

1. **Wait for Model to Load**: A loading spinner will appear until the Vision model is ready.
2. **Perform Seals**:
   - **Tiger**: Clasp hands, Index & Middle fingers extended together pointing up.
   - **Snake**: "Prayer" hands, all fingers interlaced/extended upwards.
   - **Horse**: Index fingers extended and touching to form a triangle/peak.
   - **Ram**: Index & Middle extended (similar to Tiger).
   - **Boar**: Middle & Ring extended (approx).
3. **Cast Jutsu**:
   - **Fireball Jutsu**: Sequence: `Snake` -> `Ram` -> `Boar` -> `Horse` -> `Tiger`.
   - **Shadow Clone**: `Tiger` -> `Boar` -> `Tiger`.
   - **Chidori**: `Snake` -> `Horse` -> `Ram`.

## Adding New content

### New Seals
Edit `src/cv/sealClassifier.ts`:
1. Add logic to the `classifySeal` function.
2. Use `extractHandFeatures` helpers to define geometric rules (finger extension, angles).

### New Jutsu
Edit `src/cv/jutsuResolver.ts`:
1. Add an entry to `JUTSUS` array with the sequence of seals.

## Technologies
- React + TypeScript + Vite
- Tailwind CSS (v4)
- MediaPipe Tasks Vision
- Lucide React Icons

## Known Limitations
- Lighting conditions heavily affect hand tracking quality.
- Sign approximations: Accurate detection of complex finger entanglements 2D landmarks is challenging; simplified rules are used.
