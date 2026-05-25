## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2026-05-25 - Missing Input Validation in API Routes
**Vulnerability:** The `src/app/api/atlas-chat/route.ts` API route accepted POST request bodies (`messages`) without explicit length or schema validation before passing it into logic that assumes structure and length limits.
**Learning:** Next.js API routes that process user input directly via `req.json()` must always enforce strict schema validation to prevent TypeErrors when accessing properties and to prevent Denial of Service (DoS) attacks from excessively large payloads being sent to downstream APIs (like embeddings or OpenAI).
**Prevention:** Implement validation using a library like Zod on the server side (`safeParse`), ensuring limits (e.g., maximum string length for messages) are enforced before processing begins, returning a 400 Bad Request securely if validation fails.
