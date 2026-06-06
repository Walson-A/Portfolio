## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-06-06 - Missing Input Validation in API Routes
**Vulnerability:** The `/api/atlas-chat` endpoint destructured the request body (`const { messages } = await req.json()`) without validating its structure or contents.
**Learning:** Blindly trusting `req.json()` in Next.js App Router API routes can lead to TypeErrors (e.g., calling `.length` on `undefined`), crashing the route and potentially leaking stack traces or enabling Denial of Service (DoS) attacks if arbitrarily large arrays or nested objects are sent.
**Prevention:** Always use a schema validation library like `zod` to enforce strict shapes and length limits (e.g., `z.array().min(1).max(50)`) on incoming request bodies before processing them.
