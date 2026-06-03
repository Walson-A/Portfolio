## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2026-06-03 - [React Re-render Cycle Optimization]
**Learning:** Defining component mappings inline within the `components` prop of `ReactMarkdown` causes React to unmount and remount those components on every re-render (which occurs frequently on every keystroke when typing in a chat input).
**Action:** Extract static component mapping objects outside of the component render cycle to prevent costly and unnecessary reconciliation overhead.
