## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-21 - Missing Request Body Validation (DoS Risk) in Atlas Chat API
**Vulnerability:** The `/api/atlas-chat` endpoint parsed the request body (`req.json()`) and blindly extracted properties (like `messages.length - 1`) without verifying structure or string lengths. This allowed potential Denial of Service (DoS) attacks via massive inputs or unhandled TypeErrors from missing fields.
**Learning:** In Next.js API routes, it's critical to treat `req.json()` as completely untrusted input. If an attacker sends non-JSON or a differently-structured object, `await req.json()` or property accesses could throw an internal error resulting in a 500 response, or long strings could choke OpenRouter/Embeddings.
**Prevention:** Always wrap `await req.json()` in a `try/catch` and use a structural validation library (like Zod) with strict limits (`max()` characters, bounded arrays) before accessing body properties.
