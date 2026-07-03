## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2024-03-24 - Missing Input Validation and JSON Parse DoS in API Route
**Vulnerability:** The `/api/atlas-chat` endpoint blindly parsed `req.json()` and accessed the `messages` array without validation or try/catch.
**Learning:** Next.js `req.json()` throws unhandled rejections for malformed JSON, and blindly accessing deep object properties on unvalidated input leads to runtime `TypeErrors`.
**Prevention:** Always wrap `req.json()` in a `try/catch` and use a validation library like `Zod` (with `.safeParse`) to enforce structure and length constraints (e.g. max 50 messages, max 2000 chars per message) on all Next.js App Router API endpoints before accessing deeply nested payload properties.
