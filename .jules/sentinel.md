## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-05-27 - [Preventing TypeErrors and DoS with API Body Validation]
**Vulnerability:** Next.js API route `src/app/api/atlas-chat/route.ts` was blindly awaiting `req.json()` and accessing array properties (`messages.length`) without verifying the JSON structure or type.
**Learning:** This could lead to a server crash (TypeError) if a malformed payload (e.g. `{ "messages": null }` or missing body) was sent, causing potential DoS. Additionally, unbound inputs could cause memory exhaustion.
**Prevention:** Always wrap `await req.json()` in a `try/catch` block for graceful error handling. Follow this by strict schema validation (using Zod) to enforce correct types, lengths, and constraints before accessing nested data.
