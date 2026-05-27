## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2025-05-27 - Unvalidated input in Atlas Chat API
**Vulnerability:** The `/api/atlas-chat` route accepted arbitrary JSON payloads via `await req.json()` and immediately accessed `.messages` and `.content` without type checking or bounding the size. An attacker could send massive payloads to cause excessive memory allocation (DoS) or send malformed types to trigger runtime errors.
**Learning:** Next.js API routes must treat all incoming request bodies as fundamentally untyped and unsafe until validated against a schema, especially before passing content into backend logic or LLM API calls.
**Prevention:** Always use a schema validation library like Zod to define rigorous bounds (`max` size, type checks) and cleanly parse the body via `.safeParse()` instead of directly referencing raw data.
