## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-06-28 - Next.js Request JSON Parsing Unhandled Rejections
**Vulnerability:** The `/api/atlas-chat` endpoint blindly trusted `await req.json()` and passed the result directly into destructuring (`const { messages } = await req.json()`) without validation.
**Learning:** Next.js `req.json()` throws a native JS error when parsing fails (e.g., malformed JSON payload). Unhandled, this causes the API route to crash and return an internal 500 error instead of a graceful 400 Bad Request, creating a potential vector for DoS or log spam.
**Prevention:** Always wrap `await req.json()` in a `try/catch` block and subsequently parse the safely extracted body through a strict Zod schema before destructuring or processing any user input.
