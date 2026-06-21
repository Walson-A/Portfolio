## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-05-22 - Unhandled JSON parsing in Next.js API Routes
**Vulnerability:** The `/api/atlas-chat/route.ts` API route was calling `await req.json()` without a `try/catch` block. If a client sent malformed JSON or a DoS attack with massive payloads, the API route would crash and potentially leak internal server details depending on the environment.
**Learning:** `await req.json()` throws an error when parsing invalid JSON. Without explicit handling, this error propagates up, causing unexpected 500 server errors and potential DoS vulnerabilities due to resource exhaustion.
**Prevention:** Always wrap `await req.json()` in a `try/catch` block and use a schema validation library like `Zod` immediately after to enforce structure and length limits on user input.
