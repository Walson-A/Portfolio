## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2023-11-20 - Missing Input Validation in API Routes
**Vulnerability:** The API endpoint `src/app/api/atlas-chat/route.ts` processed user requests without strictly validating the request body structure or enforcing limits on payload size and content length.
**Learning:** Blindly assuming request structures (`const { messages } = await req.json();`) exposes API routes to TypeErrors if fields are missing or wrongly typed. Additionally, unbounded string lengths (`content`) or excessively large arrays (`messages`) increase the risk of Denial of Service (DoS) attacks.
**Prevention:** Always use schema validation libraries like Zod to parse and validate incoming JSON payloads (`safeParse`). Enforce strict types, bounds on array sizes, and realistic length limits on all strings, failing securely with an appropriate 400 Bad Request if validation fails.
