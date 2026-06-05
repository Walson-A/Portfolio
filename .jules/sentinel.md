## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2026-06-05 - Missing API Input Validation & Length Limits
**Vulnerability:** The `/api/atlas-chat` endpoint lacked strict schema validation (`req.json()` was used directly). There were no length limits on message content or the total number of messages in the array.
**Learning:** This exposes the API to Denial of Service (DoS) attacks via massive payloads (e.g., thousands of messages or massive strings), which could crash the server, exhaust memory, or drain downstream API credits (OpenRouter). It also risked unhandled TypeErrors if the structure was manipulated.
**Prevention:** Always use a validation library like `zod` to strictly type-check, structure-check, and length-limit all incoming API requests (e.g., `.max(2000)` on strings, `.max(30)` on arrays) before processing them. Use `safeParse` to fail gracefully without leaking stack traces.
