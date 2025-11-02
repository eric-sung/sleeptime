# Sleep Time Calculator

A modern, responsive web application built with Next.js 15+ that helps users calculate optimal sleep and wake times based on their personal characteristics.

[![Next.js](https://img.shields.io/badge/Next.js-15.0.3-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1.3-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.2-38bdf8)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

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
- Google Analytics 4 account (optional)
- Google AdSense account (optional)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (optional):
```bash
cp .env.example .env.local
```
Then add your Google Analytics and AdSense IDs to `.env.local`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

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

## SEO & Optimization

This project includes comprehensive SEO optimization:

### Implemented SEO Features

- **Sitemap.xml**: Automatically generated sitemap at `/sitemap.xml`
- **Robots.txt**: Search engine crawling instructions at `/robots.txt`
- **LLMs.txt**: AI/LLM context file at `/llms.txt`
- **JSON-LD Structured Data**: Schema.org markup for:
  - WebApplication schema on homepage
  - Organization schema
  - Article schema on blog posts
- **Meta Tags**: Complete Open Graph and Twitter Card metadata
- **Semantic HTML**: Proper heading hierarchy and semantic elements
- **Mobile Optimization**: Responsive design with mobile-first approach
- **Performance**: Optimized images, code splitting, and lazy loading

### SEO Files Location

```
public/
├── robots.txt          # Search engine directives
└── llms.txt           # LLM/AI context information

app/
├── sitemap.ts         # Dynamic sitemap generation
└── layout.tsx         # Global metadata and JSON-LD
```

### Key SEO Metadata

- **Primary Keywords**: sleep calculator, sleep time, wake time, sleep schedule, sleep cycles
- **Target Audience**: Adults, students, shift workers, parents, health-conscious individuals
- **Content Strategy**: 6 comprehensive sleep-related articles for content marketing

## Content Pages

### Articles

1. **If I Sleep at 10 PM, How Many Hours?** - `/articles/sleep-at-10pm`
2. **Understanding Sleep Cycles** - `/articles/sleep-cycles-explained`
3. **Best Time to Wake Up** - `/articles/best-wake-up-time`
4. **How Much Sleep Do I Need?** - `/articles/how-much-sleep-do-i-need`
5. **10 Ways to Improve Sleep Quality** - `/articles/improve-sleep-quality`
6. **Sleep Deprivation Effects** - `/articles/sleep-deprivation-effects`

### Legal Pages

- **Privacy Policy** - `/privacy`

## Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for LCP, FID, CLS
- **Bundle Size**: Optimized with Next.js automatic code splitting
- **Caching**: Static generation for articles, dynamic for calculator

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Google Services Integration

### Google Analytics 4
- Track user behavior and engagement
- Monitor page views and events
- Analyze traffic sources
- See [GOOGLE-SETUP-GUIDE.md](GOOGLE-SETUP-GUIDE.md) for setup instructions

### Google AdSense
- Monetize your website with display ads
- Responsive ad units
- Strategic ad placements (top banner, middle banner)
- See [GOOGLE-SETUP-GUIDE.md](GOOGLE-SETUP-GUIDE.md) for setup instructions

**Setup**: Add your IDs to `.env.local`:
```bash
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
```

## Privacy & Data

- **Local Storage**: User preferences stored in browser localStorage
- **Google Analytics**: Optional tracking (requires user consent in production)
- **Google AdSense**: Display advertising (requires user consent in production)
- **GDPR Compliant**: Full user data control
- **Privacy-First**: Complete transparency in data handling

## License

MIT

## Disclaimer

Sleep recommendations are based on general guidelines. Please consult a healthcare professional for personalized medical advice.
