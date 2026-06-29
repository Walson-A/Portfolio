## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2026-06-29 - Unhandled JSON Parsing and Missing Validation
**Vulnerability:** Next.js API routes (`src/app/api/atlas-chat/route.ts` and `src/app/api/contact/route.ts`) called `await req.json()` without a `try/catch` block, causing 500 Internal Server Errors when receiving malformed JSON payloads. Additionally, `atlas-chat` lacked validation on the structure and length of the `messages` array.
**Learning:** Next.js throws immediately when `req.json()` encounters malformed data. Furthermore, trusting incoming payloads without bounds checking can lead to Denial of Service (DoS) attacks or TypeErrors later in execution (e.g. `messages[messages.length - 1]` can fail if `messages` is an empty array or undefined).
**Prevention:** Always wrap `await req.json()` in a `try/catch` block to handle parsing errors gracefully and return a 400 Bad Request. Strictly validate all incoming payloads using libraries like Zod, enforcing structural requirements and length constraints.
