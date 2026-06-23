## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Re-render Optimization]
**Learning:** In React components like `atlas-chat.tsx` that use `ReactMarkdown`, defining the `components` prop inline causes new component definitions on every re-render, leading to costly unmount/remount cycles.
**Action:** Extract the `components` object definition outside of the render function to preserve component identity and prevent unnecessary re-rendering.
