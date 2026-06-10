## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-21 - Missing Request Validation in Atlas Chat API
**Vulnerability:** The API endpoint `src/app/api/atlas-chat/route.ts` did not validate incoming JSON payloads (`messages`). An attacker could send deeply nested or massive JSON payloads, or missing required structure, causing TypeError server crashes or potential Denial of Service (DoS) due to unhandled promise rejections and excessive resource consumption.
**Learning:** Relying purely on frontend UI constraints is insufficient for security. Next.js API Routes must explicitly validate incoming request shapes because they are publicly accessible endpoints. Unvalidated inputs into an array accessor (`messages[messages.length - 1]`) is particularly vulnerable to empty payloads causing runtime errors.
**Prevention:** Always validate all incoming HTTP request bodies using established libraries like Zod (with `.safeParse()`) before processing data, setting explicit limits on string lengths, array sizes, and types.
