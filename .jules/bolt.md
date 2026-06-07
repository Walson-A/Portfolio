## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2024-06-15 - [AtlasChat ReactMarkdown Optimization]
**Learning:** Defining inline component mappings in `ReactMarkdown`'s `components` prop causes costly unmount/remount cycles on every re-render in `atlas-chat.tsx`.
**Action:** Always extract static component mappings outside the render function to preserve referential equality and improve React performance.
