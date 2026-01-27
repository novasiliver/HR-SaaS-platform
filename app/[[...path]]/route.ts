/**
 * DEMO / PARODY PROJECT - NOT FOR PRODUCTION USE
 * 
 * This is a local-only reverse proxy demo for educational purposes.
 * It proxies factorialhr.com to localhost for demonstration.
 * NOT production-safe, NOT suitable for authentication or scraping.
 */

import { NextRequest, NextResponse } from 'next/server';

const TARGET_DOMAIN = 'https://factorialhr.com';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path?: string[] }> | { path?: string[] } }
) {
  const params = await Promise.resolve(context.params);
  return handleProxy(request, { params });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path?: string[] }> | { path?: string[] } }
) {
  const params = await Promise.resolve(context.params);
  return handleProxy(request, { params });
}

async function handleProxy(
  request: NextRequest,
  { params }: { params: { path?: string[] } }
) {
  try {
    // Build target URL
    const pathSegments = params.path || [];
    const targetPath = pathSegments.length > 0 ? `/${pathSegments.join('/')}` : '/';
    const searchParams = request.nextUrl.searchParams.toString();
    const targetUrl = `${TARGET_DOMAIN}${targetPath}${searchParams ? `?${searchParams}` : ''}`;

    console.log(`[Proxy] ${request.method} ${targetUrl}`);

    // Build headers - forward most headers but exclude host
    const headers = new Headers();
    request.headers.forEach((value, key) => {
      if (key.toLowerCase() !== 'host') {
        headers.set(key, value);
      }
    });
    headers.set('host', 'factorialhr.com');
    headers.set('user-agent', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');

    // Get request body if present
    let body: BodyInit | undefined;
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      body = await request.arrayBuffer();
    }

    // Fetch from target with timeout
    let response: Response;
    try {
      response = await fetch(targetUrl, {
        method: request.method,
        headers,
        body,
        redirect: 'manual',
        // Add signal for timeout handling
        signal: AbortSignal.timeout(30000), // 30 second timeout
      });
    } catch (fetchError: any) {
      console.error('[Proxy Fetch Error]', {
        url: targetUrl,
        error: fetchError.message,
        name: fetchError.name,
        cause: fetchError.cause,
      });
      
      // Provide more detailed error message
      const errorMessage = fetchError.name === 'AbortError' 
        ? 'Request timeout - factorialhr.com took too long to respond'
        : fetchError.message || 'Failed to fetch from factorialhr.com';
      
      return new NextResponse(
        `Proxy Error: ${errorMessage}\n\nCheck console for details.`,
        { 
          status: 502,
          headers: { 'content-type': 'text/plain' }
        }
      );
    }

    // Check if response is ok
    if (!response.ok && response.status >= 500) {
      console.error('[Proxy Response Error]', {
        url: targetUrl,
        status: response.status,
        statusText: response.statusText,
      });
    }

    const contentType = response.headers.get('content-type') || '';

    // If HTML, rewrite URLs in the response
    if (contentType.includes('text/html')) {
      const html = await response.text();
      const rewrittenHtml = rewriteUrlsInHtml(html);

      return new NextResponse(rewrittenHtml, {
        status: response.status,
        headers: {
          'content-type': contentType,
          'cache-control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          'pragma': 'no-cache',
          'expires': '0',
        },
      });
    }

    // If CSS, rewrite URLs in CSS content
    if (contentType.includes('text/css') || contentType.includes('stylesheet')) {
      const css = await response.text();
      const rewrittenCss = rewriteUrlsInCss(css);

      return new NextResponse(rewrittenCss, {
        status: response.status,
        headers: {
          'content-type': contentType,
          'cache-control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          'pragma': 'no-cache',
          'expires': '0',
        },
      });
    }

    // If JavaScript, rewrite URLs in JS content
    if (contentType.includes('application/javascript') || contentType.includes('text/javascript')) {
      const js = await response.text();
      const rewrittenJs = rewriteUrlsInJs(js);

      return new NextResponse(rewrittenJs, {
        status: response.status,
        headers: {
          'content-type': contentType,
          'cache-control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
          'pragma': 'no-cache',
          'expires': '0',
        },
      });
    }

    // For other content types (images, etc.), stream directly
    const responseHeaders = new Headers();
    response.headers.forEach((value, key) => {
      // Forward most headers except caching-related ones
      if (!['cache-control', 'pragma', 'expires', 'transfer-encoding'].includes(key.toLowerCase())) {
        responseHeaders.set(key, value);
      }
    });
    responseHeaders.set('cache-control', 'no-store, no-cache, must-revalidate');
    responseHeaders.set('pragma', 'no-cache');
    responseHeaders.set('expires', '0');

    return new NextResponse(response.body, {
      status: response.status,
      headers: responseHeaders,
    });

  } catch (error: any) {
    console.error('[Proxy Error]', {
      message: error?.message,
      stack: error?.stack,
      name: error?.name,
    });
    
    return new NextResponse(
      `Proxy Error: ${error?.message || 'Unknown error'}\n\nCheck server console for details.`,
      { 
        status: 500,
        headers: { 'content-type': 'text/plain' }
      }
    );
  }
}

