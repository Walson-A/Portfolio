## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2024-06-25 - Extracted ReactMarkdown components to prevent re-renders
**Learning:** In this codebase, inline definitions of component mappings in the `components` prop of `ReactMarkdown` (e.g., in `atlas-chat.tsx`) cause costly unmount/remount cycles on every re-render. This significantly degrades React performance.
**Action:** Always move component mapping definitions outside the render function when using `ReactMarkdown` to prevent these unnecessary unmount/remount cycles.
