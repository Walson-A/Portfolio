## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-06-09 - Missing API Input Validation
**Vulnerability:** The `/api/atlas-chat` endpoint destructured `await req.json()` directly without structure or length validation, exposing the server to runtime TypeErrors and potential Denial of Service (DoS) attacks via excessively large array payloads.
**Learning:** Next.js API routes that accept JSON must validate payload structures using a schema library before relying on them. The lack of this allowed arbitrary object shapes into downstream logic.
**Prevention:** Always enforce strong input bounds on array size (e.g. `max(50)`) and string length (e.g. `max(2000)`) using `zod` with `safeParse` for all incoming JSON request bodies.
