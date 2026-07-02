## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-07-02 - JSON Parsing DoS and Missing API Validation
**Vulnerability:** Next.js API routes (`/api/atlas-chat` and `/api/contact`) parsed incoming request bodies via `await req.json()` without a surrounding `try/catch` block. Furthermore, the `atlas-chat` route lacked structural and length validation for incoming message histories, passing data blindly.
**Learning:** Calling `req.json()` on malformed JSON causes the internal server to crash, potentially leading to DoS if exploited in volume. Additionally, neglecting input validation (like max array length and string lengths) leaves systems vulnerable to resource exhaustion.
**Prevention:** Always wrap `await req.json()` in a `try/catch` block and enforce strict structural/length limits using Zod schema validation before processing data.
