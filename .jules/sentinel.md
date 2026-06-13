## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-23 - Missing Request Payload Validation in API Routes
**Vulnerability:** The `/api/atlas-chat` route directly destructured the `messages` array from the incoming JSON body without validation (`const { messages } = await req.json();`).
**Learning:** Next.js App Router API routes do not automatically validate incoming request bodies. Accessing properties (like `.length`) on deeply nested or expected structures without validating them first can lead to `TypeErrors` (e.g., if the user sends an empty body or an object without a `messages` array). This results in unhandled promise rejections and potential Denial of Service (DoS).
**Prevention:** Always use a schema validation library like `Zod` with `.safeParse()` to enforce the structure, types, and constraints (like `.max()`) on the incoming `req.json()` before accessing any properties.
