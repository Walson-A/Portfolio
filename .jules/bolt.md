## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [React Performance Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `ReactMarkdown` (e.g., in `atlas-chat`) causes React to recreate these component definitions on every re-render, leading to costly unmount/remount cycles.
**Action:** Always move component definitions outside the render function to maintain stable references, preventing unnecessary unmount/remounts and improving rendering performance, especially for frequently re-rendered components like chat interfaces.