/**
 * Rewrite URLs in HTML to point to localhost instead of factorialhr.com
 */
function rewriteUrlsInHtml(html: string): string {
  let rewritten = html;

  // Pattern to match factorialhr.com URLs
  const domainPattern = /(www\.)?factorialhr\.com/gi;

  // Rewrite absolute URLs in attributes (href, src, action, data-*, etc.)
  rewritten = rewritten.replace(
    /(href|src|action|data-[a-z-]+|content|cite|poster|background|manifest)=["']\s*https?:\/\/(www\.)?factorialhr\.com([^"']*)["']/gi,
    (match, attr, www, path) => `${attr}="${path || '/'}"`
  );

  // Rewrite protocol-relative URLs in attributes
  rewritten = rewritten.replace(
    /(href|src|action|data-[a-z-]+|content|cite|poster|background|manifest)=["']\s*\/\/(www\.)?factorialhr\.com([^"']*)["']/gi,
    (match, attr, www, path) => `${attr}="${path || '/'}"`
  );

  // Rewrite absolute URLs in text content and JSON
  rewritten = rewritten.replace(
    /https?:\/\/(www\.)?factorialhr\.com([^\s"'<>]*)/gi,
    (match, www, path) => path || '/'
  );

  // Rewrite protocol-relative URLs
  rewritten = rewritten.replace(
    /\/\/(www\.)?factorialhr\.com([^\s"'<>]*)/gi,
    (match, www, path) => path || '/'
  );

  // Fix JSON-escaped URLs
  rewritten = rewritten.replace(
    /"https?:\\\/\\\/(www\.)?factorialhr\.com([^"]*)"/gi,
    (match, www, path) => `"${path || '/'}"`
  );

  // Fix URLs in style attributes
  rewritten = rewritten.replace(
    /style=["']([^"']*https?:\/\/(www\.)?factorialhr\.com[^"']*)["']/gi,
    (match, styleContent) => {
      return `style="${styleContent.replace(/https?:\/\/(www\.)?factorialhr\.com/gi, '').replace(/\/\/(www\.)?factorialhr\.com/gi, '')}"`;
    }
  );

  return rewritten;
}

/**
 * Rewrite URLs in CSS to point to localhost instead of factorialhr.com
 */
function rewriteUrlsInCss(css: string): string {
  let rewritten = css;

  // Rewrite URLs in url() functions
  rewritten = rewritten.replace(
    /url\(["']?https?:\/\/(www\.)?factorialhr\.com([^"')]*)["']?\)/gi,
    (match, www, path) => `url("${path || '/'}")`
  );

  // Rewrite protocol-relative URLs in url()
  rewritten = rewritten.replace(
    /url\(["']?\/\/(www\.)?factorialhr\.com([^"')]*)["']?\)/gi,
    (match, www, path) => `url("${path || '/'}")`
  );

  // Rewrite @import URLs
  rewritten = rewritten.replace(
    /@import\s+["']https?:\/\/(www\.)?factorialhr\.com([^"']*)["']/gi,
    (match, www, path) => `@import "${path || '/'}"`
  );

  // Rewrite absolute URLs in general
  rewritten = rewritten.replace(
    /https?:\/\/(www\.)?factorialhr\.com([^\s"'()]*)/gi,
    (match, www, path) => path || '/'
  );

  return rewritten;
}

/**
 * Rewrite URLs in JavaScript to point to localhost instead of factorialhr.com
 */
function rewriteUrlsInJs(js: string): string {
  let rewritten = js;

  // Rewrite URLs in strings (single and double quotes)
  rewritten = rewritten.replace(
    /(["'])(https?:\/\/(www\.)?factorialhr\.com)([^"']*)\1/gi,
    (match, quote, url, www, path) => `${quote}${path || '/'}${quote}`
  );

  // Rewrite protocol-relative URLs in strings
  rewritten = rewritten.replace(
    /(["'])(\/\/(www\.)?factorialhr\.com)([^"']*)\1/gi,
    (match, quote, url, www, path) => `${quote}${path || '/'}${quote}`
  );

  // Rewrite URLs in template literals
  rewritten = rewritten.replace(
    /`(https?:\/\/(www\.)?factorialhr\.com)([^`]*)`/gi,
    (match, url, www, path) => `\`${path || '/'}\``
  );

  // Rewrite fetch/XMLHttpRequest URLs
  rewritten = rewritten.replace(
    /(fetch|open|src|href|url)\s*[:=]\s*["'](https?:\/\/(www\.)?factorialhr\.com)([^"']*)["']/gi,
    (match, prop, url, www, path) => `${prop}="${path || '/'}"`
  );

  return rewritten;
}

