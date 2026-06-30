## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-24 - Missing Input Validation on User Data
**Vulnerability:** The `/api/atlas-chat` endpoint directly destructured `await req.json()` without strictly validating the request body (specifically the `messages` array), leading to potential TypeErrors and DoS risks from unbounded payloads.
**Learning:** Next.js API routes need strict input validation. Failing to wrap `await req.json()` in a `try/catch` and strictly enforce structure/length limits (e.g., using Zod) can lead to internal server crashes when malformed JSON is passed or when excessively large payloads are sent.
**Prevention:** Always validate incoming JSON using a schema validator like Zod with `safeParse`. Define strict length limits for arrays and strings. Wrap `await req.json()` in a `try/catch` to safely handle JSON parsing errors before they reach validation.
