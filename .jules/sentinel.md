## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-02-14 - Fix missing input validation (DoS & Type Confusion) in Atlas Chat API
**Vulnerability:** The API route extracted user messages blindly using `const { messages } = await req.json();` without any validation on the array structure, content length, or allowed keys.
**Learning:** In Next.js App Router API routes, `req.json()` simply returns `any`. Without schema validation, clients can supply unexpected payloads causing unhandled exceptions, out-of-memory errors (DoS through excessively long arrays/strings), or type confusion when subsequent logic assumes a specific shape.
**Prevention:** Always validate JSON payload structures immediately after parsing using tools like Zod `safeParse()`, enforcing strict structure limits and max lengths.
