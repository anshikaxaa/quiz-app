# Quiz App - Pixel-Perfect Implementation

A desktop-only React + TypeScript quiz application built with Next.js and Tailwind CSS, designed to match exact Figma specifications (1920×1080).

## Features

- 🎨 Pixel-perfect glassmorphism design with exact colors, gradients, and blur effects
- 📐 Absolute positioning matching Figma coordinates
- ♿ Full accessibility support (ARIA, keyboard navigation, focus styles)
- 🎯 4-question quiz flow with final score screen
- 🎭 Atomic design component structure
- ⚡ Optimized animations with `prefers-reduced-motion` support

## Getting Started

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
  assets/         # Images (cloud.png, zcXoe8rni.gif)
  styles/         # Tailwind CSS and global styles
  components/
    atoms/        # Basic building blocks (Button, GradientTitle, ProgressBar)
    molecules/    # Simple component combinations (AnswerOption, NavigationButtons, ProgressSteps)
    organisms/    # Complex UI components (MainCanvas, QuestionCard)
    layout/       # Layout components
  pages/          # Next.js pages (index.tsx, FinalScore.tsx)
  hooks/          # Custom React hooks (useQuizState.ts)
  utils/          # Utility functions
  data/           # Quiz data (questions.ts)
```

## Asset Replacement

### Adding cloud.png

1. Place `cloud.png` in the `src/assets/` folder
2. Open `src/components/organisms/MainCanvas.tsx`
3. Find the cloud overlay section (around line 30)
4. Import the image: `import cloudImage from '@/assets/cloud.png'`
5. Replace the placeholder div with:
   ```tsx
   <img 
     src={cloudImage} 
     alt="" 
     className="w-full h-full object-cover" 
     style={{ mixBlendMode: 'multiply' }} 
   />
   ```

### Adding zcXoe8rni.gif

1. Place `zcXoe8rni.gif` in the `src/assets/` folder
2. Open `src/components/organisms/MainCanvas.tsx`
3. Find the GIF placeholder section (around line 120)
4. Import the image: `import gifImage from '@/assets/zcXoe8rni.gif'`
5. Replace the placeholder div with:
   ```tsx
   <img 
     src={gifImage} 
     alt="" 
     className="w-full h-full object-contain" 
   />
   ```

## Fonts

The following fonts are automatically imported via Google Fonts:

- **DM Serif Display** (italic) - Used for titles
- **Inter** (semi-bold) - Used for questions and options
- **Caveat Brush** - Used for decorative "Best of Luck!" text

Fonts are configured in `src/styles/globals.css`. If you need to use local fonts instead:

1. Download the font files
2. Place them in `src/assets/fonts/`
3. Update `@import` statements in `globals.css` to use `@font-face` declarations

## Design Specifications

### Colors & Gradients
- Background: `#FFFFFF`
- Aurora gradient: `linear-gradient(107.96deg, #BECFEE 0%, #71C6E2 50%, #D9F4FA 75%, #BECFEE 100%)`
- Primary text: `#15313D`
- Title gradient: `linear-gradient(90deg, #15313D 0%, #3CABDA 100%)`

### Blur Values
- Global backdrop blur: `200px`
- Ellipse blur: `440px`
- Main content backdrop blur: `13.94609260559082px`

### Layout
- Design size: `1920px × 1080px`
- Main content card: `1625px × 920px` at `top: 80px, left: 148px`
- Rectangle 1 (inner content): `1542px × 856px` at `top: 112px, left: 189px`

## Accessibility Checklist

- ✅ Semantic HTML (`<main>`, `<header>`, `<nav>`, `<section>`)
- ✅ ARIA attributes (`aria-label`, `aria-live`, `aria-checked`, `role`)
- ✅ Keyboard navigation (Arrow keys, Enter/Space, Tab)
- ✅ Visible focus indicators
- ✅ Respects `prefers-reduced-motion`
- ✅ Screen reader friendly labels

## Keyboard Navigation

- **Arrow Up/Down**: Navigate between answer options
- **Arrow Left/Right**: Navigate between questions
- **Enter/Space**: Select answer or submit
- **Tab**: Navigate through interactive elements

## Quiz Flow

1. **Frames 1-4**: Individual question screens with progress indicator
2. **Frame 5**: Final score screen with percentage and "Start Again" button

### Questions

1. What sound does a cat make? → **Meow-Meow**
2. What would you probably find in your fridge? → **Ice Cream**
3. What color are bananas? → **Yellow**
4. How many stars are in the sky? → **Infinite**

## Pixel-Perfect Verification

To verify pixel-perfect accuracy:

1. Open the app in a browser at 1920×1080 resolution
2. Compare with Figma design using browser DevTools overlay
3. Check exact positioning using absolute coordinates
4. Verify colors using color picker
5. Test blur effects match specifications
6. Verify font sizes, weights, and letter spacing

## Technologies

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **React 18** - UI library

## Performance Optimizations

- Lazy loading for GIF asset (when implemented)
- Optimized animations with `prefers-reduced-motion`
- CSS custom properties for repeated gradients
- Efficient re-renders with React hooks

## Notes

- The design is desktop-only (1920×1080)
- All measurements and colors match exact Figma specifications
- Components use absolute positioning for pixel-perfect layout
- The app scales down on smaller screens but maintains aspect ratio
