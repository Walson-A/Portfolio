## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-06-22 - Unhandled JSON Parsing Errors in API Routes
**Vulnerability:** Next.js API routes that call `await req.json()` can throw an unhandled `TypeError` (resulting in a 500 Internal Server Error crash) when an attacker sends a malformed JSON payload. Furthermore, API routes relying on complex request bodies without schema limits (like missing array length checks) are vulnerable to Denial of Service (DoS).
**Learning:** While libraries like Zod perfectly handle structured validation via `safeParse`, they operate *after* the initial body parsing. The native Next.js/Fetch `req.json()` must be wrapped in a `try/catch` block to gracefully return a 400 status on invalid JSON *before* the data reaches the validation schema.
**Prevention:** Always wrap `await req.json()` in a `try/catch` block to handle malformed bodies. Always apply bounds/length limits to array and string inputs in validation schemas to prevent resource exhaustion (DoS).
