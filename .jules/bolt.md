## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## $(date +%Y-%m-%d) - [React Component Definition Optimization]
**Learning:** Defining inline component mappings (like the `components` prop in ReactMarkdown) inside a render function causes unnecessary object allocations and recreates all functional components on every render cycle. When used in a list (like chat messages), this amplifies unmount/remount cycles significantly and hurts performance.
**Action:** Always extract stable component mappings or objects to a constant outside the React component body to avoid costly unmount/remount cycles.
