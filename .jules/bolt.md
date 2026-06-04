## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-21 - [ReactMarkdown Components Re-render Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `ReactMarkdown` causes React to re-create the mapping object on every render. In highly interactive components like the AtlasBot chat, which triggers frequent re-renders due to typing indicators and new messages, this leads to costly and unnecessary unmount/remount cycles for the markdown elements.
**Action:** Always extract static component mappings for `ReactMarkdown` (and similar libraries) outside the component's render function into a module-level constant to preserve reference equality across renders.
