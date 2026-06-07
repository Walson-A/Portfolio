## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2024-05-24 - [Missing Input Validation in API Routes]
**Vulnerability:** The `/api/atlas-chat` endpoint blindly trusted the incoming JSON body without validation, creating a DoS risk and potential for TypeErrors (500 Server Errors).
**Learning:** Even if the UI sanitizes input or prevents large payloads, APIs must independently validate incoming requests since they can be hit directly.
**Prevention:** Always implement schema validation (e.g., Zod) on API boundaries to enforce structure, type, and length constraints on user input before processing.
