## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.

## 2025-05-21 - Unhandled TypeErrors Leading to DoS in API Routes
**Vulnerability:** The `/api/atlas-chat` endpoint blindly trusted the structure of incoming JSON payloads (`const { messages } = await req.json(); const lastMessage = messages[messages.length - 1];`). If an attacker sent a malformed payload (e.g., `{"messages": {}}` instead of an array, or omitted `messages` entirely), it would trigger unhandled `TypeError`s. Furthermore, there were no limits on the length or size of the `messages` array.
**Learning:** Next.js API routes that do not strictly validate request bodies are susceptible to Denial of Service (DoS) attacks and server instability caused by unhandled runtime exceptions. Even internal-facing APIs must assume the client can be manipulated.
**Prevention:** Always validate and sanitize incoming request bodies using a schema validation library like Zod (`safeParse`). Enforce strict structural requirements, length limits, and content boundaries before processing the data.
