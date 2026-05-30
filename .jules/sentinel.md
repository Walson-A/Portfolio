## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2025-05-30 - Missing Input Validation on Vector Embeddings Pipeline
**Vulnerability:** The `/api/atlas-chat` endpoint lacked input length and structure validation on incoming chat messages before processing them with OpenRouter's embedding and chat generation APIs.
**Learning:** Although rate limiting was in place, an attacker could still send exceptionally large payloads in a single request. Unrestricted input size in an AI-chat API creates a high risk of Denial of Service (DoS) and potential financial exhaustion if large payloads are passed directly to paid, token-based embedding models.
**Prevention:** Always implement strict request body validation using a schema library (like `zod`) before processing user-supplied data, enforcing sane minimum and maximum length constraints to limit resource consumption.
