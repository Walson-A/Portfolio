## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-22 - Missing Input Validation in API Routes
**Vulnerability:** The `/api/atlas-chat` endpoint blindly parsed and accepted `req.json()` into `messages` without validating its structure or length. This exposed the endpoint to Denial of Service (DoS) attacks via oversized payloads or TypeErrors leading to crashes if malformed data was provided.
**Learning:** Next.js API routes do not automatically validate the shape or size of request bodies. Relying solely on type casting (`as Type`) or destructuring is unsafe, as an attacker can provide any JSON structure.
**Prevention:** Always wrap `req.json()` in a `try/catch` block to handle malformed JSON, and use a validation library like `zod` to strictly enforce the expected schema, limiting array lengths and string sizes.
