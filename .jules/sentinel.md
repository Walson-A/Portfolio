## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2025-02-27 - [Missing Input Validation on Atlas Chat API]
**Vulnerability:** The API endpoint `/api/atlas-chat` blindly extracted `messages` from the JSON body without validation. This allowed malformed requests to cause a server crash (reading properties of undefined/empty array).
**Learning:** The codebase lacked a centralized schema for API request body validation. It relied on client-side constraints.
**Prevention:** Always use a validation library like `zod` on the server-side to enforce strict payload schemas before processing data, particularly when accessing properties dynamically like array length.
