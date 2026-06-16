## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-05-22 - [ReactMarkdown Re-render Optimization]
**Learning:** In interactive React components like chat interfaces (e.g., `AtlasChat`), defining inline component mappings in the `components` prop of `ReactMarkdown` triggers costly unmount/remount cycles on every re-render, especially during typing or streaming responses.
**Action:** Always move component definitions for `ReactMarkdown` outside the component render function or memoize them to ensure stable object references and improve rendering performance.
