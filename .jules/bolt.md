## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-06-25 - [ReactMarkdown Re-render Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `ReactMarkdown` (e.g., `<ReactMarkdown components={{ p: ... }}>`) causes costly unmount/remount cycles on every re-render because the mapping object and function references are newly created each time. This is especially problematic in long lists or chat interfaces where re-renders are frequent.
**Action:** Extract these component mappings outside of the React component's render function to prevent unnecessary unmount/remount cycles on re-renders.
