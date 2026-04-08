# Qorvia — AI Sales Email Sequence Generator

Qorvia is a premium SaaS application that generates complete sales email sequences using AI. Enter your website URL, and Qorvia analyzes your brand voice, builds a psychological campaign strategy, and writes every email — ready to upload to Klaviyo, Bento, Mailchimp, Kit, or any email platform.

## Features

- **AI Voice Analysis** — Reads your website and builds a detailed brand voice profile
- **Campaign Strategy** — Generates a psychological email-by-email game plan
- **Full Email Copy** — Subject lines A/B, preheaders, and complete body copy
- **Platform Integration** — Direct upload to Klaviyo, Bento, Mailchimp, Kit
- **Dark Premium UI** — Linear/Vercel-inspired aesthetic with smooth transitions

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **AI**: Anthropic Claude API (claude-opus-4-6)
- **Deploy**: Vercel

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/jtboe/qorvia.git
cd qorvia
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your API keys:

```env
ANTHROPIC_API_KEY=your_key_here
KLAVIYO_API_KEY=your_key_here       # optional
BENTO_API_KEY=your_key_here         # optional
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   ├── globals.css         # Global styles, animations, custom properties
│   ├── page.tsx            # Landing page
│   └── app/
│       └── page.tsx        # Multi-step campaign wizard
└── components/
    ├── Logo.tsx            # Qorvia logo with gradient Q
    ├── StepIndicator.tsx   # 4-step progress indicator
    ├── PlatformSelector.tsx # Email platform picker cards
    ├── VoiceProfileCard.tsx # Brand voice analysis results
    ├── StrategyTable.tsx   # Editable campaign strategy table
    └── EmailCard.tsx       # Generated email display with copy buttons
```

## Wizard Steps

1. **Setup** — Website URL, email platform, campaign occasion, dates, email count
2. **Voice Analysis** — AI analyzes the website, shows brand voice profile
3. **Campaign Strategy** — Editable table with psychological angles, hooks, CTAs
4. **Generated Emails** — Complete emails with subject lines, preheaders, body copy

## Deploying to Vercel

```bash
vercel --prod
```

Or connect your GitHub repo to Vercel and set environment variables in the Vercel dashboard.

## Adding Real AI

To wire up real AI generation, create API routes in `src/app/api/`:

- `POST /api/analyze` — Scrape URL, send to Claude, return voice profile
- `POST /api/strategy` — Generate campaign strategy from voice profile
- `POST /api/generate` — Write full emails from strategy

Use `@anthropic-ai/sdk` with model `claude-opus-4-6` for best results.

## License

MIT
