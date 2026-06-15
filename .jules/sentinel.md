## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-02-28 - [High Severity: Missing Input Validation in Atlas Chat]
**Vulnerability:** The `/api/atlas-chat` endpoint extracted the `messages` array from the request body without validation, making it vulnerable to DoS attacks (via massive payloads) and TypeErrors.
**Learning:** Even internal API routes consumed by first-party frontend components must rigorously validate incoming payloads, as endpoints are publicly accessible.
**Prevention:** Always define and apply strict input schemas (using tools like Zod) that enforce types, length constraints (e.g., max array size, max string length), and fail securely (e.g., using `safeParse`) without crashing the application.
