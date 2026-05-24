## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2024-05-24 - Unvalidated Body and Array Access leading to DoS/Type Errors
**Vulnerability:** The API endpoint `src/app/api/atlas-chat/route.ts` was blindly parsing user input (`req.json()`) and immediately attempting to access `messages[messages.length - 1].content` without checking if `messages` was present, an array, or contained valid content. Furthermore, there were no length restrictions.
**Learning:** This could lead to a Denial of Service via cost exhaustion (by sending extremely long content to the LLM/Embedding API) or 500 TypeErrors if the request body was malformed.
**Prevention:** Always use schema validation (like Zod with `.safeParse()`) on API requests, ensuring arrays exist, types match, and lengths are strictly bounded.
