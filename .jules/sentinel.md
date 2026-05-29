## 2024-06-03 - Missing HTTP Security Headers
**Vulnerability:** The application was missing basic HTTP security headers (e.g., CSP, X-Frame-Options, HSTS).
**Learning:** Next.js applications do not include these by default; they must be explicitly configured in `next.config.ts`.
**Prevention:** Always add a `headers()` block to `next.config.ts` during initial setup to apply standard security headers across all routes.
