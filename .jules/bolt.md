## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2024-05-18 - [ReactMarkdown Inline Components Re-render Cycle]
**Learning:** In Next.js/React applications (specifically when updating chat UI state rapidly in `src/components/atlas-chat.tsx`), defining object literals containing component mappings inline within the `ReactMarkdown` `components` prop forces React to recreate all those functions on every single re-render. This destroys the component instances inside the markdown tree and remounts them, causing a severe performance bottleneck during typing or incoming message streams.
**Action:** Always extract static mapping objects, such as `components` for `ReactMarkdown`, to a constant outside of the component render function (e.g., `const markdownComponents = { ... }`) to ensure referential stability and prevent costly unmount/remount cycles.
