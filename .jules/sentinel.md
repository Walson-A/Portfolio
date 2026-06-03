## 2024-05-24 - Missing Input Validation on API Routes

**Vulnerability:** The `/api/atlas-chat` endpoint was directly accessing `req.json().messages` without any validation, creating a potential DoS vulnerability (via massive payload) or Server Error (if `messages` was not an array).

**Learning:** It is easy to overlook validating incoming body payloads in serverless/edge environments, assuming the client is behaving correctly. However, a malformed or oversized request body could bypass intended app limits.

**Prevention:** Always use libraries like Zod (e.g., `z.object(...).safeParse(body)`) on API endpoints to strictly enforce structure, message length, and array limits before processing the body.
