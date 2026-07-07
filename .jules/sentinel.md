## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-21 - Malformed JSON API Crashes
**Vulnerability:** `await req.json()` was called in Next.js API routes (`src/app/api/atlas-chat/route.ts` and `src/app/api/contact/route.ts`) without a `try/catch` block.
**Learning:** If a client sends malformed JSON to an API endpoint that parses the body using `await req.json()`, the Next.js API route will throw an unhandled internal server error (500) before reaching structured validation layers (like Zod). This creates a Denial of Service (DoS) risk and exposes the server to unexpected crashes.
**Prevention:** Always wrap `await req.json()` inside a `try/catch` block and return a 400 Bad Request if parsing fails before attempting Zod validation. Additionally, always define structural limits (max size) on the schema level for arrays or deeply nested structures (e.g., using `.max()` on `z.array()`) to prevent large payload attacks.
