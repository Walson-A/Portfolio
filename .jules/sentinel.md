## 2024-06-12 - [Missing Input Validation in API Routes]
**Vulnerability:** Missing input validation in `/api/atlas-chat/route.ts` where request body was destructured directly `const { messages } = await req.json();` without size/shape checks.
**Learning:** This exposes the application to Denial of Service (DoS) attacks via massive payloads and potential `TypeError` crashes if the expected array was missing or malformed.
**Prevention:** Always use strict schema validation (like Zod) on external API inputs to enforce structure, type, and maximum lengths before processing the payload.
