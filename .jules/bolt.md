## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-06-05 - [ReactMarkdown Inline Components Anti-pattern]
**Learning:** Defining inline component mappings in the `components` prop of ReactMarkdown inside the render function causes costly unmount/remount cycles on every re-render.
**Action:** Move these component definitions outside the render function to optimize React performance in this codebase.
