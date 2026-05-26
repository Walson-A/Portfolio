## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2026-05-26 - Unvalidated Input Array DoS in Next.js API
**Vulnerability:** The API endpoint `/api/atlas-chat` was accessing `messages[messages.length - 1]` directly from the raw request body without any prior validation.
**Learning:** This could lead to a Denial of Service (DoS) if an attacker sent an extremely large array, or a 500 error (TypeError) if the request lacked a `messages` property. It exposed the backend LLM calls to potentially unbounded input.
**Prevention:** Always strictly validate incoming JSON payloads in API routes (e.g., using Zod with `safeParse`) to enforce structure and set hard limits on array sizes and string lengths before accessing or processing the data.
