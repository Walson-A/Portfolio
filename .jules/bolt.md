## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Rendering]
**Learning:** Redefining component mappings inline within the `components` prop of `ReactMarkdown` causes React to recreate those components on every render, leading to costly unmount/remount cycles. This is particularly problematic in lists like chat messages.
**Action:** Always extract static component mappings outside the render function when using libraries like `ReactMarkdown` to prevent unnecessary allocations and re-renders.
