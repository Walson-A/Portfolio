## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2026-06-04 - Missing Input Validation in API Routes
**Vulnerability:** The atlas-chat API route accepted raw JSON body and accessed array elements directly without validation, risking TypeErrors and Denial of Service.
**Learning:** Destructuring unchecked user input (e.g. `req.json()`) directly into application logic bypasses safety guarantees.
**Prevention:** Always validate incoming request payloads with strict schemas (e.g., Zod) and enforce array lengths/string bounds before processing.
