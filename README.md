# Sleep Time Calculator

A modern, responsive web application built with Next.js 16+ that helps users calculate optimal sleep and wake times based on their personal characteristics.

## Features

- **Dual Calculation Modes**
  - Calculate ideal sleep time based on desired wake time
  - Calculate ideal wake time based on current/planned sleep time

- **Personalized Recommendations**
  - Age group selection (Infant to Senior)
  - Body type consideration (Slim, Medium, Overweight, Obese)
  - Gender-based adjustments

- **Modern UI/UX**
  - Dark theme optimized for nighttime use
  - Fully responsive design for mobile and desktop
  - Beautiful gradient backgrounds
  - Smooth animations and transitions
  - Lucide React icons

- **SEO Optimized**
  - Comprehensive metadata
  - Open Graph tags
  - Twitter Card support

## Tech Stack

- **Framework**: Next.js 16.0.0+
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.3+
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## How It Works

The calculator uses scientifically-backed sleep duration recommendations:

- **Infant (0-3 years)**: 14 hours
- **Child (4-6 years)**: 12 hours
- **Teen (7-18 years)**: 9 hours
- **Young Adult (18-30 years)**: 8 hours
- **Adult (30-50 years)**: 7.5 hours
- **Senior (50-80 years)**: 7 hours

Additional adjustments are made based on:
- Body type (overweight/obese individuals may need more sleep)
- Gender (slight variations in sleep needs)

## Project Structure

```
sleeptime/
├── app/
│   ├── layout.tsx       # Root layout with SEO metadata
│   ├── page.tsx         # Main calculator page
│   ├── globals.css      # Global styles with Tailwind
│   └── favicon.ico      # Site favicon
├── public/              # Static assets
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript configuration
├── tailwind.config.ts   # Tailwind CSS configuration
└── next.config.js       # Next.js configuration
```

## License

MIT

## Disclaimer

Sleep recommendations are based on general guidelines. Please consult a healthcare professional for personalized medical advice.
