## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-21 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `ReactMarkdown` (e.g., in `atlas-chat.tsx`) creates new object and function references on every render loop, causing costly unmount/remount cycles.
**Action:** Always move these static component definitions outside the React component render function to ensure reference stability and improve frontend performance.
