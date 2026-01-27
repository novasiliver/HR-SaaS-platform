# API Documentation

**DEMO DOCUMENTATION - This document is for demonstration purposes only.**

## Overview

This proxy service provides a single catch-all endpoint that forwards all requests to factorialhr.com.

## Endpoints

### `GET /*` (Catch-all Route)

Proxies all GET requests to the target domain.

**Request:**
```
GET /any/path?query=params
```

**Response:**
- Content from factorialhr.com with rewritten URLs
- Status code from target server
- Headers from target server (with caching disabled)

**Example:**
```bash
curl http://localhost:3000/
curl http://localhost:3000/pricing
curl http://localhost:3000/about?lang=en
```

### `POST /*` (Catch-all Route)

Proxies all POST requests to the target domain.

**Request:**
```
POST /api/endpoint
Content-Type: application/json

{
  "data": "example"
}
```

**Response:**
- Response from factorialhr.com
- Status code from target server

## URL Rewriting

All URLs in responses are rewritten to point to localhost:

- `https://factorialhr.com/path` → `/path`
- `//factorialhr.com/path` → `/path`
- CSS `url()` functions are rewritten
- JavaScript string URLs are rewritten

## Content Types

### HTML
- All URLs in attributes (href, src, etc.) are rewritten
- Inline style URLs are rewritten
- JSON data URLs are rewritten

### CSS
- `url()` function URLs are rewritten
- `@import` URLs are rewritten

### JavaScript
- String literal URLs are rewritten
- Template literal URLs are rewritten

### Images/Assets
- Streamed directly without modification
- Headers preserved from source

## Error Handling

- **502 Bad Gateway**: Target server unreachable or timeout
- **500 Internal Server Error**: Proxy processing error
- Error messages include details for debugging

## Rate Limiting

Not implemented (demo only).

## Authentication

Not supported (demo only).

