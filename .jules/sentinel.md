## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-06-02 - Missing HTTP Security Headers
**Vulnerability:** The application was missing standard HTTP security headers such as `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `X-DNS-Prefetch-Control`.
**Learning:** Next.js does not provide these by default. Without them, the application is vulnerable to clickjacking, MIME type sniffing, and other attacks.
**Prevention:** Always configure `next.config.ts` to include these security headers via the `headers` async function for all routes (`/(.*)`).
