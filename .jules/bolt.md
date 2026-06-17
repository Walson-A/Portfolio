## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).
## 2025-06-18 - [ReactMarkdown Rendering Optimization]
**Learning:** Defining the `components` object inline in `<ReactMarkdown>` causes React to create new function references on every render, leading to costly unmount/remount cycles for the underlying markdown elements.
**Action:** Always extract the `components` mapping object outside the functional component (e.g., as a module-level constant) to ensure stable references and prevent unnecessary re-rendering.
