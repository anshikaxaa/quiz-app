A modern, interactive quiz application built with Next.js, featuring a beautiful UI with animated backgrounds and smooth user experience.

## Tech Stack Used

- **Framework**: Next.js
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: React with custom components
- **Build Tool**: Next.js built-in build system
- **Deployment**: Ready for Vercel/Netlify deployment

## Key Features Implemented

- *Pixel-Perfect Visual Design*
Multi-layered canvas background with gradient aurora effects, glassmorphism styling, backdrop blur, and gradient borders, optimized for a 1920×1080 desktop experience.

- *Interactive Quiz Flow*
Smooth navigation across questions with Previous/Next controls, real-time score calculation, visual progress indicators, and interactive multiple-choice answer selection.

- *Final Score Experience*
Dedicated results screen with animated score reveal and a “Start Again” option to restart the quiz seamlessly.

- *User Experience & Accessibility*
Keyboard-navigable interface with proper ARIA labels, focus states, and smooth micro-interactions for an accessible and intuitive experience.

- *Performance & Responsiveness*
Optimized rendering with static generation and efficient asset handling, ensuring fast load times and adaptive behavior across screen sizes.

- *Technical Architecture*
Built with TypeScript for full type safety, modular and reusable React components, hook-based state management, and Next.js optimizations such as code splitting.


## Setup Instructions

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd quizapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

### Deployment

The app is ready to deploy on:
- *Vercel*
- *Netlify*
- *Other platforms*

## Assumptions Made

*Design Assumptions*
- The interface is primarily designed for a 1920×1080 desktop resolution.
- The color palette, typography, and visual style strictly follow the provided design specifications.
- Animation durations are tuned for clarity and smoothness, with the score animation set to approximately 2 seconds.

*Technical Assumptions*
- The application targets modern browsers that fully support CSS Grid, Flexbox, and backdrop-filter.
- A desktop-first approach is followed, with responsive adjustments for smaller screen sizes.
- Quiz data is defined as static configuration and can be extended to a dynamic API-based source if required.

*Functional Assumptions*
- Scoring is calculated as a simple percentage based on the number of correct answers.
- The quiz follows a linear navigation flow, allowing users to move forward and backward between questions.
- Quiz state is maintained only for the active session and resets on restart or page refresh.

## Time Spent on the Assignment

*Development Time Breakdown*
- Initial Setup & Planning: ~1.5 hours
- Component Architecture & Structuring: ~3 hours
- UI Implementation (Layouts & Screens): ~6.5 hours
- Background Effects & Visual Styling: ~4 hours
- Quiz Logic & State Management: ~3 hours
- Testing, Debugging & Refinements: ~2 hours
- Documentation & Final Review: ~1 hour
**Total Time**: Approximately 21 hours




