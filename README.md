# BrandPulse - Instant Ad & Branding Engine

A high-speed marketing toolkit built entirely on Cloudflare edge architecture. Enter basic product details and instantly receive high-conversion ad copywriting alongside responsive, styled live ad preview banners with dynamic color schemes generated on the fly.

## Tech Stack

- **Frontend:** Vite + React + Tailwind CSS (deployed to Cloudflare Pages)
- **Edge API:** Cloudflare Pages Functions (`/functions/api/generate.js`)
- **AI Engine:** Cloudflare Workers AI (`@cf/meta/llama-3-8b-instruct`)

## Features

- Instant brand color palette generation
- Instagram/Meta ad copy with hashtags
- X/Twitter banner copy
- Mobile display banner preview
- One-click copy to clipboard
- Emoji hooks toggle
- Fully responsive split-view UI

## Getting Started

### Prerequisites

- Node.js 18+
- A Cloudflare account with Workers AI access

### Local Development

```bash
npm install
npm run dev
```

### Deploy to Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy dist
```

### Configuration

The project uses Cloudflare's AI binding. Make sure your `wrangler.toml` has the AI binding configured:

```toml
[ai]
binding = "AI"
```

## Project Structure

```
/
├── functions/
│   └── api/
│       └── generate.js      # Cloudflare Pages Function (edge API)
├── src/
│   ├── components/
│   │   ├── AdCanvas.jsx     # Right panel - live ad preview cards
│   │   ├── AdCard.jsx       # Reusable card wrapper with copy button
│   │   ├── Header.jsx       # App header
│   │   └── InputForm.jsx    # Left panel - product input form
│   ├── App.jsx              # Main application component
│   ├── index.css            # Tailwind CSS entry
│   └── main.jsx             # React entry point
├── index.html
├── vite.config.js
├── wrangler.toml
└── package.json
```

## License

MIT
