# Deployment Guide

**DEMO DOCUMENTATION - This document is for demonstration purposes only.**

## Prerequisites

- Node.js 20 or higher
- npm or yarn
- Git

## Local Development

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd factorial-proxy-demo
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional):
```bash
cp .env.example .env.local
```

4. Start development server:
```bash
npm run dev
```

5. Open browser:
```
http://localhost:3000
```

## Production Deployment

**Note: This is a demo project and should NOT be deployed to production.**

### Docker Deployment

1. Build Docker image:
```bash
docker build -t factorial-proxy .
```

2. Run container:
```bash
docker run -p 3000:3000 factorial-proxy
```

### Vercel Deployment

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Railway Deployment

1. Connect repository to Railway
2. Railway will auto-detect Next.js
3. Deploy automatically on push

## Environment Variables

See `.env.example` for available environment variables.

## Monitoring

- Application logs: Check console output
- Error tracking: Not configured (demo only)
- Performance monitoring: Not configured (demo only)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## Security Considerations

- This is a demo project
- Do not use in production
- No authentication implemented
- No rate limiting
- No input validation

