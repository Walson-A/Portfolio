## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-05-28 - [Unhandled JSON Parsing Exception in API Routes]
**Vulnerability:** Next.js API routes were calling `await req.json()` without a try/catch block. Malformed JSON payloads triggered unhandled server errors (Internal Server Error 500) and application crashes. In addition, `atlas-chat` lacked payload size limits on messages, introducing a DoS risk.
**Learning:** Next.js's native `req.json()` strictly parses JSON but throws a TypeError if the string is malformed. If this is not handled, it crashes the endpoint. Further, blindly accepting user payload arrays without schema limitations allows unrestricted size injections.
**Prevention:** Always wrap `await req.json()` in a `try/catch` block before applying structured schema validation (e.g., Zod). Additionally, enforce maximum lengths and limits on data structures utilizing Zod schemas.
