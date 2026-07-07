## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2024-07-08 - [ReactMarkdown Components Re-render Optimization]
**Learning:** Defining inline object mappings for `components` props in `ReactMarkdown` (or similar libraries that use component mapping objects) inside a functional component causes those child components to unmount and remount entirely on every re-render of the parent, completely bypassing React's diffing algorithm and severely hurting performance, especially in frequently updated components like chats.
**Action:** Always extract static configuration objects, such as ReactMarkdown `components` mappings, outside of the functional component's render body to ensure stable references across re-renders.
