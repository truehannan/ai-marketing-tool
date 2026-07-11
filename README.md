# BrandPulse - Instant Ad & Branding Engine

A high-speed marketing toolkit built on Cloudflare edge architecture. Enter basic product details and instantly receive platform-ready written creatives for Facebook, Instagram, X/Twitter, and LinkedIn — each styled with authentic platform theming.

## Tech Stack

- **Frontend:** Vite + React + Tailwind CSS v4 (deployed to Cloudflare Pages)
- **Edge API:** Cloudflare Pages Functions (`/functions/api/generate.js`)
- **AI Engine:** Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`)

## Features

- Platform-specific written creatives (Facebook, Instagram, X/Twitter, LinkedIn)
- Platform-themed card UI components with authentic styling
- One-click copy to clipboard on every creative
- Emoji hooks toggle option
- Target audience selector
- Fully responsive split-view layout
- Loading states and error handling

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
│       └── generate.js          # Cloudflare Pages Function (edge API)
├── src/
│   ├── components/
│   │   ├── cards/
│   │   │   ├── FacebookCard.jsx   # Facebook-themed creative card
│   │   │   ├── InstagramCard.jsx  # Instagram-themed creative card
│   │   │   ├── TwitterCard.jsx    # X/Twitter-themed creative card
│   │   │   └── LinkedInCard.jsx   # LinkedIn-themed creative card
│   │   ├── AdCanvas.jsx          # Right panel - creative output hub
│   │   ├── CopyButton.jsx        # Reusable copy-to-clipboard button
│   │   ├── Header.jsx            # App header
│   │   └── InputForm.jsx         # Left panel - product input form
│   ├── App.jsx                   # Main application component
│   ├── index.css                 # Tailwind CSS entry
│   └── main.jsx                  # React entry point
├── index.html
├── vite.config.js
├── wrangler.toml
└── package.json
```

## License

MIT
