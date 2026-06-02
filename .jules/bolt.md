## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-24 - [React Component Definition Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `ReactMarkdown` (or similar libraries) within the render function causes unnecessary and costly unmount/remount cycles on every re-render of the parent component. In this codebase, `AtlasChat` had this performance bottleneck.
**Action:** Always move static component mapping definitions outside the render function to persist the references across renders and prevent unnecessary DOM thrashing.
