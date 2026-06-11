## 2025-05-21 - HTML Injection in Email Templates
**Vulnerability:** Unsanitized user inputs (`name`, `email`, `subject`, `message`) were directly interpolated into an HTML string for an email sent via Resend (`src/app/api/contact/route.ts`).
**Learning:** Even though the site itself may be protected by React's default escaping, server-side APIs that construct raw HTML strings (like for emails) bypass these protections. An attacker could inject malicious HTML or scripts which could be executed in the recipient's email client.
**Prevention:** Always sanitize or escape user input before interpolating it into raw HTML strings. Implementing a basic HTML escape function or using a templating library that handles escaping by default prevents this class of vulnerability.
## 2025-03-01 - Missing Input Validation in API Routes
**Vulnerability:** The `/api/atlas-chat` endpoint parsed the JSON body and accessed properties without any validation or limits on length/size.
**Learning:** This exposes the application to Denial of Service (DoS) attacks via massive arrays or extremely long strings, and to TypeErrors if the structure doesn't match expectations.
**Prevention:** Always validate API request bodies using a schema validator like Zod before accessing properties. Enforce minimum/maximum lengths for arrays and strings.
