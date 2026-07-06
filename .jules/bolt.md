## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-07-06 - [ReactMarkdown Re-render Optimization]
**Learning:** In Next.js/React applications, passing an inline object to the `components` prop of `ReactMarkdown` causes React to create a new object reference on every render, leading to costly unmount/remount cycles of all markdown elements.
**Action:** Always extract static mapping objects (like custom markdown components) outside the React component's render function to preserve object identity across renders.
