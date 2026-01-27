# FactorialHR Proxy Demo

**⚠️ DISCLAIMER: This is a local-only demo/parody project for educational purposes.**

This project is NOT:
- Production-safe
- Suitable for authentication flows
- Designed for reliable scraping
- Intended for commercial use

## What it does

Reverse-proxies `https://factorialhr.com` through `http://localhost:3000` so you can view the site while keeping the localhost URL in your browser address bar.

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Then open http://localhost:3000 in your browser.

## How it works

- Catch-all route at `app/[[...path]]/route.ts` handles all requests
- Forwards path, query params, and headers to factorialhr.com
- Rewrites absolute URLs in HTML responses to point to localhost
- Streams other content types (CSS, JS, images) directly
- Disables caching to avoid stale content

## Limitations

- JavaScript-driven redirects may break
- Cookies and authentication won't work properly
- Some dynamic features may not function
- This is for demonstration purposes only

## Technical Details

- **Framework**: Next.js 14 (App Router)
- **Route**: Dynamic catch-all route with optional segments `[[...path]]`
- **Content Rewriting**: Simple string replacement for URLs
- **Caching**: Disabled via cache headers

