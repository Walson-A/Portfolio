## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2023-10-25 - API Route Crash via Unhandled JSON Parsing
**Vulnerability:** Next.js API routes parsing request bodies (`await req.json()`) without try/catch blocks crash the server with a 500 error if the client sends malformed JSON, creating a minor Denial of Service (DoS) and potential information leakage vector.
**Learning:** Always wrap `await req.json()` in a `try/catch` block before applying structured validation (like Zod) in Next.js API routes, as the parser itself throws unhandled promise rejections on invalid input.
**Prevention:** Wrap body parsing in a try/catch, returning a clean 400 Bad Request error. Combine this with strict schema validation (e.g., Zod) enforcing structure and length limits to prevent DoS.
