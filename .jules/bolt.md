## 2025-05-21 - [Vector Search Optimization]
**Learning:** OpenAI text-embeddings are already normalized (vector magnitude ≈ 1). Computing the magnitude during cosine similarity search over vector stores is a completely redundant O(N) operation.
**Action:** When doing a simple cosine similarity with OpenAI embeddings, only compute the dot product using a primitive `for` loop (which avoids the ~12x overhead of `.reduce()` for high-dimensional arrays in V8).

## 2025-05-22 - [ReactMarkdown Re-renders Optimization]
**Learning:** Defining inline component mappings in the `components` prop of `<ReactMarkdown>` causes costly unmount/remount cycles on every single re-render of the parent component, which is particularly bad for interactive components like chat UI.
**Action:** Always define the `components` object outside the render function when using `<ReactMarkdown>` with custom renderers, avoiding recreating the object reference on each render.
