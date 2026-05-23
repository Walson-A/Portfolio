## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-02-27 - [Missing Input Validation on Atlas Chat API]
**Vulnerability:** The `/api/atlas-chat` endpoint accepted the `messages` array from the request body without validation, missing length limits and object structure validation. This could lead to a Denial of Service (DoS) via large payloads, resource exhaustion, or unhandled TypeErrors.
**Learning:** The endpoint relied directly on `await req.json()` and assumed the structure and size were safe.
**Prevention:** Always use a validation library like Zod to define strict schemas (e.g., `z.array().max(50)`, `z.string().max(2000)`) and use `.safeParse()` on incoming request bodies before processing them.
