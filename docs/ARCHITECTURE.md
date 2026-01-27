# Architecture Overview

**DEMO DOCUMENTATION - This document is for demonstration purposes only.**

## System Architecture

This project implements a reverse proxy service that forwards requests from localhost to factorialhr.com while maintaining the localhost URL in the browser.

### High-Level Architecture

```
┌─────────────┐
│   Browser   │
│ localhost:  │
│    3000     │
└──────┬──────┘
       │
       │ HTTP Request
       ▼
┌─────────────────────┐
│   Next.js Server    │
│   (App Router)      │
│                     │
│  Catch-all Route    │
│  [[...path]]        │
└──────┬──────────────┘
       │
       │ Proxy Request
       ▼
┌─────────────────────┐
│  factorialhr.com    │
│   (Target Site)     │
└─────────────────────┘
```

### Components

#### 1. Route Handler (`app/[[...path]]/route.ts`)

The core proxy logic that:
- Intercepts all incoming requests
- Forwards them to the target domain
- Rewrites URLs in responses
- Handles different content types (HTML, CSS, JS, images)

#### 2. URL Rewriting

Three specialized functions handle URL rewriting:
- `rewriteUrlsInHtml()` - Rewrites URLs in HTML content
- `rewriteUrlsInCss()` - Rewrites URLs in CSS files
- `rewriteUrlsInJs()` - Rewrites URLs in JavaScript files

### Request Flow

1. **Request Reception**: Next.js receives request at any path
2. **URL Construction**: Builds target URL from path segments and query params
3. **Header Forwarding**: Forwards headers (excluding Host)
4. **Proxy Request**: Fetches content from factorialhr.com
5. **Content Processing**: 
   - HTML: Rewrites all URLs
   - CSS: Rewrites url() functions
   - JS: Rewrites string URLs
   - Images: Streams directly
6. **Response**: Returns processed content to browser

### Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Runtime**: Node.js 20
- **Deployment**: Local development only

### Limitations

- Authentication flows may not work
- JavaScript redirects may break
- Cookies are not properly handled
- Dynamic content loading may fail
- Not suitable for production use

