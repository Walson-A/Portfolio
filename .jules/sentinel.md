## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2025-05-21 - Unhandled JSON Parsing and Missing Validation in API Route
**Vulnerability:** The `/api/atlas-chat` POST endpoint directly invoked `await req.json()` without a try-catch block and without validating the structure or length of the incoming `messages` array.
**Learning:** If a user or bot sends malformed JSON, the server crashes with an unhandled exception before reaching any application logic. Furthermore, without length limits on the input array or message content, the endpoint was susceptible to Denial of Service (DoS) and potential TypeErrors downstream.
**Prevention:** Always wrap `req.json()` in a `try...catch` block. Use a validation library like `zod` to strictly type-check and enforce length limits on all incoming request bodies before processing them.
