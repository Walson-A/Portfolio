## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-06-16 - Missing Input Validation on Chat API
**Vulnerability:** The `/api/atlas-chat` endpoint directly destructured `const { messages } = await req.json();` without any schema validation or JSON parsing error handling. This could lead to Unhandled TypeErrors and Denial of Service (DoS) due to unbounded message lengths or malformed structures.
**Learning:** Next.js App Router API endpoints remain completely vulnerable to malformed payloads unless strictly validated, leading to application crashes or unintended OpenRouter API billing consumption.
**Prevention:** Always validate API request bodies using `zod` schema parsing (`safeParse`) and use a `try/catch` block for JSON parsing to avoid internal server errors on invalid payloads. Enforce strict type checking and length limits on user input before passing it to expensive downstream operations.
