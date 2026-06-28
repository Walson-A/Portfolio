## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2023-10-25 - [ReactMarkdown Rendering Optimization]
**Learning:** Defining component mappings inline in the `components` prop of `<ReactMarkdown>` causes React to recreate the component functions on every render (e.g., during input typing in a chat component). This forces costly unmount/remount cycles of the rendered DOM nodes.
**Action:** Always define static component mappings for React libraries outside of the render function or memoize them to preserve stable references and prevent DOM thrashing.
